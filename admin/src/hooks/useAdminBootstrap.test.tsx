import { renderHook, waitFor } from "@testing-library/react";

import { TOKEN_KEY } from "../lib/constants";
import { useAdminBootstrap } from "./useAdminBootstrap";
import { ApiRequestError, request } from "../lib/api";

vi.mock("../lib/api", async () => {
  const actual = await vi.importActual<typeof import("../lib/api")>("../lib/api");
  return {
    ...actual,
    request: vi.fn(),
  };
});

const requestMock = vi.mocked(request);

const currentUser = {
  id: 1,
  username: "admin",
  display_name: "管理员",
  status: "active",
};

function createBootstrapArgs() {
  return {
    resetForms: vi.fn(),
    setLeadDrafts: vi.fn(),
    setNavigationDrafts: vi.fn(),
    setPageDrafts: vi.fn(),
    setSectionDrafts: vi.fn(),
    setSettingsDrafts: vi.fn(),
  };
}

function installSuccessfulCoreRequests() {
  return (path: string) => {
    switch (path) {
      case "/api/auth/me":
        return Promise.resolve(currentUser);
      case "/api/admin/pages":
      case "/api/admin/leads":
      case "/api/admin/media":
      case "/api/admin/articles":
      case "/api/admin/article-categories":
      case "/api/admin/article-tags":
      case "/api/admin/navigation-items":
      case "/api/admin/milestones":
        return Promise.resolve([]);
      case "/api/admin/site-settings/contact":
      case "/api/admin/site-settings/social":
        return Promise.resolve({ setting_group: "test", items: [] });
      case "/api/admin/visit-events/overview":
        return Promise.resolve({
          total_visits: 0,
          unique_sessions: 0,
          top_pages: [],
          recent_events: [],
        });
      default:
        throw new Error(`Unhandled request path: ${path}`);
    }
  };
}

describe("useAdminBootstrap", () => {
  beforeEach(() => {
    localStorage.clear();
    requestMock.mockReset();
  });

  test("keeps the session when optional analytics bootstrap fails with a non-auth error", async () => {
    localStorage.setItem(TOKEN_KEY, "token-123");
    const bootstrapArgs = createBootstrapArgs();
    const resolveCoreRequest = installSuccessfulCoreRequests();
    requestMock.mockImplementation((path: string) => {
      if (path === "/api/admin/visit-events/analytics") {
        return Promise.reject(new ApiRequestError("Request failed: 404", 404));
      }
      return resolveCoreRequest(path);
    });

    const { result } = renderHook(() => useAdminBootstrap(bootstrapArgs));

    await waitFor(() => {
    expect(result.current.currentUser).toEqual(currentUser);
    });

    expect(result.current.token).toBe("token-123");
    expect(localStorage.getItem(TOKEN_KEY)).toBe("token-123");
    expect(result.current.errorText).toBe("访问分析暂时不可用，已使用基础数据进入后台。");
    expect(result.current.errorText).not.toBe("后台凭证已失效，请重新登录。");
  });

  test("clears the session when bootstrap fails with an auth error", async () => {
    localStorage.setItem(TOKEN_KEY, "token-123");
    const bootstrapArgs = createBootstrapArgs();
    requestMock.mockImplementation((path: string) => {
      if (path === "/api/auth/me") {
        return Promise.reject(new ApiRequestError("Request failed: 401", 401));
      }
      throw new Error(`Unhandled request path: ${path}`);
    });

    const { result } = renderHook(() => useAdminBootstrap(bootstrapArgs));

    await waitFor(() => {
      expect(result.current.token).toBe("");
    });

    expect(localStorage.getItem(TOKEN_KEY)).toBeNull();
    expect(result.current.currentUser).toBeNull();
    expect(result.current.errorText).toBe("后台凭证已失效，请重新登录。");
  });
});

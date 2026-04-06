import { getWorkspaceFromPath, getWorkspacePath } from "./workspace-routing";

describe("workspace routing helpers", () => {
  test("returns canonical workspace path for navigation workspace", () => {
    expect(getWorkspacePath("navigation")).toBe("/system/navigation");
  });

  test("maps both navigation aliases back to the same workspace", () => {
    expect(getWorkspaceFromPath("/portal/navigation")).toBe("navigation");
    expect(getWorkspaceFromPath("/system/navigation")).toBe("navigation");
  });

  test("returns canonical workspace path for seo workspace", () => {
    expect(getWorkspacePath("seo")).toBe("/system/seo");
    expect(getWorkspaceFromPath("/system/seo")).toBe("seo");
  });

  test("falls back to overview for unknown paths", () => {
    expect(getWorkspaceFromPath("/unknown/path")).toBe("overview");
  });
});

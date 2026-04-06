import { describe, expect, it } from "vitest";

import { createAdminRouteTree } from "./admin-navigation";
import { getWorkspacePath } from "./workspace-routing";

describe("createAdminRouteTree", () => {
  it("maps the admin IA into overview, portal website, content operations, leads and system settings", () => {
    const tree = createAdminRouteTree();

    expect(tree?.routes?.map((route: { name?: string }) => route.name)).toEqual([
      "总览",
      "门户网站",
      "内容运营",
      "线索管理",
      "系统设置",
    ]);
  });

  it("routes homepage editor and about editor through portal website workspaces", () => {
    expect(getWorkspacePath("portal:home")).toBe("/portal/home");
    expect(getWorkspacePath("portal:about")).toBe("/portal/about");
  });

  it("adds seo basics into the system settings workspace", () => {
    const tree = createAdminRouteTree();
    const systemSettings = tree?.routes?.find((route: { name?: string }) => route.name === "系统设置");

    expect(systemSettings).toBeDefined();
    expect(
      (systemSettings as { routes?: Array<{ name?: string; path?: string }> }).routes?.map((route) => route.name),
    ).toEqual(["导航与页脚", "联系方式与社媒", "SEO 基础"]);
  });
});

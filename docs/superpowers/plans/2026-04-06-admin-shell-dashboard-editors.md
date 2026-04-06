# Admin Shell, Dashboard And Portal Editors Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the admin shell around the approved portal-mapped IA, upgrade the overview into a “what needs attention today” command center, and frame portal page editors as page-directed workspaces instead of generic field dumps.

**Architecture:** Keep the existing `admin/src/App.tsx` entry for now, but extract navigation/workspace metadata into dedicated helpers, tighten the dashboard into clear operating panels, and upgrade `PortalPageEditor`’s top framing and section affordances without rewriting every editing control at once. This keeps the slice reviewable while creating the backbone for later news/media/leads/settings phases.

**Tech Stack:** Vite 6, React 19, TypeScript, Ant Design 5, Ant Design Pro, Vitest, Testing Library

---

### Task 1: Lock the new admin IA and command-center structure in tests

**Files:**
- Create: `admin/src/lib/admin-navigation.test.ts`
- Modify: `admin/src/components/DashboardCommandCenter.test.tsx`
- Modify: `admin/src/components/PortalPageEditor.test.tsx`

- [ ] **Step 1: Write the failing navigation IA tests**

```ts
it("maps the admin IA into overview, portal website, content operations, leads and system settings", () => {
  const tree = createAdminRouteTree();

  expect(tree.routes.map((route) => route.name)).toEqual([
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
```

- [ ] **Step 2: Extend the dashboard test to assert the new command-center regions**

```tsx
expect(screen.getByText("今日重点")).toBeInTheDocument();
expect(screen.getByText("快捷操作")).toBeInTheDocument();
expect(screen.getByText("内容运营")).toBeInTheDocument();
expect(screen.getByText("合作线索")).toBeInTheDocument();
expect(screen.getByText("最近更新")).toBeInTheDocument();
```

- [ ] **Step 3: Extend the portal editor test to assert page-goal framing and section summary cards**

```tsx
expect(screen.getByText("页面目标")).toBeInTheDocument();
expect(screen.getByText(/建立认同|品牌页目标/)).toBeInTheDocument();
expect(screen.getByText("模块概览")).toBeInTheDocument();
```

- [ ] **Step 4: Run the focused tests to verify they fail before implementation**

Run: `cd /Users/huabi/code/FY/FY/admin && npm test -- src/lib/admin-navigation.test.ts src/components/DashboardCommandCenter.test.tsx src/components/PortalPageEditor.test.tsx`
Expected: FAIL because the new IA helpers and command-center/editor framing do not exist yet.

### Task 2: Extract admin navigation/workspace metadata out of `App.tsx`

**Files:**
- Create: `admin/src/lib/admin-navigation.ts`
- Modify: `admin/src/lib/workspace-routing.ts`
- Modify: `admin/src/lib/workspace-routing.test.ts`
- Modify: `admin/src/App.tsx`
- Modify: `admin/src/lib/admin-navigation.test.ts`

- [ ] **Step 1: Write the failing helper-level route assertions**

```ts
const routeTree = createAdminRouteTree();
expect(routeTree.routes[1].name).toBe("门户网站");
expect(routeTree.routes[2].routes?.map((item) => item.name)).toContain("新闻动态");
```

- [ ] **Step 2: Run the helper tests and verify they fail before the helper exists**

Run: `cd /Users/huabi/code/FY/FY/admin && npm test -- src/lib/admin-navigation.test.ts src/lib/workspace-routing.test.ts`
Expected: FAIL with missing helper exports or outdated route names.

- [ ] **Step 3: Implement the minimal admin-navigation helper**

```ts
export function createAdminRouteTree(): ProLayoutProps["route"] {
  return {
    routes: [
      { path: "/overview", name: "总览", icon: <DashboardOutlined /> },
      {
        path: "/portal",
        name: "门户网站",
        routes: [
          { path: "/portal/home", name: "首页" },
          { path: "/portal/about", name: "关于风云" },
          { path: "/portal/culture", name: "英歌文化" },
          { path: "/portal/contact", name: "联系合作" },
        ],
      },
      ...
    ],
  };
}
```

- [ ] **Step 4: Update workspace routing aliases and `App.tsx` to use the extracted helper**

```ts
const routeConfig = createAdminRouteTree();
const workspaceMeta = getAdminWorkspaceMeta(activeWorkspace, activePortalBlueprint);
```

- [ ] **Step 5: Run the IA tests to verify they now pass**

Run: `cd /Users/huabi/code/FY/FY/admin && npm test -- src/lib/admin-navigation.test.ts src/lib/workspace-routing.test.ts`
Expected: PASS.

### Task 3: Refactor `DashboardCommandCenter` into the approved operating console layout

**Files:**
- Modify: `admin/src/components/DashboardCommandCenter.tsx`
- Modify: `admin/src/components/DashboardCommandCenter.test.tsx`
- Modify: `admin/src/lib/dashboard.ts` (only if minor helper reshaping is needed)
- Modify: `admin/src/App.tsx`

- [ ] **Step 1: Write the failing test expectations for the new regions and action labels**

```tsx
expect(screen.getByText("今日重点")).toBeInTheDocument();
expect(screen.getByText("内容运营")).toBeInTheDocument();
expect(screen.getByText("合作线索")).toBeInTheDocument();
expect(screen.getByText("站点观察")).toBeInTheDocument();
```

- [ ] **Step 2: Run the dashboard test to verify it fails before the structure changes**

Run: `cd /Users/huabi/code/FY/FY/admin && npm test -- src/components/DashboardCommandCenter.test.tsx`
Expected: FAIL because the component still uses the old panel titles.

- [ ] **Step 3: Implement the dashboard structure with four clear layers**

```tsx
<div className="command-main-grid">
  <Card title="今日重点">...</Card>
  <Card title="快捷操作">...</Card>
</div>
<div className="command-ops-grid">
  <Card title="内容运营">...</Card>
  <Card title="合作线索">...</Card>
</div>
<div className="command-observation-grid">
  <Card title="最近更新">...</Card>
  <Card title="站点观察">...</Card>
</div>
```

- [ ] **Step 4: Keep the existing callbacks wired through the same workspace keys**

```tsx
<Button onClick={() => onSelectWorkspace("portal:home")}>打开首页编辑</Button>
```

- [ ] **Step 5: Run the dashboard test again**

Run: `cd /Users/huabi/code/FY/FY/admin && npm test -- src/components/DashboardCommandCenter.test.tsx`
Expected: PASS.

### Task 4: Add page-directed framing to `PortalPageEditor`

**Files:**
- Modify: `admin/src/components/PortalPageEditor.tsx`
- Modify: `admin/src/components/PortalPageEditor.test.tsx`
- Modify: `admin/src/lib/portal-blueprints.ts` (only if small goal/tip fields need reuse)

- [ ] **Step 1: Write the failing test for the new framing**

```tsx
expect(screen.getByText("页面目标")).toBeInTheDocument();
expect(screen.getByText("模块概览")).toBeInTheDocument();
expect(screen.getByText("Hero 首屏")).toBeInTheDocument();
```

- [ ] **Step 2: Run the portal editor test to verify it fails before implementation**

Run: `cd /Users/huabi/code/FY/FY/admin && npm test -- src/components/PortalPageEditor.test.tsx`
Expected: FAIL because the framing header and module overview do not exist yet.

- [ ] **Step 3: Add a page-goal banner and lightweight module overview above the current editor controls**

```tsx
<Card className="portal-editor-brief" title="页面目标">
  <Typography.Paragraph>{blueprint.goal}</Typography.Paragraph>
</Card>
<Card className="portal-editor-overview" title="模块概览">
  {blueprint.modules.map((module) => (
    <div key={module.sectionKey}>{module.label}</div>
  ))}
</Card>
```

- [ ] **Step 4: Keep the existing field editors intact below the new framing**

```tsx
return (
  <div className="portal-editor-stack">
    <PortalEditorBrief ... />
    <ExistingEditorCards ... />
  </div>
);
```

- [ ] **Step 5: Run the portal editor test again**

Run: `cd /Users/huabi/code/FY/FY/admin && npm test -- src/components/PortalPageEditor.test.tsx`
Expected: PASS.

### Task 5: Verify admin regression and production build

**Files:**
- Modify only if verification uncovers regressions

- [ ] **Step 1: Run the focused admin slice tests**

Run: `cd /Users/huabi/code/FY/FY/admin && npm test -- src/lib/admin-navigation.test.ts src/lib/workspace-routing.test.ts src/components/DashboardCommandCenter.test.tsx src/components/PortalPageEditor.test.tsx`
Expected: PASS.

- [ ] **Step 2: Run the broader admin regression suite**

Run: `cd /Users/huabi/code/FY/FY/admin && npm test -- src/index.test.ts src/lib/dashboard.test.ts src/lib/dashboard-analytics.test.ts src/lib/workspace-routing.test.ts src/components/DashboardCommandCenter.test.tsx src/components/DashboardHeader.test.tsx src/components/PortalPageEditor.test.tsx src/components/LoginCard.test.tsx src/hooks/useAdminBootstrap.test.tsx`
Expected: PASS.

- [ ] **Step 3: Run the admin production build**

Run: `cd /Users/huabi/code/FY/FY/admin && npm run build`
Expected: PASS.

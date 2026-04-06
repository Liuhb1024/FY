# Admin Dashboard Command Center Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the admin dashboard overview into an operational command center with actionable priorities, quick jumps, health summaries, and lightweight traffic/lead visualization.

**Architecture:** Keep all changes local to the admin dashboard surface. Derive command-center metrics in dashboard helper utilities, render the command-center through new focused dashboard components, and keep `App.tsx` responsible for composition and routing. Preserve the existing dark-gold visual system while replacing the current directory-style overview.

**Tech Stack:** React 19, TypeScript, Vite, Ant Design, Ant Design Pro Components, existing admin dashboard state

---

## File Structure

**Modify**

- `/Users/huabi/code/FY/FY/admin/src/App.tsx`
- `/Users/huabi/code/FY/FY/admin/src/components/DashboardHeader.tsx`
- `/Users/huabi/code/FY/FY/admin/src/lib/dashboard.ts`
- `/Users/huabi/code/FY/FY/admin/src/styles.css`

**Create**

- `/Users/huabi/code/FY/FY/admin/src/components/DashboardCommandCenter.tsx`

**Verify**

- `/Users/huabi/code/FY/FY/admin/package.json`

## Phase 2 Polish Addendum

**Goal:** Close the remaining quality gaps in the command-center rollout so the dashboard feels production-ready instead of just structurally complete.

**Additional Files:**

- Modify: `/Users/huabi/code/FY/FY/admin/src/lib/workspace-routing.ts`
- Modify: `/Users/huabi/code/FY/FY/admin/src/components/DashboardCommandCenter.tsx`
- Modify: `/Users/huabi/code/FY/FY/admin/src/components/DashboardHeader.tsx`
- Modify: `/Users/huabi/code/FY/FY/admin/src/App.tsx`
- Test: `/Users/huabi/code/FY/FY/admin/src/lib/workspace-routing.test.ts`
- Test: `/Users/huabi/code/FY/FY/admin/src/components/DashboardHeader.test.tsx`
- Test: `/Users/huabi/code/FY/FY/admin/src/components/DashboardCommandCenter.test.tsx`

**Acceptance Checks:**

- The sidebar no longer logs a duplicated-key warning for navigation routes.
- The dashboard header exposes a visible last-sync hint and keeps the compact command-center layout.
- The recent-activity area offers direct "view all" jumps for articles, assets, and milestones.
- Existing and new dashboard tests pass, followed by a successful production build and browser sanity check.

## Phase 3 Console Cleanup Addendum

**Goal:** Remove the remaining browser-console noise so the command center feels fully shipped, not merely functionally complete.

**Additional Files:**

- Create: `/Users/huabi/code/FY/FY/admin/src/lib/antd-compat.ts`
- Create: `/Users/huabi/code/FY/FY/admin/src/lib/antd-compat.test.ts`
- Create: `/Users/huabi/code/FY/FY/admin/src/index.test.ts`
- Create: `/Users/huabi/code/FY/FY/admin/public/favicon.svg`
- Modify: `/Users/huabi/code/FY/FY/admin/src/main.tsx`
- Modify: `/Users/huabi/code/FY/FY/admin/index.html`
- Modify: `/Users/huabi/code/FY/FY/admin/src/components/LoginCard.tsx`

**Acceptance Checks:**

- The admin app declares a real favicon asset, removing the `favicon.ico` 404.
- Ant Design React 19 compatibility is initialized before render, removing the runtime compatibility warning.
- Login inputs provide appropriate autocomplete attributes, removing the DOM guidance warning.
- Full test suite, production build, and browser console regression all pass after the cleanup.

### Task 1: Derive command-center metrics and action items

**Files:**

- Modify: `/Users/huabi/code/FY/FY/admin/src/lib/dashboard.ts`
- Modify: `/Users/huabi/code/FY/FY/admin/src/App.tsx`

- [ ] **Step 1: Add overview metric helpers in `dashboard.ts`**

Add focused helper types and functions near the existing filter helpers so the dashboard overview logic is not embedded in JSX.

```ts
export type DashboardPriorityItem = {
  key: string;
  title: string;
  description: string;
  tone: "critical" | "warning" | "info" | "success";
  workspace: string;
};

export type DashboardQuickAction = {
  key: string;
  title: string;
  description: string;
  workspace: string;
};

export type DashboardOverviewMetrics = {
  pendingLeads: number;
  draftArticles: number;
  draftMilestones: number;
  translationBacklog: number;
  readyMedia: number;
  topVisitedPath: string | null;
};
```

- [ ] **Step 2: Implement metric derivation from existing dashboard state**

Add helper functions that compute overview data from `DashboardState` only, with no network calls and no JSX:

```ts
export function createDashboardOverviewMetrics(dashboard: DashboardState): DashboardOverviewMetrics {
  const pendingLeads = dashboard.leads.filter((item) => item.status === "pending").length;
  const draftArticles = dashboard.articles.filter((item) => item.status === "draft").length;
  const draftMilestones = dashboard.milestones.filter((item) => item.status === "draft").length;
  const readyMedia = dashboard.media.filter((item) => item.status === "ready").length;

  const pageTranslationBacklog = dashboard.pages.filter((page) => {
    if (page.translation_status_en !== "reviewed") {
      return true;
    }
    return !page.title_en || !page.summary_en;
  }).length;

  const articleTranslationBacklog = dashboard.articles.filter((article) => {
    if (article.translation_status_en !== "reviewed") {
      return true;
    }
    return !article.title_en || !article.summary_en;
  }).length;

  const milestoneTranslationBacklog = dashboard.milestones.filter((item) => {
    if (item.translation_status_en !== "reviewed") {
      return true;
    }
    return !item.title_en;
  }).length;

  return {
    pendingLeads,
    draftArticles,
    draftMilestones,
    translationBacklog: pageTranslationBacklog + articleTranslationBacklog + milestoneTranslationBacklog,
    readyMedia,
    topVisitedPath: dashboard.visitOverview.top_pages[0]?.page_path ?? null,
  };
}
```

- [ ] **Step 3: Implement action list helpers**

Generate actionable priority items and quick actions in helpers rather than inline in `App.tsx`.

```ts
export function createDashboardPriorityItems(
  dashboard: DashboardState,
  metrics: DashboardOverviewMetrics,
): DashboardPriorityItem[] {
  const items: DashboardPriorityItem[] = [];

  if (metrics.pendingLeads > 0) {
    items.push({
      key: "pending-leads",
      title: "待跟进线索",
      description: `${metrics.pendingLeads} 条合作线索还未完成首次处理，建议先查看跟进状态。`,
      tone: "critical",
      workspace: "leads",
    });
  }

  if (metrics.draftArticles > 0) {
    items.push({
      key: "draft-articles",
      title: "草稿文章待发布",
      description: `${metrics.draftArticles} 篇文章仍处于草稿状态，可能影响动态中心和首页精选。`,
      tone: "warning",
      workspace: "articles",
    });
  }

  if (metrics.translationBacklog > 0) {
    items.push({
      key: "translation-backlog",
      title: "英文内容待补齐",
      description: `当前仍有 ${metrics.translationBacklog} 项页面或内容未完成英文覆盖或人工复核。`,
      tone: "info",
      workspace: "portal:home",
    });
  }

  if (dashboard.media.filter((item) => item.status !== "ready").length > 0) {
    items.push({
      key: "media-review",
      title: "素材状态待确认",
      description: "有素材尚未进入 ready 状态，建议检查上传链路和公开地址。",
      tone: "warning",
      workspace: "assets:images",
    });
  }

  if (items.length === 0) {
    items.push({
      key: "all-clear",
      title: "当前没有高优先事项",
      description: "核心工作区状态稳定，可以继续做页面打磨和内容优化。",
      tone: "success",
      workspace: "portal:home",
    });
  }

  return items.slice(0, 6);
}

export function createDashboardQuickActions(): DashboardQuickAction[] {
  return [
    { key: "home", title: "首页编辑", description: "调整首屏叙事与转化模块。", workspace: "portal:home" },
    { key: "news", title: "动态中心", description: "创建、整理和发布文章内容。", workspace: "articles" },
    { key: "images", title: "图片素材", description: "上传主视觉和现场图。", workspace: "assets:images" },
    { key: "leads", title: "合作线索", description: "集中查看待处理合作需求。", workspace: "leads" },
    { key: "navigation", title: "导航与页脚", description: "维护全站公共浏览路径。", workspace: "navigation" },
    { key: "settings", title: "联系与社媒", description: "统一维护联系方式与二维码。", workspace: "settings" },
  ];
}
```

- [ ] **Step 4: Wire the derived data in `App.tsx`**

Replace the current overview-only metric preparation with command-center data memoization near the existing `stats` and `filtered*` blocks.

```ts
const overviewMetrics = useMemo(() => createDashboardOverviewMetrics(dashboard), [dashboard]);
const overviewPriorities = useMemo(
  () => createDashboardPriorityItems(dashboard, overviewMetrics),
  [dashboard, overviewMetrics],
);
const overviewQuickActions = useMemo(() => createDashboardQuickActions(), []);
```

- [ ] **Step 5: Verify TypeScript usage still resolves**

Run:

```bash
cd /Users/huabi/code/FY/FY/admin && npm run build
```

Expected: build may still fail later because UI render changes are not yet implemented, but helper function types should not introduce new syntax or import errors beyond pending component work.

### Task 2: Build the command-center dashboard component

**Files:**

- Create: `/Users/huabi/code/FY/FY/admin/src/components/DashboardCommandCenter.tsx`
- Modify: `/Users/huabi/code/FY/FY/admin/src/components/DashboardHeader.tsx`

- [ ] **Step 1: Create a focused dashboard component**

Create a new component that receives precomputed overview data and the workspace selection callback:

```ts
type DashboardCommandCenterProps = {
  stats: {
    pages: number;
    leads: number;
    media: number;
    articles: number;
    visits: number;
  };
  metrics: DashboardOverviewMetrics;
  priorities: DashboardPriorityItem[];
  quickActions: DashboardQuickAction[];
  pages: PageItem[];
  articles: ArticleItem[];
  media: MediaItem[];
  milestones: MilestoneItem[];
  visitOverview: VisitOverview;
  leadStatusSummary: Array<{ label: string; value: string; count: number }>;
  onSelectWorkspace: (workspace: string) => void;
};
```

- [ ] **Step 2: Render the primary KPI row**

Inside the new component, render four emphasized KPI cards instead of the current five equal-weight statistics.

Use concise cards with helper copy such as:

```tsx
<div className="command-kpi-grid">
  <Card className="command-kpi-card command-kpi-card--accent">
    <span className="command-kpi-card__label">待跟进线索</span>
    <strong>{metrics.pendingLeads}</strong>
    <Typography.Text>优先处理尚未完成首次响应的合作需求。</Typography.Text>
  </Card>
</div>
```

- [ ] **Step 3: Render priorities and quick actions**

Implement two side-by-side panels:

```tsx
<div className="command-main-grid">
  <Card title="当前重点">
    {priorities.map((item) => (
      <button key={item.key} onClick={() => onSelectWorkspace(item.workspace)} type="button">
        <strong>{item.title}</strong>
        <span>{item.description}</span>
      </button>
    ))}
  </Card>
  <Card title="快捷操作">
    {quickActions.map((item) => (
      <button key={item.key} onClick={() => onSelectWorkspace(item.workspace)} type="button">
        <strong>{item.title}</strong>
        <span>{item.description}</span>
      </button>
    ))}
  </Card>
</div>
```

- [ ] **Step 4: Render content health and traffic sections**

Keep charts lightweight and CSS-driven for this phase. Use compact comparison bars and data rows rather than adding a chart dependency.

Examples:

```tsx
<Card title="内容健康度">
  <div className="command-health-list">
    <div className="command-health-row">
      <span>文章草稿 / 已发布</span>
      <strong>{metrics.draftArticles} / {articles.filter((item) => item.status === "published").length}</strong>
    </div>
  </div>
</Card>
```

```tsx
<Card title="访问与转化">
  <div className="command-top-pages">
    {visitOverview.top_pages.map((item) => (
      <div key={item.page_path}>
        <span>{item.page_path}</span>
        <strong>{item.visits}</strong>
      </div>
    ))}
  </div>
</Card>
```

- [ ] **Step 5: Render recent activity**

Use the existing arrays directly, sliced to a small count:

```tsx
const latestArticles = articles.slice(0, 4);
const latestMedia = media.slice(0, 4);
const latestMilestones = milestones.slice(0, 4);
```

Present them in three compact cards with status tags and jump buttons.

- [ ] **Step 6: Shrink and refocus `DashboardHeader.tsx`**

Keep the current brand feel, but remove the second statistic row from `DashboardHeader.tsx` so the command-center component owns the dashboard body.

`DashboardHeader.tsx` should become:

- a shorter hero block
- current user tag
- refresh and logout actions
- optional short helper copy

Expected shape:

```tsx
export function DashboardHeader({ currentUserName, onRefresh, onLogout }: DashboardHeaderProps) {
  return (
    <div className="dashboard-hero dashboard-hero--compact">
      ...
    </div>
  );
}
```

### Task 3: Integrate the command center into the overview route

**Files:**

- Modify: `/Users/huabi/code/FY/FY/admin/src/App.tsx`

- [ ] **Step 1: Import the new component and helpers**

At the top of `App.tsx`, add the new component import and any new helper imports from `lib/dashboard.ts`.

- [ ] **Step 2: Replace the existing overview content block**

Inside `renderOverview()`, keep the `PageContainer` and `DashboardHeader`, but replace the current `门户页面总览` and `快速上手` cards with the new command center component.

Target structure:

```tsx
<PageContainer ...>
  <DashboardHeader
    currentUserName={currentUser?.display_name ?? "管理员"}
    onLogout={handleLogout}
    onRefresh={() => void loadDashboard(token)}
    stats={stats}
  />

  <DashboardCommandCenter
    stats={stats}
    metrics={overviewMetrics}
    priorities={overviewPriorities}
    quickActions={overviewQuickActions}
    pages={dashboard.pages}
    articles={dashboard.articles}
    media={dashboard.media}
    milestones={dashboard.milestones}
    visitOverview={dashboard.visitOverview}
    leadStatusSummary={leadStatusSummary}
    onSelectWorkspace={handleWorkspaceSelect}
  />
</PageContainer>
```

- [ ] **Step 3: Keep navigation behavior unchanged**

Do not alter `handleWorkspaceSelect()` behavior except consuming it from the new command-center cards and buttons.

- [ ] **Step 4: Run the admin build**

Run:

```bash
cd /Users/huabi/code/FY/FY/admin && npm run build
```

Expected: PASS

### Task 4: Refresh dashboard styling to match the command-center layout

**Files:**

- Modify: `/Users/huabi/code/FY/FY/admin/src/styles.css`

- [ ] **Step 1: Keep existing visual language, add command-center classes**

Add new styles instead of mutating unrelated workspace styles. New classes should include:

```css
.dashboard-hero--compact {}
.command-center-stack {}
.command-kpi-grid {}
.command-kpi-card {}
.command-main-grid {}
.command-panel-button {}
.command-health-grid {}
.command-traffic-grid {}
.command-activity-grid {}
```

- [ ] **Step 2: Reduce hero height and improve first-screen density**

Adjust the dashboard hero padding and spacing so that the KPI row appears above the fold on typical laptop screens.

- [ ] **Step 3: Style actionable panels and cards**

Use stronger contrast for primary KPI cards and slightly softer surfaces for support cards. Keep the gold accent for high-value highlights and status emphasis only.

- [ ] **Step 4: Add responsive behavior**

Ensure these dashboard sections collapse cleanly:

- KPI row: `4 -> 2 -> 1`
- main action row: `2 -> 1`
- health/traffic/activity sections: `2 -> 1` or `3 -> 1` depending on width

- [ ] **Step 5: Run the build again**

Run:

```bash
cd /Users/huabi/code/FY/FY/admin && npm run build
```

Expected: PASS with no CSS syntax or TypeScript import errors.

### Task 5: Manual verification and regression check

**Files:**

- Verify running admin UI in browser

- [ ] **Step 1: Start the admin app locally**

Run:

```bash
cd /Users/huabi/code/FY/FY/admin && npm run dev
```

Expected: local Vite server starts successfully.

- [ ] **Step 2: Verify dashboard command-center behavior**

Check these manually:

- dashboard first screen shows command-center cards instead of directory-style overview
- priority items and quick actions navigate into correct workspaces
- top pages and lead summaries render without crashing when arrays are empty
- compact header still exposes refresh and logout actions
- layout remains usable on desktop and narrow widths

- [ ] **Step 3: Smoke-check no regressions in overview route**

Confirm:

- login still works
- refresh still reloads dashboard data
- switching from overview into another workspace still works
- returning to overview still renders correctly

- [ ] **Step 4: Final verification**

Run:

```bash
cd /Users/huabi/code/FY/FY/admin && npm run build
```

Expected: PASS

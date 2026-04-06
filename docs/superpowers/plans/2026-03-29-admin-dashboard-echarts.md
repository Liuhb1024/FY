# Admin Dashboard ECharts Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a chart-driven analytics zone to the admin command center using ECharts, with one new visit analytics API and front-end derived lead/content/media visualizations.

**Architecture:** Keep the existing command-center layout intact, add a lazy-loaded analytics panel, derive most chart data from existing dashboard state in pure helpers, and add one focused backend aggregation endpoint for visit trends. Avoid mutating the existing visit overview contract.

**Tech Stack:** FastAPI, SQLAlchemy, React 19, TypeScript, Vite, Ant Design, ECharts, echarts-for-react, Vitest, Testing Library

---

## File Structure

**Modify**

- `/Users/huabi/code/FY/FY/admin/package.json`
- `/Users/huabi/code/FY/FY/admin/src/App.tsx`
- `/Users/huabi/code/FY/FY/admin/src/components/DashboardCommandCenter.tsx`
- `/Users/huabi/code/FY/FY/admin/src/styles.css`
- `/Users/huabi/code/FY/FY/admin/src/hooks/useAdminBootstrap.ts`
- `/Users/huabi/code/FY/FY/admin/src/lib/types.ts`
- `/Users/huabi/code/FY/FY/api/app/api/visits.py`
- `/Users/huabi/code/FY/FY/api/app/schemas/visit.py`

**Create**

- `/Users/huabi/code/FY/FY/admin/src/lib/dashboard-analytics.ts`
- `/Users/huabi/code/FY/FY/admin/src/lib/dashboard-analytics.test.ts`
- `/Users/huabi/code/FY/FY/admin/src/components/DashboardAnalyticsPanel.tsx`
- `/Users/huabi/code/FY/FY/admin/src/components/DashboardAnalyticsPanel.test.tsx`

**Verify**

- `cd /Users/huabi/code/FY/FY/admin && npm test`
- `cd /Users/huabi/code/FY/FY/admin && npm run build`
- Browser regression on the command center and chart rendering

### Task 1: Add visit analytics backend contract

**Files:**

- Modify: `/Users/huabi/code/FY/FY/api/app/schemas/visit.py`
- Modify: `/Users/huabi/code/FY/FY/api/app/api/visits.py`

- [ ] **Step 1: Add the failing schema usage test mentally by locking the response shape in code comments and implementation targets**

The new response shape must be:

```py
class VisitTrendPoint(BaseModel):
    date: str
    visits: int
    unique_sessions: int

class VisitDeviceStat(BaseModel):
    label: str
    value: int

class VisitAnalyticsResponse(BaseModel):
    daily: list[VisitTrendPoint]
    devices: list[VisitDeviceStat]
```

- [ ] **Step 2: Add the new schema classes**

Extend `visit.py` with the three models above, keeping them alongside `VisitOverviewResponse`.

- [ ] **Step 3: Implement a new admin analytics endpoint**

Add:

```py
@admin_router.get("/analytics", response_model=VisitAnalyticsResponse)
async def get_visit_analytics(...):
```

It should:

- aggregate the last 30 calendar days
- return one row per day, even when the count is 0
- aggregate `visits` as raw event count
- aggregate `unique_sessions` by distinct `session_id`
- aggregate device counts grouped by `device_type`, folding null/empty into `"unknown"`

- [ ] **Step 4: Verify the API file still imports cleanly**

Run:

```bash
cd /Users/huabi/code/FY/FY/admin && npm run build
```

Expected: frontend build may still fail because later tasks are unfinished, but backend schema changes should not require frontend hacks.

### Task 2: Extend frontend bootstrap with analytics payload

**Files:**

- Modify: `/Users/huabi/code/FY/FY/admin/src/lib/types.ts`
- Modify: `/Users/huabi/code/FY/FY/admin/src/hooks/useAdminBootstrap.ts`

- [ ] **Step 1: Write the failing type expectation through new fields**

Add a typed `VisitAnalytics` shape in `types.ts`:

```ts
export type VisitTrendPoint = {
  date: string;
  visits: number;
  unique_sessions: number;
};

export type VisitDeviceStat = {
  label: string;
  value: number;
};

export type VisitAnalytics = {
  daily: VisitTrendPoint[];
  devices: VisitDeviceStat[];
};
```

Then extend `DashboardState` with:

```ts
visitAnalytics: VisitAnalytics;
```

- [ ] **Step 2: Add empty-state defaults**

Update `createEmptyDashboardState()` so `visitAnalytics` defaults to:

```ts
visitAnalytics: {
  daily: [],
  devices: [],
}
```

- [ ] **Step 3: Load analytics during bootstrap**

In `useAdminBootstrap.ts`, add the request:

```ts
request<VisitAnalytics>("/api/admin/visit-events/analytics", activeToken)
```

and store it in `dashboard.visitAnalytics`.

- [ ] **Step 4: Run the targeted test/build check**

Run:

```bash
cd /Users/huabi/code/FY/FY/admin && npm test -- src/lib/dashboard.test.ts
```

Expected: existing helper tests may fail until the empty dashboard fixture is updated in the next task. The failure should point to the missing `visitAnalytics` field, not to unrelated runtime issues.

### Task 3: Create chart-ready analytics helpers

**Files:**

- Create: `/Users/huabi/code/FY/FY/admin/src/lib/dashboard-analytics.ts`
- Create: `/Users/huabi/code/FY/FY/admin/src/lib/dashboard-analytics.test.ts`
- Modify: `/Users/huabi/code/FY/FY/admin/src/lib/dashboard.ts`
- Modify: `/Users/huabi/code/FY/FY/admin/src/lib/dashboard.test.ts`

- [ ] **Step 1: Write failing tests for analytics derivation**

Cover these pure behaviors:

- lead status chart data uses `summarizeLeadStatuses`
- lead daily trend groups `created_at` by day
- article status/category counts are correct
- media type/status counts are correct
- visit trend maps backend daily points into chart labels and series

- [ ] **Step 2: Implement pure analytics helpers**

Create helpers like:

```ts
export function createLeadStatusChart(...)
export function createLeadTrendChart(...)
export function createArticleDistributionChart(...)
export function createMediaDistributionChart(...)
export function createVisitTrendChart(...)
export function createTopPagesChart(...)
export function createDeviceChart(...)
```

Return plain chart-friendly objects such as:

```ts
{
  categories: string[];
  series: number[];
}
```

or

```ts
{
  labels: string[];
  visits: number[];
  sessions: number[];
}
```

- [ ] **Step 3: Make dashboard fixtures compile**

Update any existing dashboard fixtures so they include `visitAnalytics`.

- [ ] **Step 4: Run the new helper tests**

Run:

```bash
cd /Users/huabi/code/FY/FY/admin && npm test -- src/lib/dashboard-analytics.test.ts src/lib/dashboard.test.ts
```

Expected: both files pass.

### Task 4: Install chart dependencies

**Files:**

- Modify: `/Users/huabi/code/FY/FY/admin/package.json`

- [ ] **Step 1: Add the chart packages**

Install:

```bash
cd /Users/huabi/code/FY/FY/admin && npm install echarts echarts-for-react
```

- [ ] **Step 2: Verify dependency graph resolves**

Run:

```bash
cd /Users/huabi/code/FY/FY/admin && npm run build
```

Expected: build may still fail because the chart panel is not wired yet, but dependency resolution should succeed.

### Task 5: Build a lazy-loaded analytics panel

**Files:**

- Create: `/Users/huabi/code/FY/FY/admin/src/components/DashboardAnalyticsPanel.tsx`
- Create: `/Users/huabi/code/FY/FY/admin/src/components/DashboardAnalyticsPanel.test.tsx`

- [ ] **Step 1: Write a failing render test**

The test should assert that the panel renders section titles like:

- `访问趋势`
- `Top 页面`
- `线索分布`
- `内容与素材`

- [ ] **Step 2: Implement the analytics panel component**

Use `echarts-for-react` and a shared dark theme option style. The component should accept pre-derived datasets, not raw dashboard state.

Recommended prop shape:

```ts
type DashboardAnalyticsPanelProps = {
  visitTrend: ...
  topPages: ...
  devices: ...
  leadStatus: ...
  leadTrend: ...
  articleStatus: ...
  articleCategories: ...
  mediaTypes: ...
  mediaStatuses: ...
}
```

- [ ] **Step 3: Keep charts small and readable**

Use:

- line chart for visit trend
- bar chart for top pages
- pie or donut chart for lead status
- compact bar charts for article/media distributions

- [ ] **Step 4: Run the component test**

Run:

```bash
cd /Users/huabi/code/FY/FY/admin && npm test -- src/components/DashboardAnalyticsPanel.test.tsx
```

Expected: pass.

### Task 6: Wire the analytics panel into the command center

**Files:**

- Modify: `/Users/huabi/code/FY/FY/admin/src/App.tsx`
- Modify: `/Users/huabi/code/FY/FY/admin/src/components/DashboardCommandCenter.tsx`
- Modify: `/Users/huabi/code/FY/FY/admin/src/styles.css`

- [ ] **Step 1: Add memoized derived chart data in `App.tsx`**

Near the existing overview memo blocks, compute:

```ts
const analyticsCharts = useMemo(() => ..., [dashboard]);
```

- [ ] **Step 2: Lazy-load the chart panel**

Add:

```ts
const DashboardAnalyticsPanel = lazy(async () => {
  const module = await import("./components/DashboardAnalyticsPanel");
  return { default: module.DashboardAnalyticsPanel };
});
```

- [ ] **Step 3: Render the analytics panel in the overview page**

Insert it between the current health/traffic row and the recent-activity row, wrapped in the same `Suspense` pattern used elsewhere.

- [ ] **Step 4: Add styling for the chart zone**

Extend `styles.css` with a dedicated grid for chart cards and enforce consistent min heights so the charts look intentional rather than squeezed.

- [ ] **Step 5: Run the dashboard component tests**

Run:

```bash
cd /Users/huabi/code/FY/FY/admin && npm test -- src/components/DashboardCommandCenter.test.tsx src/components/DashboardAnalyticsPanel.test.tsx
```

Expected: pass.

### Task 7: Full verification and browser regression

**Files:**

- Verify only

- [ ] **Step 1: Run the full frontend test suite**

Run:

```bash
cd /Users/huabi/code/FY/FY/admin && npm test
```

Expected: all tests pass.

- [ ] **Step 2: Run the production build**

Run:

```bash
cd /Users/huabi/code/FY/FY/admin && npm run build
```

Expected: successful build, with chunk warnings acceptable but no errors.

- [ ] **Step 3: Run browser regression**

Check:

- dashboard opens successfully
- charts render visibly
- chart area does not break mobile/desktop layout
- existing quick actions still navigate correctly
- console remains free of runtime errors

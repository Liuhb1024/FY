# Admin Dashboard ECharts Analytics Design

**Date:** 2026-03-29

**Goal**

在现有“后台指挥台”基础上增加一组真正可读、可操作的图表分析区，让首页不仅能看待办，也能快速判断访问表现、线索状态和内容节奏。

## Current Data Reality

后台已经有一批适合做图的数据，不需要从零造体系：

- `visitOverview.total_visits / unique_sessions / top_pages / recent_events`
- `leads[].status / lead_type / created_at`
- `articles[].status / category / is_featured / published_at / created_at`
- `media[].media_type / status / created_at`
- `milestones[].status / event_date / created_at`

当前的缺口只有一个：访问统计接口还没有“按天聚合”的时序数据，只有总量、Top 页面和最近事件。

## Recommended Visualization Scope

首期图表只做最有价值、最稳定的 6 张：

1. `近 14 / 30 天访问趋势`
2. `Top 页面访问分布`
3. `线索状态分布`
4. `近 14 / 30 天新增线索`
5. `文章状态与分类分布`
6. `素材类型与状态分布`

不做的内容：

- 复杂漏斗图
- 需要跨表归因的转化分析
- 依赖外部埋点系统的数据对账
- 纯炫技 3D 图表

## Chart Strategy

图表库采用 `echarts + echarts-for-react`。

原因：

- ECharts 在后台分析场景里足够成熟，折线、柱状、环形、堆叠图都稳定。
- React 接入成本低，适合当前 admin 的 Vite + React 结构。
- 首期不需要自研可视化基础设施，优先把业务图做出来。

## Data Architecture

### 1. Frontend-derived analytics

下面这些图直接在前端从现有 `DashboardState` 推导：

- 线索状态分布
- 新增线索趋势
- 文章状态分布
- 文章分类分布
- 素材类型分布
- 素材状态分布

这些都可以在 `admin/src/lib/dashboard-analytics.ts` 做成纯函数，便于测试。

### 2. Backend-provided visit analytics

访问趋势不应在前端从 `recent_events` 硬算，因为现有接口只返回最近 12 条访问事件，数据量不够，也不稳定。

后端新增一个 admin 聚合接口，建议挂在现有 visits 路由下：

- `GET /api/admin/visit-events/analytics`

返回内容控制在“仪表盘首屏够用”的量级：

- 最近 30 天按天访问量
- 最近 30 天按天唯一会话
- 设备类型分布

这样可以复用现有 `VisitEvent` 表，又不破坏当前 `/overview` 的兼容性。

## UI Placement

图表区放在现有指挥台中下部，位于 KPI / 当前重点 / 快捷操作之后，最近活动之前。

推荐布局：

- 第一排：访问趋势折线图（宽） + 线索状态环形图（窄）
- 第二排：Top 页面条形图（宽） + 新增线索趋势折线图（窄）
- 第三排：文章分布图 + 素材分布图

这样能保持“先看重点，再看分析”的阅读流，不会让首页一打开就变成纯报表页。

## Performance Approach

ECharts 体积不小，不能把首屏又做回重 JS 页。

因此图表实现会采用：

- 图表面板单独组件化
- 使用 `React.lazy` 懒加载图表组件
- 图表数据先通过纯 helper 转换，再传给 ECharts

目标是保住当前指挥台的主结构响应速度，同时把图表 chunk 独立出去。

## Testing Strategy

测试分三层：

1. 纯数据推导测试
2. 图表面板组件渲染测试
3. 浏览器回归

重点不是测试 ECharts 内部，而是测试：

- 给定 dashboard 数据后，是否能推导出正确 series/category/value
- 图表区是否能正常出现
- 仪表盘是否还能正常跳转和渲染

## Risks And Controls

### Risk 1: 访问趋势接口不够稳定

控制方式：

- 新增独立 analytics 接口，不改现有 `/overview`
- 没有趋势数据时前端优雅降级为空态卡片

### Risk 2: 图表引入后包体继续增大

控制方式：

- 懒加载图表面板
- 首期只接入 6 张高价值图，不堆图

### Risk 3: 图表和现有黑金风格脱节

控制方式：

- 统一深色背景、金色高亮、灰白辅助文字
- 避免默认浅色 ECharts 主题

## Success Criteria

- 仪表盘新增 4 到 6 张有业务价值的可视化图表
- 访问趋势、线索状态、内容分布都能在首页直接看懂
- 图表不会破坏现有指挥台的阅读顺序
- 测试、构建、浏览器回归全部通过

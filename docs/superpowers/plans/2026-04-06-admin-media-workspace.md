# Admin Media Workspace Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 将后台“风采媒体”重构成“素材库 + 前台编排入口”的混合工作台，并补上可切换的网格/列表视图。

**Architecture:** 保留现有媒体上传、COS 路径和编辑能力，但把页面结构改为顶部双区入口、素材库主体和前台展示编排入口。先做前端工作台重构，不新增复杂后端编排表；前台编排先通过工作台说明、精选入口和跳转到对应门户页面工作区来承接。

**Tech Stack:** React 19, Ant Design, Vitest, Vite

---

### Task 1: 补阶段红测

**Files:**
- Create: `admin/src/components/MediaTab.test.tsx`
- Modify: `admin/src/components/MediaTab.tsx`

- [ ] 为 `MediaTab` 新布局写失败测试，覆盖“顶部双区入口、网格/列表视图切换、前台编排入口”。
- [ ] 运行聚焦测试，确认失败原因来自新工作台结构尚未实现。

### Task 2: 重构风采媒体工作台结构

**Files:**
- Modify: `admin/src/components/MediaTab.tsx`
- Modify: `admin/src/styles.css`

- [ ] 将顶部重构为“双区入口”：左侧上传与登记，右侧前台展示编排入口。
- [ ] 素材主体增加“网格 / 列表”视图切换，默认网格。
- [ ] 保留现有上传、COS 路径生成、编辑媒体、删除媒体行为。
- [ ] 在前台编排区域明确说明会影响的门户页面，并提供跳转到对应工作区的入口。

### Task 3: 验证与收口

**Files:**
- Test: `admin/src/components/MediaTab.test.tsx`
- Test: `admin/src/components/DashboardCommandCenter.test.tsx`

- [ ] 运行 `MediaTab` 聚焦测试。
- [ ] 运行 admin 主要回归，确认 dashboard、portal editor 和 bootstrap 未被破坏。
- [ ] 运行 `cd /Users/huabi/code/FY/FY/admin && npm run build`。

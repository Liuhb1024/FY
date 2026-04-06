# Admin Leads Workspace Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 将后台“合作线索”重构成“表格主视图 + 卡片备选视图 + 抽屉详情跟进”的轻量线索工作台。

**Architecture:** 保留现有线索筛选、状态流转和备注保存能力，但把工作台结构改为顶部行动区、双视图切换和右侧抽屉处理详情。默认保留表格效率，同时补充卡片视图用于快速浏览上下文；抽屉承接详细信息和跟进操作，避免在表格中堆过多输入控件。

**Tech Stack:** React 19, Ant Design, Ant Design Pro, Vitest, Vite

---

### Task 1: 补阶段红测

**Files:**
- Create: `admin/src/components/LeadsTab.test.tsx`
- Modify: `admin/src/components/LeadsTab.tsx`

- [ ] 为 `LeadsTab` 新工作台写失败测试，覆盖“顶部工作台、表格/卡片视图切换、打开抽屉详情”。
- [ ] 运行聚焦测试，确认失败原因来自新线索工作台结构尚未实现。

### Task 2: 重构线索工作台结构

**Files:**
- Modify: `admin/src/components/LeadsTab.tsx`
- Modify: `admin/src/styles.css`

- [ ] 将页面顶部改成线索工作台摘要，强调待处理数量、状态主筛选和来源/合作类型辅助理解。
- [ ] 为主体增加“表格视图 / 卡片视图”切换，默认表格。
- [ ] 把表格里的跟进输入迁到抽屉详情，表格和卡片只负责查看与进入处理。
- [ ] 在抽屉里保留状态更新、后台备注和保存动作，复用现有 `saveLead` / `updateLeadDraft` 行为。

### Task 3: 验证与收口

**Files:**
- Test: `admin/src/components/LeadsTab.test.tsx`
- Test: `admin/src/components/DashboardCommandCenter.test.tsx`

- [ ] 运行 `LeadsTab` 聚焦测试。
- [ ] 运行 admin 主要回归，确认 dashboard、newsroom、media workspace 和 bootstrap 未被破坏。
- [ ] 运行 `cd /Users/huabi/code/FY/FY/admin && npm run build`。

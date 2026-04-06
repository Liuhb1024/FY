# Admin System Settings Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 将后台“系统设置”补齐为 `导航与页脚 / 联系方式与社媒 / SEO 基础` 三段式工作区，并新增轻量 SEO 巡检工作台。

**Architecture:** 保留现有导航与联系方式工作台，不新增新的后端设置表；SEO 基础以独立工作台形式读取已有页面 SEO 数据，集中展示完整度并跳转回对应门户页面编辑。系统设置导航和工作区路由同步补齐第三段，保持后台 IA 一致。

**Tech Stack:** React 19, Ant Design, Ant Design Pro, Vitest, Vite

---

### Task 1: 补阶段红测

**Files:**
- Create: `admin/src/components/SeoSettingsTab.test.tsx`
- Modify: `admin/src/lib/admin-navigation.test.ts`
- Modify: `admin/src/lib/workspace-routing.test.ts`

- [ ] 为新的 SEO 工作台写失败测试，覆盖“SEO 基础标题、页面完整度卡片、跳转到门户页面编辑”。
- [ ] 为路由测试补断言，确认 `/system/seo` 已加入系统设置工作区。
- [ ] 运行聚焦测试，确认失败原因来自 SEO 工作台与新路由尚未实现。

### Task 2: 落地 SEO 基础工作台与系统设置路由

**Files:**
- Create: `admin/src/components/SeoSettingsTab.tsx`
- Modify: `admin/src/App.tsx`
- Modify: `admin/src/lib/admin-navigation.tsx`
- Modify: `admin/src/lib/workspace-routing.ts`
- Modify: `admin/src/styles.css`

- [ ] 新增 `SeoSettingsTab`，基于现有 `pages` 数据做 SEO 完整度巡检与引导，不新增新的保存 API。
- [ ] 在 `App.tsx` 中接入新的 `seo` workspace 和页面说明文案。
- [ ] 将系统设置路由补齐为三段：导航与页脚、联系方式与社媒、SEO 基础。
- [ ] 为 SEO 工作台补最小样式，保证和现有后台工作台一致。

### Task 3: 验证与收口

**Files:**
- Test: `admin/src/components/SeoSettingsTab.test.tsx`
- Test: `admin/src/lib/admin-navigation.test.ts`
- Test: `admin/src/lib/workspace-routing.test.ts`

- [ ] 运行 SEO 工作台与系统设置相关聚焦测试。
- [ ] 运行 admin 主要回归，确认 dashboard、门户页面编辑、新闻/媒体/线索工作台未被破坏。
- [ ] 运行 `cd /Users/huabi/code/FY/FY/admin && npm run build`。

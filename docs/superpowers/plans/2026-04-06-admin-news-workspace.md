# Admin News Workspace Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 将后台“新闻动态”重构成编辑工作台，并补上“公众号单篇链接先预览、再确认导入”的抽屉流程。

**Architecture:** 后端先在文章接口旁新增一个轻量的微信导入预览契约，返回可确认导入的标题、摘要、slug 建议和占位正文；前端再把 `ArticlesTab` 重构为顶部工作台 + 标准表格，并用抽屉承载公众号导入预览与确认导入。保持现有文章 CRUD 行为不变，只在导入链路上加 preview 步骤。

**Tech Stack:** React 19, Ant Design, Vitest, FastAPI, Pydantic

---

### Task 1: 补阶段红测

**Files:**
- Modify: `admin/src/components/ArticlesTab.tsx`
- Create: `admin/src/components/ArticlesTab.test.tsx`
- Modify: `api/app/schemas/article.py`

- [ ] 为 `ArticlesTab` 新布局写失败测试，覆盖“顶部工作台 + 导入公众号文章按钮 + 抽屉预览确认”。
- [ ] 如果补后端 preview schema，先写最小 schema/serialization 断言或 API helper 测试。
- [ ] 运行聚焦测试，确认是因为 preview/drawer/新布局不存在而失败。

### Task 2: 后端补公众号导入预览契约

**Files:**
- Modify: `api/app/schemas/article.py`
- Modify: `api/app/api/articles.py`

- [ ] 新增 `WechatImportPreviewRequest` 与 `WechatImportPreviewResponse`。
- [ ] 新增 admin preview endpoint，输入链接后返回标题、摘要、推荐 slug、默认作者、来源链接和导入说明。
- [ ] 保持现有 `import-wechat-draft` endpoint 不变，只让它接收确认后的导入 payload。

### Task 3: 前端重构新闻动态工作台

**Files:**
- Modify: `admin/src/components/ArticlesTab.tsx`
- Modify: `admin/src/hooks/useAdminContentActions.ts`
- Modify: `admin/src/lib/types.ts` (如需新增 preview 类型)
- Modify: `admin/src/styles.css`

- [ ] 将左侧“录入方式 + 建稿”改成顶部工作台区，包含：导入公众号文章、创建原创文章、精选编排说明。
- [ ] 把公众号导入改为抽屉流程：输入链接 -> 获取 preview -> 显示内容预览和导入设置 -> 确认导入。
- [ ] 保留现有标准表格型文章列表和文章编辑器，不打断现有 CRUD。
- [ ] 在工作台顶部显式呈现“精选编排”信息，帮助运营理解首页/动态页的主推内容。

### Task 4: 验证与收口

**Files:**
- Test: `admin/src/components/ArticlesTab.test.tsx`
- Test: `admin/src/components/DashboardCommandCenter.test.tsx`
- Test: `admin/src/hooks/useAdminBootstrap.test.tsx`

- [ ] 运行 `ArticlesTab` 相关聚焦测试。
- [ ] 运行 admin 主要回归，确认文章后台、dashboard、bootstrap 没被破坏。
- [ ] 运行 `cd /Users/huabi/code/FY/FY/admin && npm run build`。

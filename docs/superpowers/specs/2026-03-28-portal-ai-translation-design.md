# Portal AI Translation Design

**Date:** 2026-03-28

**Scope:** FY 门户中英文内容自动翻译，仅覆盖门户内容维护链路，不扩展到后台壳子自身的 UI 国际化。

## Goal

为 FY 门户建立一套模块化的 AI 翻译能力，让 `super admin` 可以在后台先维护中文内容，再一键生成英文草稿写入现有 `*_en` 字段，同时保留人工校对空间，不把模型调用直接耦合进内容保存逻辑。

## Final Approach

采用“模块化翻译服务层 + 后台显式触发”的方案：

- 中文内容仍然是门户内容的唯一主维护源
- 英文内容仍然落在现有 `*_en` 字段
- 后台新增“生成英文草稿 / 重新翻译”动作
- 翻译由独立的 provider/service/adapter 负责
- 门户英文页继续读取数据库英文字段，不做运行时实时翻译

## Why This Is The Best Fit

这套方案比“保存中文时顺手翻译”更稳，因为：

- 内容保存和模型调用分层，错误边界更清楚
- 后面更换模型时，不需要重写页面、文章、里程碑的业务接口
- 更适合加入术语表、字段过滤、失败重试

这套方案也比“访问英文页时实时翻译”更适合官网，因为：

- 页面访问不依赖模型响应时间
- 翻译结果可审阅、可复用、可覆盖
- 成本更稳定，也便于排查异常

## Supported Content In Phase 1

第一期支持以下内容类型：

- 页面主字段：`title`、`subtitle`、`summary`、SEO 字段
- 页面 section：`props_json` 中的双语字段对
- 文章：`title`、`summary`、`content`、SEO 字段
- 里程碑：`title`、`description`、`location`

第一期不处理：

- 站点固定 UI 文案字典 `portal-copy.ts`
- 后台管理系统自身的菜单、按钮、提示词
- 实时自动翻译导航访问内容

## Translation Workflow

### Primary Workflow

1. `super admin` 在后台维护中文内容
2. 在对应内容项上点击“生成英文草稿”或“重新翻译”
3. 后台请求 API 翻译对应内容
4. API 调用 GLM，返回英文草稿
5. 英文草稿写回对应的 `*_en` 字段
6. 管理员可以继续人工修改英文内容

### Trigger Strategy

第一期采用**按钮触发**，不在中文保存时自动调用翻译。

原因：

- 更符合运营感知，避免每次保存都额外等待
- 更容易控制 token 消耗
- 避免在内容仍未写完时频繁生成半成品英文

## Translation Status Model

第一期增加最小可用的英文翻译状态，而不是一开始做完整多语言工作流系统。

每个内容实体增加：

- `translation_status_en`
- `translation_source_en`
- `translation_updated_at`

状态含义：

- `not_translated`: 还没有英文内容
- `machine_draft`: 当前英文由 AI 生成
- `reviewed`: 当前英文经过人工确认或修改
- `stale`: 中文更新后，英文可能过期

来源含义：

- `machine`
- `manual`

## Overwrite Rules

### When English Is Empty

- 允许直接生成英文草稿
- 写入英文字段
- 状态设为 `machine_draft`

### When English Is Machine Generated

- 允许重新翻译并覆盖
- 状态保持 `machine_draft`

### When English Was Manually Edited

- 默认不自动覆盖
- 如果中文后续更新，只把状态改为 `stale`
- 需要管理员手动点击“重新翻译并覆盖”才替换英文内容

## Modular Architecture

### 1. Translation Provider

负责与外部模型平台通信。

第一期实现：

- `GLMTranslationProvider`

职责：

- 拼接请求
- 处理鉴权
- 处理超时与错误返回
- 输出统一翻译结果

### 2. Translation Service

负责统一业务规则，不暴露模型细节给路由层。

职责：

- 接收内容类型和字段
- 调用 provider
- 应用术语表和 prompt 模板
- 返回结构化的英文字段 patch

### 3. Content Translation Adapter

负责把不同实体映射成“可翻译字段集合”。

第一期包含：

- `PageTranslationAdapter`
- `PageSectionTranslationAdapter`
- `ArticleTranslationAdapter`
- `MilestoneTranslationAdapter`

职责：

- 提取中文字段
- 只翻译允许翻译的字段
- 把结果映射回对应 `*_en` 字段

### 4. Admin Translation API

为后台提供统一动作入口。

建议路由：

- `POST /api/admin/ai-translation/pages/{page_key}`
- `POST /api/admin/ai-translation/page-sections/{section_id}`
- `POST /api/admin/ai-translation/articles/{article_id}`
- `POST /api/admin/ai-translation/milestones/{milestone_id}`

请求参数至少支持：

- `mode`: `generate` | `regenerate`

## Prompting Rules

GLM 的 prompt 需要保持翻译而不是创作：

- 目标是“忠实、自然、适合官网”
- 保留专有名词规则
- 不擅自扩写事实
- HTML 内容仅翻译文本，不破坏标签结构

固定术语第一期内置在后端配置中，例如：

- `风云英歌队` -> `Fengyun Yingge Team`
- `英歌` -> `Yingge`
- `潮汕` -> `Chaoshan`

## Error Handling

如果模型调用失败：

- 不影响中文内容保存
- 不清空已有英文
- API 返回明确错误信息给后台
- 后台提示“生成英文草稿失败，请稍后重试”

如果部分字段翻译成功：

- 只有在响应结构完整且可映射时才落库
- 第一期开启保守策略：单实体翻译失败则整次不写入

## Validation Standard

完成后必须满足：

- 后端 provider/service/adapter 有测试覆盖
- 管理员可对页面、section、文章、里程碑单独触发英文草稿生成
- 英文字段成功写回数据库
- 中文更新后可把人工英文标记为 `stale`
- `web` 和 `admin` build 通过
- 浏览器审核能完成“后台生成英文草稿 -> 门户英文页显示新内容”的主链路

## Note

本设计按用户要求直接进入计划与实现，不额外扩展到门户实时翻译或完整多语言审批系统。

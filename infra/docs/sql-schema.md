# 风云英歌队官网 SQL 文档（一期）

## 1. 文档定位

本文档用于说明一期数据库脚本、执行顺序、表结构归属和各数据实体在业务中的职责。

当前版本：
- 版本：`v0.2`
- 日期：`2026-03-21`
- 状态：`当前对齐版`

---

## 2. 当前数据库信息

- 数据库名：`fengyun`
- 数据库类型：`MySQL 8.0`
- 字符集：`utf8mb4`
- 排序规则：`utf8mb4_0900_ai_ci`

---

## 3. 当前 SQL 文件

当前 SQL 文件位于 [infra/sql](/Users/huabi/code/FY/FY/infra/sql)。

### 3.1 第一批：基础能力表

文件：
- [001_foundation_schema.sql](/Users/huabi/code/FY/FY/infra/sql/001_foundation_schema.sql)

用途：
- 管理员与角色
- 媒体资源中心
- 站点配置
- 线索收集
- 审计日志
- 访问事件

### 3.2 第二批：内容域表

文件：
- [002_content_schema.sql](/Users/huabi/code/FY/FY/infra/sql/002_content_schema.sql)

用途：
- 页面与页面模块
- 导航
- 文章与标签分类
- 成员轻量模块
- 里程碑

### 3.3 第三批：本地开发种子数据

文件：
- [003_seed_local_data.sql](/Users/huabi/code/FY/FY/infra/sql/003_seed_local_data.sql)

用途：
- 初始化本地开发管理员账号
- 建立默认超级管理员角色关系
- 注入本地演示内容（文章、标签关系、里程碑）

### 3.4 第四批到第十一批：本地热修与门户模块对齐

文件：
- [004_local_hotfix.sql](/Users/huabi/code/FY/FY/infra/sql/004_local_hotfix.sql)
- [005_content_text_hotfix.sql](/Users/huabi/code/FY/FY/infra/sql/005_content_text_hotfix.sql)
- [006_encoding_recovery.sql](/Users/huabi/code/FY/FY/infra/sql/006_encoding_recovery.sql)
- [007_portal_module_alignment.sql](/Users/huabi/code/FY/FY/infra/sql/007_portal_module_alignment.sql)
- [008_homepage_storyline_rebuild.sql](/Users/huabi/code/FY/FY/infra/sql/008_homepage_storyline_rebuild.sql)
- [009_about_page_rebuild.sql](/Users/huabi/code/FY/FY/infra/sql/009_about_page_rebuild.sql)
- [010_culture_page_rebuild.sql](/Users/huabi/code/FY/FY/infra/sql/010_culture_page_rebuild.sql)
- [011_newsroom_page_rebuild.sql](/Users/huabi/code/FY/FY/infra/sql/011_newsroom_page_rebuild.sql)

用途：
- 修复本地调试过程中的中文内容异常
- 回写门户页面正式文案
- 恢复错误编码造成的页面内容损坏
- 为 `news / gallery / contact / team` 等页面补齐模块 section
- 让后台“页面编辑器”与门户页面模块实现一一对应
- 按首页蓝图补齐首页叙事模块与排序
- 按关于我们页蓝图补齐品牌说明页模块与排序
- 按英歌文化页蓝图补齐沉浸式文化叙事模块与排序
- 按动态中心蓝图补齐精选策展与页尾 CTA 模块

---

## 4. 执行顺序

新环境初始化时，按以下顺序执行：

1. 创建数据库 `fengyun`
2. 执行 [001_foundation_schema.sql](/Users/huabi/code/FY/FY/infra/sql/001_foundation_schema.sql)
3. 执行 [002_content_schema.sql](/Users/huabi/code/FY/FY/infra/sql/002_content_schema.sql)
4. 如需本地登录后台，执行 [003_seed_local_data.sql](/Users/huabi/code/FY/FY/infra/sql/003_seed_local_data.sql)
5. 如需得到当前后台专业化重构后的完整门户模块，请继续执行 [007_portal_module_alignment.sql](/Users/huabi/code/FY/FY/infra/sql/007_portal_module_alignment.sql)
6. 如需得到新版首页结构，请执行 [008_homepage_storyline_rebuild.sql](/Users/huabi/code/FY/FY/infra/sql/008_homepage_storyline_rebuild.sql)
7. 如需得到新版关于我们结构，请执行 [009_about_page_rebuild.sql](/Users/huabi/code/FY/FY/infra/sql/009_about_page_rebuild.sql)
8. 如需得到新版英歌文化结构，请执行 [010_culture_page_rebuild.sql](/Users/huabi/code/FY/FY/infra/sql/010_culture_page_rebuild.sql)
9. 如需得到新版动态中心结构，请执行 [011_newsroom_page_rebuild.sql](/Users/huabi/code/FY/FY/infra/sql/011_newsroom_page_rebuild.sql)

执行命令：

```bash
docker exec -i fy-mysql mysql -uroot -p123456 fengyun < /Users/huabi/code/FY/FY/infra/sql/001_foundation_schema.sql
docker exec -i fy-mysql mysql -uroot -p123456 fengyun < /Users/huabi/code/FY/FY/infra/sql/002_content_schema.sql
docker exec -i fy-mysql mysql -uroot -p123456 fengyun < /Users/huabi/code/FY/FY/infra/sql/003_seed_local_data.sql
docker exec -i fy-mysql mysql --default-character-set=utf8mb4 -uroot -p123456 fengyun < /Users/huabi/code/FY/FY/infra/sql/007_portal_module_alignment.sql
docker exec -i fy-mysql mysql --default-character-set=utf8mb4 -uroot -p123456 fengyun < /Users/huabi/code/FY/FY/infra/sql/008_homepage_storyline_rebuild.sql
docker exec -i fy-mysql mysql --default-character-set=utf8mb4 -uroot -p123456 fengyun < /Users/huabi/code/FY/FY/infra/sql/009_about_page_rebuild.sql
docker exec -i fy-mysql mysql --default-character-set=utf8mb4 -uroot -p123456 fengyun < /Users/huabi/code/FY/FY/infra/sql/010_culture_page_rebuild.sql
docker exec -i fy-mysql mysql --default-character-set=utf8mb4 -uroot -p123456 fengyun < /Users/huabi/code/FY/FY/infra/sql/011_newsroom_page_rebuild.sql
```

---

## 5. 表结构总览

当前一期数据库主要分成 6 个域。

### 5.1 身份与权限域

表：
- `admin_roles`
- `admin_users`
- `admin_user_roles`

职责：
- 管理后台账号
- 管理后台角色
- 建立用户与角色关系

一期设计原则：
- 先支持两类主角色模型
- 不做复杂权限点树

### 5.2 媒体资源域

表：
- `media_assets`

职责：
- 统一管理图片、视频、文件等资源
- 记录 COS 资源定位信息
- 为文章、页面、里程碑等模块复用

说明：
- 当前 `storage_provider` 已支持 `cos`
- 后续接入腾讯云 COS 时，主要依赖 `storage_key` 和 `public_url`
- 资源表保留 `deleted_at`，用于后台软删除和误删恢复

### 5.3 站点配置域

表：
- `site_settings`
- `pages`
- `page_sections`
- `navigation_items`

职责：
- 管理站点级配置
- 管理页面元信息
- 管理页面模块内容
- 管理导航结构

设计原则：
- 一期采用“固定模板 + 模块字段配置”
- 不做拖拽式页面装修

### 5.4 线索与转化域

表：
- `lead_submissions`

职责：
- 承接联系合作表单
- 记录合作类型与基本信息
- 记录活动时间、活动地点、预算范围等关键商务信息
- 支持后台跟进状态

当前状态枚举：
- `pending`
- `contacted`
- `following`
- `completed`
- `closed`

说明：
- 当前状态值已经按业务流程命名
- 后台展示层统一映射为“待处理 / 已联系 / 跟进中 / 已完成 / 已关闭”
- 后台跟进备注使用 `admin_remark` 字段，和用户原始需求 `message` 分离
- 表单字段已包含 `event_date`、`event_location`、`budget_range`，用于提升合作线索质量

### 5.5 审计与访问域

表：
- `audit_logs`
- `visit_events`

职责：
- 记录后台操作行为
- 记录前台访问事件

设计原则：
- 一期先保留基础可追溯能力
- 不做重分析模型

### 5.6 内容域

表：
- `article_categories`
- `article_tags`
- `articles`
- `article_tag_relations`
- `members`
- `milestones`

职责：
- 新闻动态与内容传播
- 品牌里程碑展示
- 关于页轻量人物信息

说明：
- `members` 当前保留为轻量模块，不代表一期一定做完整成员系统

---

## 6. 表与产品模块映射

### 6.1 后台模块映射

管理员管理：
- `admin_users`
- `admin_roles`
- `admin_user_roles`

文章管理：
- `articles`
- `article_categories`
- `article_tags`
- `article_tag_relations`

媒体资源管理：
- `media_assets`

页面内容管理：
- `pages`
- `page_sections`

导航管理：
- `navigation_items`

线索管理：
- `lead_submissions`

SEO 与站点设置：
- `pages`
- `site_settings`

里程碑管理：
- `milestones`

操作日志：
- `audit_logs`

### 6.2 前台页面映射

首页：
- `pages`
- `page_sections`
- `articles`
- `milestones`
- `media_assets`

关于我们：
- `pages`
- `page_sections`
- `members`
- `milestones`

英歌文化：
- `pages`
- `page_sections`

新闻动态：
- `articles`
- `article_categories`
- `article_tags`

风采展示：
- `media_assets`

演出与活动：
- 一期先复用 `articles` + `media_assets`

联系合作：
- `pages`
- `page_sections`
- `lead_submissions`

---

## 7. 当前结构的优点

- 支持品牌官网的一期核心需求
- 页面与内容分层相对清晰
- 线索能力已经有独立数据入口
- COS 接入方向已经预留
- 后续可以继续扩展而不必完全重建

---

## 8. 当前结构的实现说明

### 8.1 线索状态中文展示在后台层统一

当前 `lead_submissions.status` 已采用业务语义英文值：
- `pending`
- `contacted`
- `following`
- `completed`
- `closed`

后台展示层建议统一映射为：
- 待处理
- 已联系
- 跟进中
- 已完成
- 已关闭

### 8.2 文章与“演出活动”一期先共用内容体系

为了控制一期复杂度，新闻和活动内容先以统一文章体系承载。  
如果后续发现“演出案例”和“新闻稿”结构差异明显，再拆成独立 `performances` 表。

### 8.3 成员表在一期按轻量模块处理

`members` 表当前已建，但一期只作为关于我们页面中的轻量模块使用，不作为独立重点内容系统。

### 8.4 双语字段将在页面配置层优先展开

当前 SQL 以单语言主字段为主。  
一期双语能力优先在页面配置和核心静态页面层实现，动态内容先以中文优先。

---

## 9. 后续 SQL 文档规划

后续可继续增加以下 SQL 或迁移文档：

1. 初始化管理员数据脚本
2. 示例页面数据脚本
3. 示例导航数据脚本
4. 示例站点设置脚本
5. 迁移体系说明

---

## 10. 当前结论

当前 SQL 已经覆盖：
- 后台账号体系
- 媒体资源中心
- 页面内容管理基础
- 文章与里程碑内容模型
- 合作线索与审计能力

这已经足够作为一期开发的数据库基础版本。

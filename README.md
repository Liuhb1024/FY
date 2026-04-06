# 风云英歌队官网项目说明

## 1. 项目定位

本目录是风云英歌队新官网项目的正式工作区。

项目目标不是延续旧项目的单页展示站结构，而是重建一套更适合长期运营的一期系统：

- 以前台品牌展示为主
- 以合作线索转化为核心
- 以内容沉淀为长期支撑
- 以双语能力和后续扩展为预留方向

旧项目仍保留在 `/Users/huabi/code/FY/fengyun`，仅作为参考，不作为新项目继续开发的基础目录。

---

## 2. 一句话定义

风云英歌队官网是一套以品牌展示为主、以合作转化为核心、兼顾内容传播与资产沉淀的双语官方网站。

---

## 3. 最终成品预期

一期完成后，最终成品不是一个简单的展示页集合，而是一套可以持续运营的官网系统。

最终成品应满足：

- 有明确品牌辨识度和文化气质的前台官网
- 有可直接承接合作需求的联系合作页和表单
- 有可持续更新的新闻与媒体内容体系
- 有可供管理员日常维护的后台系统
- 有可扩展的数据库、API 和部署结构

最终成品不追求：

- 功能很多
- 后台很重
- 拖拽装修
- 复杂业务平台化

最终成品追求的是：

- 品牌感
- 信任感
- 转化效率
- 可维护性

---

## 4. 一期目标

一期重点不是把功能做得很重，而是先把最关键的事情做好。

### 4.1 品牌目标

- 让访客快速理解“风云英歌队是谁”
- 建立专业、真实、有文化气质的品牌印象
- 强化可信度和辨识度

### 4.2 转化目标

- 承接演出合作
- 承接媒体采访
- 承接文创联名或品牌合作
- 让用户可以直接提交合作线索

### 4.3 内容目标

- 沉淀官方图文与视觉资产
- 支撑长期内容传播
- 保证官网是持续更新、持续活跃的

---

## 5. 一期范围

### 5.1 前台页面

- 首页
- 关于我们
- 英歌文化
- 新闻动态
- 风采展示
- 演出与活动
- 联系合作
- 提交成功页

### 5.2 后台模块

- 管理员登录
- 文章管理
- 媒体资源管理
- 页面内容管理
- 导航管理
- SEO 基础设置
- 线索管理
- 管理员管理

### 5.3 一期保留的内容类型

- 文章
- 图片
- 视频
- 里程碑

### 5.4 一期弱化处理的内容类型

- 成员

成员信息一期不做完整独立系统，优先作为“关于我们”页中的轻量内容模块存在。

### 5.5 一期明确不做

- 用户注册登录
- 在线商城
- 复杂预约系统
- 拖拽式页面装修
- 审批流
- 多站点
- 重数据驾驶舱
- 复杂权限树

---

## 6. 目标用户

项目一期聚焦四类用户：

### 6.1 普通访客

- 了解团队和英歌文化
- 浏览视频、图片和新闻
- 建立信任感与关注意愿

### 6.2 演出合作方 / 商务合作方

- 判断团队是否专业可靠
- 查看演出和活动案例
- 提交合作需求

### 6.3 媒体 / 学校 / 机构

- 获取团队背景资料
- 查看活动记录和里程碑
- 发起采访或合作邀约

### 6.4 团队内部管理员

- 发布内容
- 管理资源
- 维护页面
- 跟进线索

---

## 7. 产品原则

- 前台视觉表达以品牌高级感为主，内容运营效率为辅
- 内容存在的目的是增强信任和转化，不是堆信息
- 表单转化是一期 P0 能力
- 后台以“够用、稳定、可持续维护”为目标
- 双语能力先覆盖核心静态页面，不做全站重国际化
- 前台设计标准要对齐高质量海外独立站与品牌站，而不是常规模板化官网

---

## 8. 系统组成

新系统由 4 个部分组成。

### 8.1 `web`

对外官网前台，负责：

- 品牌展示
- 内容承载
- 页面 SEO
- 合作表单提交

### 8.2 `admin`

后台管理台，负责：

- 内容发布
- 媒体资源管理
- 页面内容维护
- 导航管理
- SEO 设置
- 线索跟进

### 8.3 `api`

后端服务，负责：

- 管理员认证
- 权限控制
- 内容 API
- 页面配置 API
- 线索 API
- 媒体资源元数据管理
- 审计日志和基础访问事件

### 8.4 `infra`

基础设施与文档目录，负责：

- SQL 文件
- 架构说明
- PRD
- 开发计划
- 部署与环境约定

---

## 11. 当前工程状态

当前项目已经具备以下可运行能力：

- 前台官网主页面与核心品牌页
- 核心静态页中英文双语
- 联系合作表单与后台线索跟进
- 文章、媒体、里程碑的后台维护
- 腾讯云 COS 真实上传与公开展示
- 访问事件采集与后台统计概览

当前还在持续优化的方向：

- 前台品牌质感继续精修
- 后台结构继续收口与减重
- 生产部署与上线细节完善

当前整体完成度已经进入第一版可交付区间，可以按“主功能完成，进入上线收口阶段”来理解。

---

## 12. 部署文件

目前项目内已经提供两套部署相关文件：

- 本地开发：
  - [docker-compose.local.yml](/Users/huabi/code/FY/FY/infra/docker/docker-compose.local.yml)
- 生产部署：
  - [docker-compose.prod.yml](/Users/huabi/code/FY/FY/infra/docker/docker-compose.prod.yml)
  - [production.conf](/Users/huabi/code/FY/FY/infra/nginx/production.conf)
  - [.env.production.example](/Users/huabi/code/FY/FY/infra/docker/.env.production.example)
  - [production-deployment.md](/Users/huabi/code/FY/FY/infra/docs/production-deployment.md)
  - [go-live-checklist.md](/Users/huabi/code/FY/FY/infra/docs/go-live-checklist.md)

前后端容器文件也已经补齐：

- [api/Dockerfile](/Users/huabi/code/FY/FY/api/Dockerfile)
- [web/Dockerfile](/Users/huabi/code/FY/FY/web/Dockerfile)
- [admin/Dockerfile](/Users/huabi/code/FY/FY/admin/Dockerfile)

---

## 9. 技术方向

一期技术方案：

- `web/`: Next.js 前台官网
- `admin/`: 独立后台前端
- `api/`: FastAPI 后端 API
- `MySQL`: 主数据库
- `Redis`: 缓存与部分运行时支持
- `腾讯云 COS`: 媒体资源存储
- `Docker Compose`: 本地与生产部署基础

---

## 10. 前端设计标准

前端不是做传统企业官网风格，而是要向高质量海外独立站和品牌官网靠拢。

核心要求：

- 首页必须有强叙事感
- 版式要有明显的设计控制力
- 字体、留白、图片、视频、模块节奏要统一
- 动效要克制但有效，服务于品牌表达
- CTA 不应像普通表单入口，而应自然融入页面叙事
- 移动端不能只求可用，也要保留质感

实现方向：

- 保留旧项目的深色、金红、仪式感基调
- 但整体结构升级为更像精品独立站的多页面官网
- 视觉标准参考当前国际设计奖站和优秀品牌站

---

## 11. 当前目录结构

```text
FY/
├── README.md
├── api/
│   └── README.md
├── admin/
│   └── README.md
├── web/
│   └── README.md
└── infra/
    ├── docs/
    │   ├── architecture.md
    │   ├── development-plan.md
    │   ├── prd.md
    │   └── sql-schema.md
    └── sql/
        ├── 001_foundation_schema.sql
        └── 002_content_schema.sql
```

---

## 12. 目标目录结构

当前目录还处于文档阶段，正式开发后目标目录结构如下：

```text
FY/
├── README.md
├── api/
│   ├── README.md
│   ├── app/
│   │   ├── api/
│   │   │   ├── admin/
│   │   │   ├── portal/
│   │   │   ├── deps.py
│   │   │   └── router.py
│   │   ├── core/
│   │   ├── db/
│   │   │   ├── models/
│   │   │   ├── migrations/
│   │   │   └── session.py
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   ├── tests/
│   ├── pyproject.toml
│   ├── .env.example
│   └── Dockerfile
├── web/
│   ├── README.md
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── features/
│   │   ├── lib/
│   │   └── styles/
│   ├── public/
│   ├── package.json
│   └── .env.example
├── admin/
│   ├── README.md
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── features/
│   │   ├── lib/
│   │   └── styles/
│   ├── public/
│   ├── package.json
│   └── .env.example
└── infra/
    ├── docs/
    ├── sql/
    ├── docker/
    └── nginx/
```

说明：

- `web` 和 `admin` 保持分离，避免后台和官网互相污染
- `api` 以单体服务支撑一期全部业务
- `infra` 集中放环境、SQL、部署与文档

---

## 13. 模块边界

### 13.1 前台负责什么

- 官网页面展示
- 页面 SEO 输出
- 读取已发布内容
- 提交合作线索

### 13.2 前台不负责什么

- 复杂内容编辑
- 权限判断
- 资源上传
- 线索管理

### 13.3 后台负责什么

- 内容创建、编辑、发布
- 页面内容维护
- 导航配置
- SEO 配置
- 线索状态和备注维护
- 线索中的活动时间、地点、预算等商务字段查看与跟进

### 13.4 后台不负责什么

- 可视化拖拽装修
- 多站点运营
- 审批流

### 13.5 API 负责什么

- 前后台统一数据入口
- 认证和权限
- 业务规则与数据约束
- 审计记录

---

## 14. 内容模型总览

一期主要内容对象如下：

- 页面 `pages`
- 页面模块 `page_sections`
- 导航 `navigation_items`
- 文章 `articles`
- 分类 `article_categories`
- 标签 `article_tags`
- 媒体资源 `media_assets`
- 里程碑 `milestones`
- 轻量成员 `members`
- 合作线索 `lead_submissions`

内容设计原则：

- 文章用于持续传播
- 媒体资源用于信任建设
- 页面内容用于品牌叙事
- 线索用于转化闭环

---

## 15. 文档说明

### 15.1 产品文档

- [prd.md](/Users/huabi/code/FY/FY/infra/docs/prd.md)

### 15.2 计划文档

- [development-plan.md](/Users/huabi/code/FY/FY/infra/docs/development-plan.md)

### 15.3 SQL 文档

- [sql-schema.md](/Users/huabi/code/FY/FY/infra/docs/sql-schema.md)
- [001_foundation_schema.sql](/Users/huabi/code/FY/FY/infra/sql/001_foundation_schema.sql)
- [002_content_schema.sql](/Users/huabi/code/FY/FY/infra/sql/002_content_schema.sql)
- [003_seed_local_data.sql](/Users/huabi/code/FY/FY/infra/sql/003_seed_local_data.sql)

### 15.4 架构说明

- [architecture.md](/Users/huabi/code/FY/FY/infra/docs/architecture.md)
- [local-development.md](/Users/huabi/code/FY/FY/infra/docs/local-development.md)

---

## 16. 数据库说明

### 16.1 当前数据库

- 数据库名：`fengyun`
- 当前开发环境：本地 Docker MySQL 8.0

### 16.2 SQL 执行顺序

```bash
docker exec -i fy-mysql mysql -uroot -p123456 fengyun < /Users/huabi/code/FY/FY/infra/sql/001_foundation_schema.sql
docker exec -i fy-mysql mysql -uroot -p123456 fengyun < /Users/huabi/code/FY/FY/infra/sql/002_content_schema.sql
```

### 16.3 当前 SQL 范围

已覆盖：

- 管理员与角色
- 媒体资源
- 页面与导航
- 文章与标签分类
- 里程碑
- 成员轻量模块
- 线索
- 审计日志
- 访问事件

---

## 17. 本地环境现状

当前已确认的本地基础设施：

- MySQL：`127.0.0.1:3306`
- Redis：`127.0.0.1:6380`
- Database：`fengyun`

后续接入：

- 腾讯云 COS

---

## 18. 环境变量规划

以下为一期环境变量方向。

### 18.1 API

```env
APP_ENV=development
APP_HOST=0.0.0.0
APP_PORT=8000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=fengyun
DB_USER=root
DB_PASSWORD=123456
REDIS_URL=redis://127.0.0.1:6380/0
JWT_SECRET=
JWT_EXPIRE_MINUTES=1440
COS_SECRET_ID=
COS_SECRET_KEY=
COS_REGION=
COS_BUCKET=
COS_DOMAIN=
```

### 18.2 Web

```env
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000
NEXT_PUBLIC_SITE_URL=http://127.0.0.1:3000
```

### 18.3 Admin

```env
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000
NEXT_PUBLIC_ADMIN_SITE_URL=http://127.0.0.1:3001
```

---

## 19. 开发约束

在正式编码前，优先遵循以下顺序：

1. 确认 PRD
2. 确认 SQL 文档
3. 完成详细 README
4. 确认开发计划
5. 再进入正式开发

当前状态：

- 文档阶段进行中
- 数据库基础表已落库
- 内容域表已落库
- 业务代码尚未开始

---

## 20. 开发顺序

按以下顺序推进：

1. 文档定稿
2. 数据结构定稿
3. 后端骨架
4. 认证与权限基础
5. 线索管理
6. 页面内容管理
7. 文章与媒体管理
8. 后台页面开发
9. 前台核心页面开发
10. 联调与测试
11. 部署准备

---

## 21. 阶段性交付物

### 21.1 文档阶段

- PRD
- 开发计划
- SQL 文档
- README

### 21.2 工程阶段

- API 骨架
- Web 骨架
- Admin 骨架
- Docker Compose
- 环境变量模板

### 21.3 功能阶段

- 认证与权限
- 页面管理
- 文章管理
- 媒体资源管理
- 线索管理
- 前台页面

### 21.4 上线阶段

- 部署脚本
- Nginx 配置
- 生产环境变量
- 上线检查清单

---

## 22. 部署方式

一期部署方式：

- 1 台云服务器
- Docker Compose
- Nginx 反向代理
- MySQL
- Redis
- 腾讯云 COS
- HTTPS 域名接入

说明：

- 本地与生产尽量保持一致的容器化思路
- 对象存储不放本地，统一使用腾讯云 COS

---

## 23. 质量要求

一期最低质量要求：

- 前后台关键流程可用
- 表单提交流程完整
- 管理员登录和权限可用
- 桌面端和移动端均可正常浏览
- 关键页面基础 SEO 正常

---

## 24. 后续扩展方向

一期完成后，最终成品应满足：

- 有明显品牌辨识度的双语官网
- 有完整的合作提交流程
- 有可维护的后台内容系统
- 有稳定的数据库和 API 基础
- 有清晰的工程结构和部署方式

---

## 25. 已确认关键决策

- 风采展示页采用单页面分区展示，视频和图片在同一页内组织
- 演出与活动页一期以历史案例为主，不做未来档期系统
- 英文版采用独立英文路由，动态内容中文优先
- 联系合作表单一期先写库并进入后台跟进，不强制接入邮件通知
- 关于我们页以品牌故事和理念为主，团队介绍为辅

---

## 26. 下一步

当前下一步是：

1. 继续确认 PRD 和 SQL 文档细节
2. 根据确认结果补充最终 README
3. 冻结一期范围
4. 再正式进入代码开发

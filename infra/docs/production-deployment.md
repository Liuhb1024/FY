# 生产部署说明

## 1. 部署目标

本项目生产环境采用 `Docker Compose + Nginx`，适合单台云服务器部署：

- `web` 负责官网前台
- `admin` 负责后台管理台
- `api` 负责后端接口
- `mysql` 负责主数据库
- `redis` 负责缓存和运行时支持
- `nginx` 负责域名入口和反向代理

建议域名规划：

- 官网：`fengyun.example.com`
- 后台：`admin.fengyun.example.com`

## 2. 准备环境

服务器需要提前安装：

- Docker
- Docker Compose Plugin
- 可用域名解析

建议先把域名解析到服务器公网 IP，再进行 Nginx 和 HTTPS 配置。

## 3. 环境变量

复制环境变量模板：

```bash
cd /Users/huabi/code/FY/FY/infra/docker
cp .env.production.example .env.production
```

至少需要修改这些值：

- `MYSQL_ROOT_PASSWORD`
- `MYSQL_PASSWORD`
- `JWT_SECRET`
- `COS_SECRET_ID`
- `COS_SECRET_KEY`
- `COS_REGION`
- `COS_BUCKET`
- `NEXT_PUBLIC_API_BASE_URL`
- `NEXT_PUBLIC_SITE_URL`
- `VITE_API_BASE_URL`

## 4. Nginx 配置

生产反代配置在：

- [production.conf](/Users/huabi/code/FY/FY/infra/nginx/production.conf)

上线前请把其中的占位域名替换成你的真实域名：

- `fengyun.example.com`
- `www.fengyun.example.com`
- `admin.fengyun.example.com`

## 5. 启动方式

```bash
cd /Users/huabi/code/FY/FY/infra/docker
docker compose --env-file .env.production -f docker-compose.prod.yml up -d --build
```

## 6. 首次上线后检查

建议按这个顺序检查：

1. 官网首页是否正常打开
2. 后台是否可以登录
3. `/api/health` 是否返回正常
4. `/api/ready` 是否返回 `ok`
4. 联系合作表单是否能成功写入数据库
5. 媒体资源是否能正常访问 COS URL

更细的上线动作清单见：

- [go-live-checklist.md](/Users/huabi/code/FY/FY/infra/docs/go-live-checklist.md)

## 7. 健康检查说明

现在本地和生产 `compose` 都已经带了容器健康检查：

- `mysql`：检查 MySQL ping
- `redis`：检查 Redis ping
- `api`：检查 `/api/ready`
- `web`：检查首页响应
- `admin`：检查后台静态入口响应
- `nginx`：检查反向代理入口响应

这意味着在生产环境里，`web / admin / nginx` 都会尽量等待依赖服务健康后再进入稳定状态。

## 8. HTTPS 建议

当前 `production.conf` 只包含 HTTP 入口。

正式上线建议二选一：

- 在服务器 Nginx 层追加 Let’s Encrypt 证书
- 使用云厂商 CDN / 负载均衡统一处理 HTTPS

如果后面要继续收口上线细节，优先做：

- HTTPS
- 域名替换
- 数据库备份策略
- COS 自定义域名

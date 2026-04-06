# 本地开发说明

## 1. 当前本地依赖

当前本地环境约定如下：

- MySQL: `127.0.0.1:3306`
- Redis: `127.0.0.1:6380`
- Database: `fengyun`
- 媒体存储：当前先走“腾讯云 COS 手动上传 + 后台登记”流程
- COS 桶权限：官网展示素材时建议使用“公有读私有写”，否则前台资源 URL 会返回 `403`
- 官网访问埋点：前台页面访问会自动写入 `visit_events`

## 2. API 启动

```bash
cd /Users/huabi/code/FY/FY/api
python3 -m venv .venv
. .venv/bin/activate
pip install -e ".[dev]"
cp .env.example .env
uvicorn app.main:app --reload
```

如果后续要接腾讯云 COS，请在 `api/.env` 中补齐：

```env
COS_SECRET_ID=
COS_SECRET_KEY=
COS_REGION=
COS_BUCKET=
COS_DOMAIN=
```

默认地址：
- API: `http://127.0.0.1:8000`
- Docs: `http://127.0.0.1:8000/docs`

本地管理员种子数据：

```bash
docker exec -i fy-mysql mysql -uroot -p123456 fengyun < /Users/huabi/code/FY/FY/infra/sql/003_seed_local_data.sql
```

默认管理员：
- Username: `admin`
- Password: `admin123456`

## 3. Web 启动

```bash
cd /Users/huabi/code/FY/FY/web
cp .env.example .env.local
npm install
npm run dev
```

默认地址：
- Web: `http://127.0.0.1:3000`

## 4. Admin 启动

```bash
cd /Users/huabi/code/FY/FY/admin
cp .env.example .env.local
npm install
npm run dev
```

默认地址：
- Admin: `http://127.0.0.1:3001`

当前媒体管理流程：
- 可以先选择本地文件，再点击“上传本地文件到 COS 并回填”
- 也可以直接点击“上传并直接创建媒体记录”
- 如果暂时不想真实上传，也可以先点击“生成 COS 推荐路径”做手动登记

为了让本地站点更接近真实效果，建议执行本地种子数据：

```bash
docker exec -i fy-mysql mysql -uroot -p123456 fengyun < /Users/huabi/code/FY/FY/infra/sql/003_seed_local_data.sql
```

这会补充：
- 默认管理员账号
- 默认站点设置
- 示例文章
- 示例标签关系
- 示例里程碑

如果本地曾出现导航中文乱码或管理员密码状态不一致，可以再执行一次：

```bash
docker exec -i fy-mysql mysql -uroot -p123456 fengyun < /Users/huabi/code/FY/FY/infra/sql/004_local_hotfix.sql
```

## 5. Docker 说明

如果后续需要通过容器启动应用层服务，可以使用：

- `/Users/huabi/code/FY/FY/infra/docker/docker-compose.local.yml`

当前这个文件主要用于骨架阶段，不替代你已经启动的 MySQL 和 Redis 容器。

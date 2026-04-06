# 上线检查清单

这份清单用于把风云英歌队官网从“本地可运行”推进到“真实可上线”。

建议按顺序执行，不要跳步。

## 1. 服务器与基础环境

- 已准备云服务器，建议 Linux 发行版为 Ubuntu 22.04 LTS 或同级版本
- 已安装 Docker 与 Docker Compose
- 已开放 `80` 与 `443` 端口
- 已确认服务器能访问腾讯云 COS、公网 npm registry 与 MySQL/Redis 容器网络

## 2. 域名与 HTTPS

- 已准备正式域名
- 域名 A 记录已指向服务器公网 IP
- Nginx 反向代理中的占位域名已替换为真实域名
- HTTPS 方案已确定：
  - 服务器侧 Let’s Encrypt
  - 或 CDN / 负载均衡统一托管 HTTPS

## 3. 生产环境变量

上线前至少确认这些变量：

```env
MYSQL_ROOT_PASSWORD=
MYSQL_DATABASE=fengyun
REDIS_URL=
JWT_SECRET=
NEXT_PUBLIC_API_BASE_URL=
NEXT_PUBLIC_SITE_URL=
COS_SECRET_ID=
COS_SECRET_KEY=
COS_REGION=ap-guangzhou
COS_BUCKET=fy-1322336489
COS_DOMAIN=
```

重点确认：

- `NEXT_PUBLIC_SITE_URL` 必须是正式域名
- `COS_DOMAIN` 如果已有自定义域名，优先填自定义域名
- `JWT_SECRET` 不要继续使用本地默认值
- 腾讯云密钥如果已经暴露过，先轮换再上线

## 4. 数据与内容准备

- 数据库 schema 已执行完成
- 默认管理员已重置为正式密码
- 首页、关于、文化、联系页内容已检查
- 导航项顺序与可见性已检查
- 站点设置中的电话、邮箱、微信、地址、营业时间已填写
- 至少准备 3 篇正式文章
- 至少准备 1 组可展示的图片或视频资源
- 至少准备 2 到 3 条里程碑

## 5. COS 与媒体

- COS 存储桶权限已设置为 `公有读私有写`
- 已确认桶地域为 `ap-guangzhou`
- 后台上传文件后，公网 URL 可直接访问
- 若使用自定义域名，已验证 CDN / CORS / 缓存策略

## 6. 部署动作

建议执行顺序：

1. 填写生产环境变量文件
2. 启动 MySQL / Redis / API / Web / Admin / Nginx
3. 观察容器健康检查全部通过
4. 打开正式域名检查首页与后台入口
5. 再做业务链路验证

## 7. 冒烟测试

上线后至少验证这些链路：

1. 官网首页可正常打开
2. 中文导航全部可点击
3. 英文首页与英文联系页可正常打开
4. 后台可成功登录
5. 联系合作表单提交成功，并能在后台看到线索
6. 线索状态与备注可保存
7. 文章可创建、编辑、删除
8. 媒体可上传到 COS 并在前台显示
9. `/api/health` 返回正常
10. `/api/ready` 返回依赖检查结果
11. `/robots.txt` 和 `/sitemap.xml` 可访问
12. `manifest.webmanifest` 可访问

## 8. 上线后 24 小时内关注点

- 是否出现表单提交失败
- COS 资源是否有 403 / 404
- 后台登录是否稳定
- 访问统计是否持续写入 `visit_events`
- MySQL / Redis 容器是否发生重启
- Nginx 日志中是否有明显 5xx

## 9. 当前最接近上线的剩余事项

以当前代码状态看，最值得优先收口的是：

- 前台最后一轮视觉精修
- 正式域名与 HTTPS 接入
- 服务器实机联调
- 生产密码、密钥与管理员账号收口

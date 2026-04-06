export const TOKEN_KEY = "fengyun_admin_token";

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "") ?? "http://127.0.0.1:8000";

export const SITE_BASE_URL =
  import.meta.env.VITE_SITE_BASE_URL?.replace(/\/$/, "") ?? "http://127.0.0.1:3000";

export const leadStatusOptions = [
  { label: "待处理", value: "pending" },
  { label: "已联系", value: "contacted" },
  { label: "跟进中", value: "following" },
  { label: "已完成", value: "completed" },
  { label: "已关闭", value: "closed" },
];

export const pageStatusOptions = [
  { label: "草稿", value: "draft" },
  { label: "已发布", value: "published" },
  { label: "已归档", value: "archived" },
];

export const articleStatusOptions = [
  { label: "草稿", value: "draft" },
  { label: "已发布", value: "published" },
  { label: "已归档", value: "archived" },
];

export const articleSourceTypeOptions = [
  { label: "原创内容", value: "original" },
  { label: "公众号导入", value: "wechat_import" },
  { label: "外部来源", value: "external" },
];

export const milestoneStatusOptions = [
  { label: "草稿", value: "draft" },
  { label: "已发布", value: "published" },
  { label: "已归档", value: "archived" },
];

export const mediaStatusOptions = [
  { label: "已上传", value: "uploaded" },
  { label: "处理中", value: "processing" },
  { label: "可用", value: "ready" },
  { label: "失败", value: "failed" },
];

export const mediaTypeOptions = [
  { label: "图片", value: "image" },
  { label: "视频", value: "video" },
  { label: "音频", value: "audio" },
  { label: "文件", value: "document" },
];

export const storageProviderOptions = [
  { label: "腾讯云 COS", value: "cos" },
  { label: "本地", value: "local" },
];

export const navigationTypeOptions = [
  { label: "页面", value: "page" },
  { label: "外链", value: "external" },
  { label: "锚点", value: "anchor" },
];

export const contactSettingLabels: Record<string, string> = {
  service_phone: "联系电话",
  service_email: "联系邮箱",
  wechat_id: "微信号",
  service_address: "联系地址",
  business_hours: "服务时间",
};

export const socialSettingLabels: Record<string, string> = {
  douyin_url: "抖音地址",
  xiaohongshu_url: "小红书地址",
  wechat_channel_url: "视频号地址",
  qr_code_matrix: "二维码矩阵",
};

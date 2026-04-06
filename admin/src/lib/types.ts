export type LoginResponse = {
  access_token: string;
  token_type: string;
  user: {
    id: number;
    username: string;
    display_name: string;
    status: string;
  };
};

export type PageSection = {
  id: number;
  section_key: string;
  section_name: string;
  section_type: string;
  sort_order: number;
  is_enabled: boolean;
  props_json: Record<string, unknown> | null;
};

export type PageItem = {
  id: number;
  page_key: string;
  title: string;
  title_en: string | null;
  subtitle: string | null;
  subtitle_en: string | null;
  summary: string | null;
  summary_en: string | null;
  seo_title: string | null;
  seo_title_en: string | null;
  seo_description: string | null;
  seo_description_en: string | null;
  seo_keywords: string | null;
  seo_keywords_en: string | null;
  translation_status_en: string;
  translation_source_en: string | null;
  translation_model_en: string | null;
  translation_updated_at: string | null;
  status: string;
  path: string;
  sections: PageSection[];
};

export type LeadItem = {
  id: number;
  lead_type: string;
  name: string;
  phone: string | null;
  email: string | null;
  organization: string | null;
  event_date: string | null;
  event_location: string | null;
  budget_range: string | null;
  status: string;
  message: string | null;
  admin_remark: string | null;
  created_at: string;
};

export type MediaItem = {
  id: number;
  media_type: string;
  original_name: string;
  storage_key: string;
  public_url: string | null;
  mime_type: string;
  ext: string | null;
  size_bytes: number;
  status: string;
  storage_provider: string;
  created_at: string;
};

export type ArticleCategory = {
  id: number;
  name: string;
  name_en: string | null;
  slug: string;
};

export type ArticleTag = {
  id: number;
  name: string;
  name_en: string | null;
  slug: string;
};

export type NavigationItem = {
  id: number;
  parent_id: number | null;
  page_id: number | null;
  title: string;
  title_en: string | null;
  nav_type: string;
  path: string | null;
  external_url: string | null;
  anchor_target: string | null;
  icon_name: string | null;
  sort_order: number;
  is_visible: boolean;
  open_in_new_tab: boolean;
};

export type SiteSettingItem = {
  id: number;
  setting_group: string;
  setting_key: string;
  value_json: unknown;
  description: string | null;
};

export type SiteSettingGroup = {
  setting_group: string;
  items: SiteSettingItem[];
};

export type VisitPageStat = {
  page_path: string;
  visits: number;
};

export type VisitEventItem = {
  id: number;
  session_id: string | null;
  page_path: string;
  referer: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  device_type: string | null;
  browser: string | null;
  os: string | null;
  ip_address: string | null;
  created_at: string;
};

export type VisitOverview = {
  total_visits: number;
  unique_sessions: number;
  top_pages: VisitPageStat[];
  recent_events: VisitEventItem[];
};

export type VisitTrendPoint = {
  date: string;
  visits: number;
  unique_sessions: number;
};

export type VisitDeviceStat = {
  label: string;
  value: number;
};

export type VisitAnalytics = {
  daily: VisitTrendPoint[];
  devices: VisitDeviceStat[];
};

export type MilestoneItem = {
  id: number;
  title: string;
  title_en: string | null;
  description: string | null;
  description_en: string | null;
  event_date: string;
  location: string | null;
  location_en: string | null;
  translation_status_en: string;
  translation_source_en: string | null;
  translation_model_en: string | null;
  translation_updated_at: string | null;
  category: string | null;
  is_highlight: boolean;
  sort_order: number;
  status: string;
  created_at: string;
};

export type ArticleItem = {
  id: number;
  title: string;
  title_en: string | null;
  slug: string;
  summary: string | null;
  summary_en: string | null;
  content: string;
  content_en: string | null;
  source_type: string;
  source_url: string | null;
  author_name?: string | null;
  seo_title: string | null;
  seo_title_en: string | null;
  seo_description: string | null;
  seo_description_en: string | null;
  seo_keywords: string | null;
  seo_keywords_en: string | null;
  translation_status_en: string;
  translation_source_en: string | null;
  translation_model_en: string | null;
  translation_updated_at: string | null;
  status: string;
  is_featured: boolean;
  published_at: string | null;
  category: ArticleCategory | null;
  tags: ArticleTag[];
};

export type WechatImportPreview = {
  source_url: string;
  title: string;
  summary: string | null;
  slug_suggestion: string;
  author_name: string | null;
  content_preview: string;
  import_note: string;
};

export type DashboardState = {
  pages: PageItem[];
  leads: LeadItem[];
  media: MediaItem[];
  articles: ArticleItem[];
  categories: ArticleCategory[];
  tags: ArticleTag[];
  navigationItems: NavigationItem[];
  contactSettings: SiteSettingItem[];
  socialSettings: SiteSettingItem[];
  visitOverview: VisitOverview;
  visitAnalytics: VisitAnalytics;
  milestones: MilestoneItem[];
};

export type PageDraft = {
  title: string;
  title_en: string;
  subtitle: string;
  subtitle_en: string;
  summary: string;
  summary_en: string;
  seo_title: string;
  seo_title_en: string;
  seo_description: string;
  seo_description_en: string;
  seo_keywords: string;
  seo_keywords_en: string;
  status: string;
};

export type LeadDraft = {
  status: string;
  admin_remark: string;
};

export type SectionDraft = {
  section_name: string;
  sort_order: number;
  is_enabled: boolean;
  props_json_text: string;
};

export type NavigationDraft = {
  title: string;
  title_en: string;
  nav_type: string;
  path: string;
  external_url: string;
  anchor_target: string;
  icon_name: string;
  sort_order: number;
  is_visible: boolean;
  open_in_new_tab: boolean;
};

export type SiteSettingDraft = {
  value_json: string;
  description: string;
};

export type MilestoneDraft = {
  title: string;
  title_en: string;
  description: string;
  description_en: string;
  event_date: string;
  location: string;
  location_en: string;
  category: string;
  is_highlight: boolean;
  sort_order: number;
  status: string;
};

export type MediaUploadPlan = {
  storage_provider: string;
  configured: boolean;
  bucket: string | null;
  region: string | null;
  key_prefix: string;
  suggested_key: string;
  public_url: string | null;
  instructions: string[];
};

export type MediaFileUploadResult = {
  storage_provider: string;
  configured: boolean;
  bucket: string | null;
  region: string | null;
  storage_key: string;
  public_url: string | null;
  original_name: string;
  mime_type: string;
  ext: string | null;
  size_bytes: number;
  status: string;
};

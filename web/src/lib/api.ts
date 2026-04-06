export type PageSection = {
  id: number;
  section_key: string;
  section_name: string;
  section_type: string;
  sort_order: number;
  is_enabled: boolean;
  props_json: Record<string, unknown> | null;
};

export type PageData = {
  id: number;
  page_key: string;
  name: string;
  page_type: string;
  path: string;
  slug: string | null;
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
  status: string;
  published_at: string | null;
  sections: PageSection[];
};

export type ArticleData = {
  id: number;
  title: string;
  title_en: string | null;
  slug: string;
  summary: string | null;
  summary_en: string | null;
  content: string;
  content_en: string | null;
  content_format: string;
  source_type: string;
  source_url: string | null;
  author_name: string | null;
  seo_title: string | null;
  seo_title_en: string | null;
  seo_description: string | null;
  seo_description_en: string | null;
  seo_keywords: string | null;
  seo_keywords_en: string | null;
  status: string;
  is_featured: boolean;
  published_at: string | null;
  view_count: number;
  category: {
    id: number;
    name: string;
    name_en: string | null;
    slug: string;
  } | null;
  tags: Array<{
    id: number;
    name: string;
    name_en: string | null;
    slug: string;
  }>;
};

export type MediaAsset = {
  id: number;
  media_type: string;
  storage_provider: string;
  original_name: string;
  storage_key: string;
  public_url: string | null;
  mime_type: string;
  ext: string | null;
  size_bytes: number;
  sha256: string | null;
  width: number | null;
  height: number | null;
  duration_seconds: number | null;
  status: string;
  created_by: number | null;
  created_at: string;
};

export type Milestone = {
  id: number;
  title: string;
  title_en: string | null;
  description: string | null;
  description_en: string | null;
  event_date: string;
  location: string | null;
  location_en: string | null;
  category: string | null;
  is_highlight: boolean;
  sort_order: number;
  status: string;
  created_at: string;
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

const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ?? "http://127.0.0.1:8000";

async function request<T>(path: string): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    cache: "no-store",
    next: { revalidate: 0 },
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${path} (${response.status})`);
  }

  return response.json() as Promise<T>;
}

function withQuery(path: string, params: Record<string, string | number | boolean | undefined>) {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined) {
      return;
    }

    query.set(key, String(value));
  });

  const suffix = query.toString();
  return suffix ? `${path}?${suffix}` : path;
}

export async function getHomePage(): Promise<PageData | null> {
  try {
    return await request<PageData>("/api/portal/pages/home");
  } catch {
    return null;
  }
}

export async function getPage(pageKey: string): Promise<PageData | null> {
  try {
    return await request<PageData>(`/api/portal/pages/${pageKey}`);
  } catch {
    return null;
  }
}

export async function getFeaturedArticles(): Promise<ArticleData[]> {
  try {
    return await request<ArticleData[]>(
      withQuery("/api/portal/articles", { featured_only: true, limit: 6 }),
    );
  } catch {
    return [];
  }
}

export async function getArticles(options?: {
  categorySlug?: string;
  featuredOnly?: boolean;
  limit?: number;
}): Promise<ArticleData[]> {
  try {
    return await request<ArticleData[]>(
      withQuery("/api/portal/articles", {
        category_slug: options?.categorySlug,
        featured_only: options?.featuredOnly,
        limit: options?.limit,
      }),
    );
  } catch {
    return [];
  }
}

export async function getArticle(slug: string): Promise<ArticleData | null> {
  try {
    return await request<ArticleData>(`/api/portal/articles/${slug}`);
  } catch {
    return null;
  }
}

export async function getFeaturedMedia(): Promise<MediaAsset[]> {
  try {
    return await request<MediaAsset[]>("/api/portal/media");
  } catch {
    return [];
  }
}

export async function getNavigation(): Promise<NavigationItem[]> {
  try {
    return await request<NavigationItem[]>("/api/portal/navigation");
  } catch {
    return [];
  }
}

export async function getSiteSettingsGroup(settingGroup: string): Promise<SiteSettingGroup | null> {
  try {
    return await request<SiteSettingGroup>(`/api/portal/site-settings/${settingGroup}`);
  } catch {
    return null;
  }
}

export async function getMilestones(options?: {
  highlightOnly?: boolean;
  limit?: number;
}): Promise<Milestone[]> {
  try {
    return await request<Milestone[]>(
      withQuery("/api/portal/milestones", {
        highlight_only: options?.highlightOnly,
        limit: options?.limit,
      }),
    );
  } catch {
    return [];
  }
}

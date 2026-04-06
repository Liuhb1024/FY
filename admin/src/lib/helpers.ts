import type {
  MilestoneDraft,
  MilestoneItem,
  NavigationDraft,
  NavigationItem,
  PageDraft,
  PageItem,
  PageSection,
  SectionDraft,
  SiteSettingDraft,
  SiteSettingItem,
} from "./types";

export function formatDate(value: string | null) {
  if (!value) {
    return "未发布";
  }

  return new Date(value).toLocaleString("zh-CN", { hour12: false });
}

export function createPageDraft(page: PageItem): PageDraft {
  return {
    title: page.title,
    title_en: page.title_en ?? "",
    subtitle: page.subtitle ?? "",
    subtitle_en: page.subtitle_en ?? "",
    summary: page.summary ?? "",
    summary_en: page.summary_en ?? "",
    seo_title: page.seo_title ?? "",
    seo_title_en: page.seo_title_en ?? "",
    seo_description: page.seo_description ?? "",
    seo_description_en: page.seo_description_en ?? "",
    seo_keywords: page.seo_keywords ?? "",
    seo_keywords_en: page.seo_keywords_en ?? "",
    status: page.status,
  };
}

export function createNavigationDraft(item: NavigationItem): NavigationDraft {
  return {
    title: item.title,
    title_en: item.title_en ?? "",
    nav_type: item.nav_type,
    path: item.path ?? "",
    external_url: item.external_url ?? "",
    anchor_target: item.anchor_target ?? "",
    icon_name: item.icon_name ?? "",
    sort_order: item.sort_order,
    is_visible: item.is_visible,
    open_in_new_tab: item.open_in_new_tab,
  };
}

export function createSettingDraft(item: SiteSettingItem): SiteSettingDraft {
  return {
    value_json:
      typeof item.value_json === "string"
        ? item.value_json
        : JSON.stringify(item.value_json ?? ""),
    description: item.description ?? "",
  };
}

export function createMilestoneDraft(item: MilestoneItem): MilestoneDraft {
  return {
    title: item.title,
    title_en: item.title_en ?? "",
    description: item.description ?? "",
    description_en: item.description_en ?? "",
    event_date: item.event_date,
    location: item.location ?? "",
    location_en: item.location_en ?? "",
    category: item.category ?? "",
    is_highlight: item.is_highlight,
    sort_order: item.sort_order,
    status: item.status,
  };
}

export function createSectionDraft(section: PageSection): SectionDraft {
  return {
    section_name: section.section_name,
    sort_order: section.sort_order,
    is_enabled: section.is_enabled,
    props_json_text: section.props_json ? JSON.stringify(section.props_json, null, 2) : "",
  };
}

export function parseJsonObject(value: string): Record<string, unknown> {
  if (!value.trim()) {
    return {};
  }

  try {
    const parsed = JSON.parse(value) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    return parsed as Record<string, unknown>;
  } catch {
    return {};
  }
}

export function stringifyJsonObject(value: Record<string, unknown>) {
  return JSON.stringify(value, null, 2);
}

import { leadStatusOptions } from "./constants";
import {
  createNavigationDraft,
  createPageDraft,
  createSectionDraft,
  createSettingDraft,
} from "./helpers";
import type {
  ArticleItem,
  DashboardState,
  MilestoneItem,
  LeadDraft,
  LeadItem,
  NavigationDraft,
  NavigationItem,
  PageDraft,
  PageItem,
  SectionDraft,
  SiteSettingDraft,
  SiteSettingGroup,
} from "./types";

export function createEmptyDashboardState(): DashboardState {
  return {
    pages: [],
    leads: [],
    media: [],
    articles: [],
    categories: [],
    tags: [],
    navigationItems: [],
    contactSettings: [],
    socialSettings: [],
    visitOverview: {
      total_visits: 0,
      unique_sessions: 0,
      top_pages: [],
      recent_events: [],
    },
    visitAnalytics: {
      daily: [],
      devices: [],
    },
    milestones: [],
  };
}

export type DashboardPriorityItem = {
  key: string;
  title: string;
  description: string;
  tone: "critical" | "warning" | "info" | "success";
  workspace: string;
};

export type DashboardQuickAction = {
  key: string;
  title: string;
  description: string;
  workspace: string;
};

export type DashboardOverviewMetrics = {
  pendingLeads: number;
  draftArticles: number;
  draftMilestones: number;
  translationBacklog: number;
  readyMedia: number;
  topVisitedPath: string | null;
};

function pageNeedsTranslation(page: PageItem) {
  return page.translation_status_en !== "reviewed" || !page.title_en || !page.summary_en;
}

function articleNeedsTranslation(article: ArticleItem) {
  return article.translation_status_en !== "reviewed" || !article.title_en || !article.summary_en;
}

function milestoneNeedsTranslation(item: MilestoneItem) {
  return item.translation_status_en !== "reviewed" || !item.title_en;
}

export function createDashboardOverviewMetrics(dashboard: DashboardState): DashboardOverviewMetrics {
  return {
    pendingLeads: dashboard.leads.filter((item) => item.status === "pending").length,
    draftArticles: dashboard.articles.filter((item) => item.status === "draft").length,
    draftMilestones: dashboard.milestones.filter((item) => item.status === "draft").length,
    translationBacklog:
      dashboard.pages.filter(pageNeedsTranslation).length +
      dashboard.articles.filter(articleNeedsTranslation).length +
      dashboard.milestones.filter(milestoneNeedsTranslation).length,
    readyMedia: dashboard.media.filter((item) => item.status === "ready").length,
    topVisitedPath: dashboard.visitOverview.top_pages[0]?.page_path ?? null,
  };
}

export function createDashboardPriorityItems(
  dashboard: DashboardState,
  metrics: DashboardOverviewMetrics,
): DashboardPriorityItem[] {
  const items: DashboardPriorityItem[] = [];

  if (metrics.pendingLeads > 0) {
    items.push({
      key: "pending-leads",
      title: "待跟进线索",
      description: `${metrics.pendingLeads} 条合作线索还未完成首次处理，建议先查看跟进状态。`,
      tone: "critical",
      workspace: "leads",
    });
  }

  if (metrics.draftArticles > 0) {
    items.push({
      key: "draft-articles",
      title: "草稿文章待发布",
      description: `${metrics.draftArticles} 篇文章仍处于草稿状态，可能影响动态中心和首页精选。`,
      tone: "warning",
      workspace: "articles",
    });
  }

  if (metrics.translationBacklog > 0) {
    items.push({
      key: "translation-backlog",
      title: "英文内容待补齐",
      description: `当前仍有 ${metrics.translationBacklog} 项页面或内容未完成英文覆盖或人工复核。`,
      tone: "info",
      workspace: "portal:home",
    });
  }

  if (dashboard.media.some((item) => item.status !== "ready")) {
    items.push({
      key: "media-review",
      title: "素材状态待确认",
      description: "有素材尚未进入 ready 状态，建议检查上传链路和公开地址。",
      tone: "warning",
      workspace: "assets:images",
    });
  }

  if (items.length === 0) {
    items.push({
      key: "all-clear",
      title: "当前没有高优先事项",
      description: "核心工作区状态稳定，可以继续做页面打磨和内容优化。",
      tone: "success",
      workspace: "portal:home",
    });
  }

  return items.slice(0, 6);
}

export function createDashboardQuickActions(): DashboardQuickAction[] {
  return [
    { key: "home", title: "首页编辑", description: "调整首屏叙事与转化模块。", workspace: "portal:home" },
    { key: "news", title: "动态中心", description: "创建、整理和发布文章内容。", workspace: "articles" },
    { key: "images", title: "图片素材", description: "上传主视觉和现场图。", workspace: "assets:images" },
    { key: "leads", title: "合作线索", description: "集中查看待处理合作需求。", workspace: "leads" },
    { key: "navigation", title: "导航与页脚", description: "维护全站公共浏览路径。", workspace: "navigation" },
    { key: "settings", title: "联系与社媒", description: "统一维护联系方式与二维码。", workspace: "settings" },
  ];
}

export function createLeadDrafts(leads: LeadItem[]): Record<number, LeadDraft> {
  return Object.fromEntries(
    leads.map((lead) => [
      lead.id,
      {
        status: lead.status,
        admin_remark: lead.admin_remark ?? "",
      },
    ]),
  );
}

export function createPageDrafts(pages: PageItem[]): Record<string, PageDraft> {
  return Object.fromEntries(pages.map((page) => [page.page_key, createPageDraft(page)]));
}

export function createSectionDrafts(pages: PageItem[]): Record<number, SectionDraft> {
  return Object.fromEntries(
    pages.flatMap((page) => page.sections.map((section) => [section.id, createSectionDraft(section)])),
  );
}

export function createNavigationDrafts(
  navigationItems: NavigationItem[],
): Record<number, NavigationDraft> {
  return Object.fromEntries(navigationItems.map((item) => [item.id, createNavigationDraft(item)]));
}

export function createSettingsDrafts(
  contactSettingsGroup: SiteSettingGroup,
  socialSettingsGroup: SiteSettingGroup,
): Record<string, Record<string, SiteSettingDraft>> {
  return {
    contact: Object.fromEntries(
      contactSettingsGroup.items.map((item) => [item.setting_key, createSettingDraft(item)]),
    ),
    social: Object.fromEntries(
      socialSettingsGroup.items.map((item) => [item.setting_key, createSettingDraft(item)]),
    ),
  };
}

export function filterLeads(leads: LeadItem[], leadSearch: string, leadStatusFilter: string) {
  return leads.filter((lead) => {
    const matchStatus = leadStatusFilter === "all" || lead.status === leadStatusFilter;
    const keyword = leadSearch.trim().toLowerCase();
    const matchKeyword =
      keyword.length === 0 ||
      [lead.name, lead.organization, lead.phone, lead.email, lead.message]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(keyword));
    return matchStatus && matchKeyword;
  });
}

export function filterArticles(
  articles: ArticleItem[],
  articleSearch: string,
  articleStatusFilter: string,
) {
  return articles.filter((article) => {
    const matchStatus = articleStatusFilter === "all" || article.status === articleStatusFilter;
    const keyword = articleSearch.trim().toLowerCase();
    const matchKeyword =
      keyword.length === 0 ||
      [article.title, article.slug, article.summary, article.author_name, article.category?.name]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(keyword));
    return matchStatus && matchKeyword;
  });
}

export function filterMedia(
  media: DashboardState["media"],
  mediaSearch: string,
  mediaTypeFilter: string,
) {
  return media.filter((item) => {
    const matchType = mediaTypeFilter === "all" || item.media_type === mediaTypeFilter;
    const keyword = mediaSearch.trim().toLowerCase();
    const matchKeyword =
      keyword.length === 0 ||
      [item.original_name, item.storage_key, item.mime_type, item.public_url]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(keyword));
    return matchType && matchKeyword;
  });
}

export function summarizeLeadStatuses(leads: LeadItem[]) {
  return leadStatusOptions.map((option) => ({
    ...option,
    count: leads.filter((lead) => lead.status === option.value).length,
  }));
}

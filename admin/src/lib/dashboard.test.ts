import {
  createDashboardOverviewMetrics,
  createDashboardPriorityItems,
  createDashboardQuickActions,
  createEmptyDashboardState,
} from "./dashboard";
import type { DashboardState } from "./types";

function createDashboardFixture(): DashboardState {
  return {
    ...createEmptyDashboardState(),
    pages: [
      {
        id: 1,
        page_key: "home",
        title: "首页",
        title_en: null,
        subtitle: null,
        subtitle_en: null,
        summary: "首页摘要",
        summary_en: null,
        seo_title: null,
        seo_title_en: null,
        seo_description: null,
        seo_description_en: null,
        seo_keywords: null,
        seo_keywords_en: null,
        translation_status_en: "not_translated",
        translation_source_en: null,
        translation_model_en: null,
        translation_updated_at: null,
        status: "published",
        path: "/",
        sections: [],
      },
    ],
    leads: [
      {
        id: 1,
        lead_type: "business",
        name: "张三",
        phone: "13800000000",
        email: null,
        organization: "测试机构",
        event_date: null,
        event_location: null,
        budget_range: null,
        status: "pending",
        message: "想咨询合作",
        admin_remark: null,
        created_at: "2026-03-28T10:00:00Z",
      },
      {
        id: 2,
        lead_type: "media",
        name: "李四",
        phone: null,
        email: "media@example.com",
        organization: null,
        event_date: null,
        event_location: null,
        budget_range: null,
        status: "contacted",
        message: null,
        admin_remark: null,
        created_at: "2026-03-28T11:00:00Z",
      },
    ],
    media: [
      {
        id: 1,
        media_type: "image",
        original_name: "hero.jpg",
        storage_key: "media/image/hero.jpg",
        public_url: "https://example.com/hero.jpg",
        mime_type: "image/jpeg",
        ext: "jpg",
        size_bytes: 1234,
        status: "ready",
        storage_provider: "cos",
        created_at: "2026-03-28T10:00:00Z",
      },
      {
        id: 2,
        media_type: "video",
        original_name: "show.mp4",
        storage_key: "media/video/show.mp4",
        public_url: null,
        mime_type: "video/mp4",
        ext: "mp4",
        size_bytes: 5678,
        status: "processing",
        storage_provider: "cos",
        created_at: "2026-03-28T10:10:00Z",
      },
    ],
    articles: [
      {
        id: 1,
        title: "新动态",
        title_en: null,
        slug: "news-1",
        summary: "摘要",
        summary_en: null,
        content: "<p>正文</p>",
        content_en: null,
        source_type: "original",
        source_url: null,
        author_name: "管理员",
        seo_title: null,
        seo_title_en: null,
        seo_description: null,
        seo_description_en: null,
        seo_keywords: null,
        seo_keywords_en: null,
        translation_status_en: "not_translated",
        translation_source_en: null,
        translation_model_en: null,
        translation_updated_at: null,
        status: "draft",
        is_featured: false,
        published_at: null,
        category: null,
        tags: [],
      },
    ],
    milestones: [
      {
        id: 1,
        title: "重要节点",
        title_en: null,
        description: null,
        description_en: null,
        event_date: "2026-03-28",
        location: null,
        location_en: null,
        translation_status_en: "not_translated",
        translation_source_en: null,
        translation_model_en: null,
        translation_updated_at: null,
        category: null,
        is_highlight: false,
        sort_order: 0,
        status: "draft",
        created_at: "2026-03-28T10:20:00Z",
      },
    ],
    visitOverview: {
      total_visits: 128,
      unique_sessions: 64,
      top_pages: [
        {
          page_path: "/",
          visits: 72,
        },
      ],
      recent_events: [],
    },
  };
}

describe("dashboard command center helpers", () => {
  test("derives overview metrics from existing dashboard state", () => {
    const metrics = createDashboardOverviewMetrics(createDashboardFixture());

    expect(metrics.pendingLeads).toBe(1);
    expect(metrics.draftArticles).toBe(1);
    expect(metrics.draftMilestones).toBe(1);
    expect(metrics.readyMedia).toBe(1);
    expect(metrics.translationBacklog).toBe(3);
    expect(metrics.topVisitedPath).toBe("/");
  });

  test("creates actionable priority items for pending work", () => {
    const dashboard = createDashboardFixture();
    const metrics = createDashboardOverviewMetrics(dashboard);

    expect(createDashboardPriorityItems(dashboard, metrics)).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          key: "pending-leads",
          workspace: "leads",
          tone: "critical",
        }),
        expect.objectContaining({
          key: "draft-articles",
          workspace: "articles",
          tone: "warning",
        }),
        expect.objectContaining({
          key: "translation-backlog",
          workspace: "portal:home",
          tone: "info",
        }),
      ]),
    );
  });

  test("returns stable quick actions for common workspaces", () => {
    expect(createDashboardQuickActions()).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ key: "home", workspace: "portal:home" }),
        expect.objectContaining({ key: "leads", workspace: "leads" }),
        expect.objectContaining({ key: "settings", workspace: "settings" }),
      ]),
    );
  });
});

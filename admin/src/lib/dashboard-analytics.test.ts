import {
  createArticleCategoryChart,
  createArticleStatusChart,
  createLeadDailyTrendChart,
  createLeadStatusChart,
  createMediaStatusChart,
  createMediaTypeChart,
  createTopPagesChart,
  createVisitTrendChart,
} from "./dashboard-analytics";
import { createEmptyDashboardState } from "./dashboard";
import type { DashboardState } from "./types";

function createAnalyticsFixture(): DashboardState {
  return {
    ...createEmptyDashboardState(),
    leads: [
      {
        id: 1,
        lead_type: "commercial",
        name: "张三",
        phone: null,
        email: null,
        organization: "甲方 A",
        event_date: null,
        event_location: null,
        budget_range: null,
        status: "pending",
        message: null,
        admin_remark: null,
        created_at: "2026-03-28T08:00:00Z",
      },
      {
        id: 2,
        lead_type: "brand",
        name: "李四",
        phone: null,
        email: null,
        organization: "甲方 B",
        event_date: null,
        event_location: null,
        budget_range: null,
        status: "contacted",
        message: null,
        admin_remark: null,
        created_at: "2026-03-28T09:00:00Z",
      },
      {
        id: 3,
        lead_type: "commercial",
        name: "王五",
        phone: null,
        email: null,
        organization: "甲方 C",
        event_date: null,
        event_location: null,
        budget_range: null,
        status: "pending",
        message: null,
        admin_remark: null,
        created_at: "2026-03-29T10:00:00Z",
      },
    ],
    articles: [
      {
        id: 1,
        title: "文章一",
        title_en: null,
        slug: "article-1",
        summary: null,
        summary_en: null,
        content: "content",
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
        category: { id: 1, name: "新闻动态", name_en: "News", slug: "news" },
        tags: [],
      },
      {
        id: 2,
        title: "文章二",
        title_en: null,
        slug: "article-2",
        summary: null,
        summary_en: null,
        content: "content",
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
        translation_status_en: "reviewed",
        translation_source_en: null,
        translation_model_en: null,
        translation_updated_at: null,
        status: "published",
        is_featured: true,
        published_at: "2026-03-28T10:00:00Z",
        category: { id: 2, name: "文化解读", name_en: "Culture", slug: "culture" },
        tags: [],
      },
    ],
    media: [
      {
        id: 1,
        media_type: "image",
        original_name: "hero.jpg",
        storage_key: "media/hero.jpg",
        public_url: null,
        mime_type: "image/jpeg",
        ext: "jpg",
        size_bytes: 100,
        status: "ready",
        storage_provider: "cos",
        created_at: "2026-03-28T08:00:00Z",
      },
      {
        id: 2,
        media_type: "video",
        original_name: "clip.mp4",
        storage_key: "media/clip.mp4",
        public_url: null,
        mime_type: "video/mp4",
        ext: "mp4",
        size_bytes: 200,
        status: "processing",
        storage_provider: "cos",
        created_at: "2026-03-29T08:00:00Z",
      },
    ],
    visitOverview: {
      total_visits: 80,
      unique_sessions: 50,
      top_pages: [
        { page_path: "/", visits: 42 },
        { page_path: "/culture", visits: 18 },
      ],
      recent_events: [],
    },
    visitAnalytics: {
      daily: [
        { date: "2026-03-27", visits: 10, unique_sessions: 6 },
        { date: "2026-03-28", visits: 24, unique_sessions: 14 },
        { date: "2026-03-29", visits: 46, unique_sessions: 30 },
      ],
      devices: [
        { label: "desktop", value: 28 },
        { label: "mobile", value: 20 },
      ],
    },
  };
}

describe("dashboard analytics helpers", () => {
  test("creates lead status chart data", () => {
    const chart = createLeadStatusChart(createAnalyticsFixture());

    expect(chart.labels).toEqual(["待处理", "已联系", "跟进中", "已完成", "已关闭"]);
    expect(chart.values).toEqual([2, 1, 0, 0, 0]);
  });

  test("groups lead creation dates into a daily trend", () => {
    const chart = createLeadDailyTrendChart(createAnalyticsFixture());

    expect(chart.labels).toEqual(["03-28", "03-29"]);
    expect(chart.values).toEqual([2, 1]);
  });

  test("creates article status and category distributions", () => {
    const dashboard = createAnalyticsFixture();

    expect(createArticleStatusChart(dashboard)).toEqual({
      labels: ["草稿", "已发布", "已归档"],
      values: [1, 1, 0],
    });

    expect(createArticleCategoryChart(dashboard)).toEqual({
      labels: ["新闻动态", "文化解读"],
      values: [1, 1],
    });
  });

  test("creates media type and status distributions", () => {
    const dashboard = createAnalyticsFixture();

    expect(createMediaTypeChart(dashboard)).toEqual({
      labels: ["图片", "视频", "音频", "文件"],
      values: [1, 1, 0, 0],
    });

    expect(createMediaStatusChart(dashboard)).toEqual({
      labels: ["已上传", "处理中", "可用", "失败"],
      values: [0, 1, 1, 0],
    });
  });

  test("maps visit trend and top pages into chart-friendly data", () => {
    const dashboard = createAnalyticsFixture();

    expect(createVisitTrendChart(dashboard)).toEqual({
      labels: ["03-27", "03-28", "03-29"],
      visits: [10, 24, 46],
      sessions: [6, 14, 30],
    });

    expect(createTopPagesChart(dashboard)).toEqual({
      labels: ["/", "/culture"],
      values: [42, 18],
    });
  });
});

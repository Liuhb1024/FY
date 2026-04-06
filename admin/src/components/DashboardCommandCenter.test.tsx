import { fireEvent, render, screen } from "@testing-library/react";

import { DashboardCommandCenter } from "./DashboardCommandCenter";
import type {
  DashboardOverviewMetrics,
  DashboardPriorityItem,
  DashboardQuickAction,
} from "../lib/dashboard";
import { createEmptyDashboardState } from "../lib/dashboard";
import type { DashboardState } from "../lib/types";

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
      top_pages: [{ page_path: "/", visits: 72 }],
      recent_events: [],
    },
  };
}

describe("DashboardCommandCenter", () => {
  const metrics: DashboardOverviewMetrics = {
    pendingLeads: 2,
    draftArticles: 1,
    draftMilestones: 1,
    translationBacklog: 3,
    readyMedia: 1,
    topVisitedPath: "/",
  };

  const priorities: DashboardPriorityItem[] = [
    {
      key: "pending-leads",
      title: "待跟进线索",
      description: "2 条合作线索还未完成首次处理。",
      tone: "critical",
      workspace: "leads",
    },
  ];

  const quickActions: DashboardQuickAction[] = [
    {
      key: "home",
      title: "首页编辑",
      description: "调整首屏叙事与转化模块。",
      workspace: "portal:home",
    },
  ];

  test("renders command center sections and key metrics", () => {
    const dashboard = createDashboardFixture();

    render(
      <DashboardCommandCenter
        articles={dashboard.articles}
        leadStatusSummary={[{ label: "待处理", value: "pending", count: 2 }]}
        media={dashboard.media}
        metrics={metrics}
        milestones={dashboard.milestones}
        onSelectWorkspace={() => {}}
        pages={dashboard.pages}
        priorities={priorities}
        quickActions={quickActions}
        stats={{ pages: 1, leads: 2, media: 1, articles: 1, visits: 128 }}
        visitOverview={dashboard.visitOverview}
      />,
    );

    expect(screen.getAllByText("待跟进线索")).toHaveLength(2);
    expect(screen.getByText("今日重点")).toBeInTheDocument();
    expect(screen.getByText("快捷操作")).toBeInTheDocument();
    expect(screen.getByText("内容运营")).toBeInTheDocument();
    expect(screen.getByText("合作线索")).toBeInTheDocument();
    expect(screen.getByText("最近更新")).toBeInTheDocument();
    expect(screen.getByText("站点观察")).toBeInTheDocument();
  });

  test("routes click actions through the workspace callback", () => {
    const dashboard = createDashboardFixture();
    const onSelectWorkspace = vi.fn();

    render(
      <DashboardCommandCenter
        articles={dashboard.articles}
        leadStatusSummary={[{ label: "待处理", value: "pending", count: 2 }]}
        media={dashboard.media}
        metrics={metrics}
        milestones={dashboard.milestones}
        onSelectWorkspace={onSelectWorkspace}
        pages={dashboard.pages}
        priorities={priorities}
        quickActions={quickActions}
        stats={{ pages: 1, leads: 2, media: 1, articles: 1, visits: 128 }}
        visitOverview={dashboard.visitOverview}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /查看待跟进线索/i }));
    fireEvent.click(screen.getByRole("button", { name: /打开首页编辑/i }));

    expect(onSelectWorkspace).toHaveBeenNthCalledWith(1, "leads");
    expect(onSelectWorkspace).toHaveBeenNthCalledWith(2, "portal:home");
  });

  test("provides recent activity shortcuts for deeper follow-up", () => {
    const dashboard = createDashboardFixture();
    const onSelectWorkspace = vi.fn();

    render(
      <DashboardCommandCenter
        articles={dashboard.articles}
        leadStatusSummary={[{ label: "待处理", value: "pending", count: 2 }]}
        media={dashboard.media}
        metrics={metrics}
        milestones={dashboard.milestones}
        onSelectWorkspace={onSelectWorkspace}
        pages={dashboard.pages}
        priorities={priorities}
        quickActions={quickActions}
        stats={{ pages: 1, leads: 2, media: 1, articles: 1, visits: 128 }}
        visitOverview={dashboard.visitOverview}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /查看全部文章/i }));
    fireEvent.click(screen.getByRole("button", { name: /查看全部素材/i }));
    fireEvent.click(screen.getByRole("button", { name: /查看全部里程碑/i }));

    expect(onSelectWorkspace).toHaveBeenNthCalledWith(1, "articles");
    expect(onSelectWorkspace).toHaveBeenNthCalledWith(2, "assets:images");
    expect(onSelectWorkspace).toHaveBeenNthCalledWith(3, "milestones");
  });
});

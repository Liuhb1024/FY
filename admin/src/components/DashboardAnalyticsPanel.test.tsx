import { fireEvent, render, screen } from "@testing-library/react";

import { DashboardAnalyticsPanel } from "./DashboardAnalyticsPanel";
import { createEmptyDashboardState } from "../lib/dashboard";
import type { DashboardState } from "../lib/types";

vi.mock("echarts-for-react/lib/core", () => ({
  default: ({ option, className }: { option: { title?: { text?: string } }; className?: string }) => (
    <div
      className={className}
      data-testid="echarts-panel"
      data-title={option?.title?.text ?? ""}
    />
  ),
}));

function createDashboardFixture(): DashboardState {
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
    ],
    articles: [
      {
        id: 1,
        title: "动态一",
        title_en: null,
        slug: "news-1",
        summary: "摘要",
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

describe("DashboardAnalyticsPanel", () => {
  test("renders analytics sections and chart slots", () => {
    render(<DashboardAnalyticsPanel dashboard={createDashboardFixture()} onSelectWorkspace={() => {}} />);

    expect(screen.getByText("数据分析区")).toBeInTheDocument();
    expect(screen.getByText("近 30 天访问趋势")).toBeInTheDocument();
    expect(screen.getByText("高频页面分布")).toBeInTheDocument();
    expect(screen.getByText("访问设备结构")).toBeInTheDocument();
    expect(screen.getByText("线索状态分布")).toBeInTheDocument();
    expect(screen.getByText("文章状态分布")).toBeInTheDocument();
    expect(screen.getByText("素材类型分布")).toBeInTheDocument();
    expect(screen.getAllByTestId("echarts-panel")).toHaveLength(6);
  });

  test("routes chart shortcuts through the workspace callback", () => {
    const onSelectWorkspace = vi.fn();

    render(<DashboardAnalyticsPanel dashboard={createDashboardFixture()} onSelectWorkspace={onSelectWorkspace} />);

    fireEvent.click(screen.getByRole("button", { name: "查看线索列表" }));
    fireEvent.click(screen.getByRole("button", { name: "打开文章管理" }));
    fireEvent.click(screen.getByRole("button", { name: "前往素材中心" }));

    expect(onSelectWorkspace).toHaveBeenNthCalledWith(1, "leads");
    expect(onSelectWorkspace).toHaveBeenNthCalledWith(2, "articles");
    expect(onSelectWorkspace).toHaveBeenNthCalledWith(3, "assets:images");
  });
});

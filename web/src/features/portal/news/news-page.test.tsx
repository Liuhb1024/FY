import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { ArticleData, PageData } from "../../../lib/api";
import { getArticles, getPage } from "../../../lib/api";
import { NewsPortalPage } from "../news-page";

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock("../../../lib/api", () => ({
  getArticles: vi.fn(),
  getPage: vi.fn(),
}));

const newsPageFixture: PageData = {
  id: 4,
  page_key: "news",
  name: "News",
  page_type: "portal",
  path: "/news",
  slug: null,
  title: "动态中心",
  title_en: "Newsroom",
  subtitle: "内容中心",
  subtitle_en: "Editorial newsroom",
  summary: "编辑化的动态中心。",
  summary_en: "An editorial newsroom experience.",
  seo_title: null,
  seo_title_en: null,
  seo_description: null,
  seo_description_en: null,
  seo_keywords: null,
  seo_keywords_en: null,
  status: "published",
  published_at: null,
  sections: [
    {
      id: 41,
      section_key: "news-hero",
      section_name: "News hero",
      section_type: "hero",
      sort_order: 1,
      is_enabled: true,
      props_json: {
        kicker: "动态中心",
        kicker_en: "Newsroom",
        summary: "顶部应该先出现编辑精选，而不是普通列表。",
        summary_en: "The page should open with editorial curation, not a generic list.",
      },
    },
    {
      id: 42,
      section_key: "news-signals",
      section_name: "News signals",
      section_type: "signal",
      sort_order: 2,
      is_enabled: true,
      props_json: {
        signals: ["官方发布", "演出回顾", "文化解读"],
      },
    },
    {
      id: 43,
      section_key: "news-curation",
      section_name: "News curation",
      section_type: "content",
      sort_order: 3,
      is_enabled: true,
      props_json: {
        listingHeadline: "主列表也要像编辑内容流。",
        listingHeadline_en: "The main browse area should still feel editorial.",
      },
    },
    {
      id: 44,
      section_key: "news-cta",
      section_name: "News CTA",
      section_type: "cta",
      sort_order: 4,
      is_enabled: true,
      props_json: {
        headline: "从内容继续走向合作",
        headline_en: "Move from content into collaboration",
      },
    },
  ],
};

const articleFixtureList: ArticleData[] = [
  {
    id: 701,
    title: "主推内容",
    title_en: "Lead story",
    slug: "story-a",
    summary: "主推摘要",
    summary_en: "Lead summary",
    content: "<p>content</p>",
    content_en: "<p>content</p>",
    content_format: "html",
    source_type: "official",
    source_url: null,
    author_name: "风云英歌队",
    seo_title: null,
    seo_title_en: null,
    seo_description: null,
    seo_description_en: null,
    seo_keywords: null,
    seo_keywords_en: null,
    status: "published",
    is_featured: true,
    published_at: "2026-04-01T00:00:00Z",
    view_count: 0,
    category: {
      id: 1,
      name: "官方发布",
      name_en: "Official",
      slug: "news",
    },
    tags: [],
  },
  {
    id: 702,
    title: "次级内容一",
    title_en: "Secondary one",
    slug: "story-b",
    summary: "次级摘要一",
    summary_en: "Secondary summary one",
    content: "<p>content</p>",
    content_en: "<p>content</p>",
    content_format: "html",
    source_type: "official",
    source_url: null,
    author_name: "风云英歌队",
    seo_title: null,
    seo_title_en: null,
    seo_description: null,
    seo_description_en: null,
    seo_keywords: null,
    seo_keywords_en: null,
    status: "published",
    is_featured: true,
    published_at: "2026-04-02T00:00:00Z",
    view_count: 0,
    category: {
      id: 2,
      name: "演出回顾",
      name_en: "Performance",
      slug: "performance",
    },
    tags: [],
  },
  {
    id: 703,
    title: "次级内容二",
    title_en: "Secondary two",
    slug: "story-c",
    summary: "次级摘要二",
    summary_en: "Secondary summary two",
    content: "<p>content</p>",
    content_en: "<p>content</p>",
    content_format: "html",
    source_type: "official",
    source_url: null,
    author_name: "风云英歌队",
    seo_title: null,
    seo_title_en: null,
    seo_description: null,
    seo_description_en: null,
    seo_keywords: null,
    seo_keywords_en: null,
    status: "published",
    is_featured: false,
    published_at: "2026-04-03T00:00:00Z",
    view_count: 0,
    category: {
      id: 3,
      name: "文化",
      name_en: "Culture",
      slug: "culture",
    },
    tags: [],
  },
  {
    id: 704,
    title: "主列表左侧内容",
    title_en: "Browse lead",
    slug: "story-d",
    summary: "主列表摘要",
    summary_en: "Browse lead summary",
    content: "<p>content</p>",
    content_en: "<p>content</p>",
    content_format: "html",
    source_type: "official",
    source_url: null,
    author_name: "风云英歌队",
    seo_title: null,
    seo_title_en: null,
    seo_description: null,
    seo_description_en: null,
    seo_keywords: null,
    seo_keywords_en: null,
    status: "published",
    is_featured: false,
    published_at: "2026-04-04T00:00:00Z",
    view_count: 0,
    category: {
      id: 1,
      name: "官方发布",
      name_en: "Official",
      slug: "news",
    },
    tags: [],
  },
];

beforeEach(() => {
  vi.mocked(getPage).mockResolvedValue(newsPageFixture);
  vi.mocked(getArticles).mockResolvedValue(articleFixtureList);
});

describe("NewsPortalPage", () => {
  it("renders the newsroom with one main feature and two secondary features", async () => {
    const html = renderToStaticMarkup(await NewsPortalPage({ locale: "zh_CN" }));

    expect(html).toContain("news-editorial-page");
    expect(html).toContain("news-feature-grid");
    expect(html).toContain("news-feature-grid__lead");
    expect(html).toContain("news-feature-grid__secondary");
  });

  it("renders the main browse area as left featured block plus right compact list", async () => {
    const html = renderToStaticMarkup(await NewsPortalPage({ locale: "zh_CN" }));

    expect(html).toContain("news-browse-layout");
    expect(html).toContain("news-browse-layout__feature");
    expect(html).toContain("news-browse-layout__list");
  });
});

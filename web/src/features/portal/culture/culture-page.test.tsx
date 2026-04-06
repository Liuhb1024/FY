import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { ArticleData, MediaAsset, PageData } from "../../../lib/api";
import { getArticles, getFeaturedMedia, getPage } from "../../../lib/api";
import { CulturePortalPage } from "../culture-page";

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock("../../../lib/api", () => ({
  getArticles: vi.fn(),
  getFeaturedMedia: vi.fn(),
  getPage: vi.fn(),
}));

const culturePageFixture: PageData = {
  id: 3,
  page_key: "culture",
  name: "Culture",
  page_type: "portal",
  path: "/culture",
  slug: null,
  title: "英歌文化",
  title_en: "Yingge Culture",
  subtitle: "文化理解页",
  subtitle_en: "Culture interpretation page",
  summary: "先感受，再理解，再回到风云的文化页。",
  summary_en: "A culture page that moves from feeling to understanding and back to Fengyun.",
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
      id: 31,
      section_key: "culture-hero",
      section_name: "Culture hero",
      section_type: "hero",
      sort_order: 1,
      is_enabled: true,
      props_json: {
        kicker: "文化与节奏",
        kicker_en: "Culture and rhythm",
        headline: "英歌文化",
        headline_en: "Yingge Culture",
        subheadline: "先感受到力量，再进入理解。",
        subheadline_en: "Feel the force first, then move into understanding.",
        summary: "视觉先行的开场应当先建立气质。",
        summary_en: "A visual-first opening should establish atmosphere before explanation.",
      },
    },
    {
      id: 32,
      section_key: "culture-pillars",
      section_name: "Force",
      section_type: "story",
      sort_order: 2,
      is_enabled: true,
      props_json: {
        kicker: "英歌的力量来自哪里",
        kicker_en: "Where Yingge's force comes from",
        headline: "英歌的力量来自哪里",
        headline_en: "Where Yingge's force comes from",
        blocks: [
          {
            title: "鼓点",
            title_en: "Drums",
            body: "节奏先建立身体感。",
            body_en: "Rhythm establishes the bodily experience first.",
          },
        ],
      },
    },
    {
      id: 33,
      section_key: "culture-identity",
      section_name: "Definition",
      section_type: "story",
      sort_order: 3,
      is_enabled: true,
      props_json: {
        kicker: "什么是英歌",
        kicker_en: "What Yingge is",
        headline: "什么是英歌",
        headline_en: "What Yingge is",
        body: "给第一次接触的人一个清晰入口。",
        body_en: "Give first-time visitors a clear entry point.",
        highlights: ["地方文化现场", "群体动作", "仪式感"],
      },
    },
    {
      id: 34,
      section_key: "culture-perspective",
      section_name: "Meaning",
      section_type: "story",
      sort_order: 4,
      is_enabled: true,
      props_json: {
        kicker: "当代意义",
        kicker_en: "Why it still matters",
        headline: "当代意义",
        headline_en: "Why it still matters today",
        body: "把文化往今天拉回。",
        body_en: "Pull the culture back into the present.",
        signals: ["青年团队", "当代表达", "现场优先"],
      },
    },
    {
      id: 35,
      section_key: "culture-articles",
      section_name: "Bridge",
      section_type: "content",
      sort_order: 5,
      is_enabled: true,
      props_json: {
        kicker: "风云如何理解并呈现英歌",
        kicker_en: "How Fengyun understands and presents Yingge",
        headline: "风云如何理解并呈现英歌",
        headline_en: "How Fengyun understands and presents Yingge",
        body: "把文化与团队表达接起来。",
        body_en: "Connect culture back to the team's expression.",
      },
    },
    {
      id: 36,
      section_key: "culture-cta",
      section_name: "Culture CTA",
      section_type: "cta",
      sort_order: 6,
      is_enabled: true,
      props_json: {
        headline: "继续理解团队，或进入风采媒体",
        headline_en: "Continue into the team, or move into media",
        body: "文化页的收尾应该给出两个方向。",
        body_en: "The culture page should end with two clear directions.",
        primary_label: "关于风云",
        primary_label_en: "About Fengyun",
        primary_href: "/about",
        secondary_label: "风采媒体",
        secondary_label_en: "Media",
        secondary_href: "/media",
      },
    },
  ],
};

const articleFixtureList: ArticleData[] = [
  {
    id: 501,
    title: "英歌现场观察",
    title_en: "Reading the Yingge field",
    slug: "yingge-field",
    summary: "文化文章摘要",
    summary_en: "Culture article summary",
    content: "<p>content</p>",
    content_en: "<p>content</p>",
    content_format: "html",
    source_type: "official",
    source_url: null,
    author_name: null,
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
      id: 3,
      name: "文化",
      name_en: "Culture",
      slug: "culture",
    },
    tags: [],
  },
];

const mediaFixtureList: MediaAsset[] = [
  {
    id: 601,
    media_type: "image",
    storage_provider: "cos",
    original_name: "culture-visual.jpg",
    storage_key: "media/culture-visual.jpg",
    public_url: "https://cdn.example.com/culture-visual.jpg",
    mime_type: "image/jpeg",
    ext: "jpg",
    size_bytes: 2048,
    sha256: null,
    width: 1200,
    height: 800,
    duration_seconds: null,
    status: "ready",
    created_by: null,
    created_at: "2026-04-01T00:00:00Z",
  },
];

beforeEach(() => {
  vi.mocked(getPage).mockResolvedValue(culturePageFixture);
  vi.mocked(getArticles).mockResolvedValue(articleFixtureList);
  vi.mocked(getFeaturedMedia).mockResolvedValue(mediaFixtureList);
});

describe("CulturePortalPage", () => {
  it("renders the approved culture section order", async () => {
    const html = renderToStaticMarkup(await CulturePortalPage({ locale: "zh_CN" }));

    const heroIndex = html.indexOf("文化与节奏");
    const forceIndex = html.indexOf("英歌的力量来自哪里");
    const definitionIndex = html.indexOf("什么是英歌");
    const meaningIndex = html.indexOf("当代意义");
    const bridgeIndex = html.indexOf("风云如何理解并呈现英歌");

    expect(heroIndex).toBeGreaterThan(-1);
    expect(forceIndex).toBeGreaterThan(heroIndex);
    expect(definitionIndex).toBeGreaterThan(forceIndex);
    expect(meaningIndex).toBeGreaterThan(definitionIndex);
    expect(bridgeIndex).toBeGreaterThan(meaningIndex);
  });

  it("renders dual exit closing links to About and Media", async () => {
    const html = renderToStaticMarkup(await CulturePortalPage({ locale: "zh_CN" }));

    expect(html).toContain('href="/about"');
    expect(html).toContain('href="/media"');
  });

  it("localizes the culture exits and narrative copy for english routes", async () => {
    const html = renderToStaticMarkup(await CulturePortalPage({ locale: "en_US" }));

    expect(html).toContain('href="/en/about"');
    expect(html).toContain('href="/en/media"');
    expect(html).toContain("Yingge Culture");
  });
});

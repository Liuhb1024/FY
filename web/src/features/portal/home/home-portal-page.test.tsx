import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { ArticleData, MediaAsset, Milestone, PageData, SiteSettingGroup } from "../../../lib/api";
import {
  getArticles,
  getFeaturedMedia,
  getHomePage,
  getMilestones,
  getSiteSettingsGroup,
} from "../../../lib/api";
import { HomePortalPage } from "../home-page";

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock("../home-hero-visual-stage", () => ({
  HomeHeroVisualStage: () => <div data-testid="home-hero-visual-stage" />,
}));

vi.mock("../../../lib/api", () => ({
  getArticles: vi.fn(),
  getFeaturedMedia: vi.fn(),
  getHomePage: vi.fn(),
  getMilestones: vi.fn(),
  getSiteSettingsGroup: vi.fn(),
}));

const basePage: PageData = {
  id: 1,
  page_key: "home",
  name: "Home",
  page_type: "portal",
  path: "/",
  slug: null,
  title: "风云首页",
  title_en: "Fengyun Yingge",
  subtitle: "首页副标题",
  subtitle_en: "English subtitle",
  summary: "首页摘要",
  summary_en: "English summary",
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
      id: 11,
      section_key: "hero",
      section_name: "Hero",
      section_type: "hero",
      sort_order: 1,
      is_enabled: true,
      props_json: {
        kicker: "首页开场",
        kicker_en: "Opening",
        summary: "把现场气势推到台前。",
        summary_en: "Bring the live force forward.",
        primary_label: "了解团队",
        primary_label_en: "Meet the team",
        primary_href: "/about",
        secondary_label: "联系合作",
        secondary_label_en: "Contact us",
        secondary_href: "/contact",
      },
    },
    {
      id: 12,
      section_key: "hero-visual-stage",
      section_name: "Hero visual stage",
      section_type: "media",
      sort_order: 2,
      is_enabled: true,
      props_json: {
        items: [],
        trust_signals: [],
      },
    },
    {
      id: 13,
      section_key: "brand-intro",
      section_name: "Brand intro",
      section_type: "story",
      sort_order: 3,
      is_enabled: true,
      props_json: {
        headline: "我们是谁",
        headline_en: "Who we are",
        body: "来自潮汕，也走向今天的舞台。",
        body_en: "Rooted in Chaoshan and staged for today.",
        stats: [{ label: "来自", label_en: "Origin", value: "潮汕", value_en: "Chaoshan" }],
      },
    },
    {
      id: 14,
      section_key: "value-pillars",
      section_name: "Value pillars",
      section_type: "story",
      sort_order: 4,
      is_enabled: true,
      props_json: {
        headline: "四个价值面向",
        headline_en: "Four value pillars",
        body: "从文化到合作的叙事骨架。",
        body_en: "The narrative spine from culture to collaboration.",
        blocks: [
          {
            title: "文化传承",
            title_en: "Cultural continuity",
            body: "尊重它的来处。",
            body_en: "Respect where it comes from.",
          },
        ],
      },
    },
    {
      id: 15,
      section_key: "performance-spotlight",
      section_name: "Spotlight",
      section_type: "media",
      sort_order: 5,
      is_enabled: true,
      props_json: {
        headline: "让现场自己说服人",
        headline_en: "Let the live field do the convincing",
        body: "图像和视频先建立信任。",
        body_en: "Images and video establish trust first.",
        signals: ["舞台冲击", "真实现场"],
      },
    },
    {
      id: 16,
      section_key: "featured-articles",
      section_name: "Articles",
      section_type: "content",
      sort_order: 6,
      is_enabled: true,
      props_json: {
        headline: "动态精选",
        headline_en: "Curated stories",
        limit: 2,
      },
    },
    {
      id: 17,
      section_key: "milestones",
      section_name: "Milestones",
      section_type: "timeline",
      sort_order: 7,
      is_enabled: true,
      props_json: {
        headline: "成长轨迹",
        headline_en: "Proof over time",
        limit: 2,
      },
    },
    {
      id: 18,
      section_key: "contact-cta",
      section_name: "CTA",
      section_type: "cta",
      sort_order: 8,
      is_enabled: true,
      props_json: {
        headline: "让英歌走向更广阔的现场",
        headline_en: "Take Yingge to wider stages",
        body: "把合作意向真正接住。",
        body_en: "Turn interest into a real conversation.",
        show_contact_info: true,
      },
    },
  ],
};

const baseArticles: ArticleData[] = [
  {
    id: 101,
    title: "风云英歌亮相",
    title_en: "Fengyun Yingge on stage",
    slug: "fengyun-on-stage",
    summary: "中文摘要",
    summary_en: "English summary",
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
      id: 1,
      name: "官方发布",
      name_en: "Official release",
      slug: "official",
    },
    tags: [],
  },
];

const baseMedia: MediaAsset[] = [
  {
    id: 201,
    media_type: "image",
    storage_provider: "cos",
    original_name: "main-visual.jpg",
    storage_key: "media/main-visual.jpg",
    public_url: "https://cdn.example.com/main-visual.jpg",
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

const baseMilestones: Milestone[] = [
  {
    id: 301,
    title: "获得演出邀请",
    title_en: "Invited to perform",
    description: "中文里程碑",
    description_en: "English milestone",
    event_date: "2026-03-01",
    location: "汕头",
    location_en: "Shantou",
    category: "performance",
    is_highlight: true,
    sort_order: 1,
    status: "published",
    created_at: "2026-03-02T00:00:00Z",
  },
];

const contactGroup: SiteSettingGroup = {
  setting_group: "contact",
  items: [
    { id: 1, setting_group: "contact", setting_key: "service_phone", value_json: "13800000000", description: null },
    { id: 2, setting_group: "contact", setting_key: "service_email", value_json: "team@example.com", description: null },
    { id: 3, setting_group: "contact", setting_key: "wechat_id", value_json: "fengyun-yingge", description: null },
  ],
};

beforeEach(() => {
  vi.mocked(getHomePage).mockResolvedValue(basePage);
  vi.mocked(getArticles).mockResolvedValue(baseArticles);
  vi.mocked(getFeaturedMedia).mockResolvedValue(baseMedia);
  vi.mocked(getMilestones).mockResolvedValue(baseMilestones);
  vi.mocked(getSiteSettingsGroup).mockResolvedValue(contactGroup);
});

describe("HomePortalPage", () => {
  it("respects CMS-disabled homepage sections instead of rendering fallback content blocks", async () => {
    vi.mocked(getHomePage).mockResolvedValue({
      ...basePage,
      sections: basePage.sections.map((section) =>
        section.section_key === "performance-spotlight" || section.section_key === "contact-cta"
          ? { ...section, is_enabled: false }
          : section,
      ),
    });

    const html = renderToStaticMarkup(await HomePortalPage({ locale: "zh_CN" }));

    expect(html).not.toContain("让现场自己说服人");
    expect(html).not.toContain("让英歌走向更广阔的现场");
  });

  it("renders the homepage culture intro between team story and curated content", async () => {
    const html = renderToStaticMarkup(await HomePortalPage({ locale: "zh_CN" }));

    const teamStoryIndex = html.indexOf("四个价值面向");
    const cultureIntroIndex = html.indexOf("先理解英歌，再理解风云为什么要继续表达它。");
    const curatedContentIndex = html.indexOf("动态精选");

    expect(teamStoryIndex).toBeGreaterThan(-1);
    expect(cultureIntroIndex).toBeGreaterThan(teamStoryIndex);
    expect(curatedContentIndex).toBeGreaterThan(cultureIntroIndex);
  });

  it("hides the closing contact strip when contact-cta disables it", async () => {
    vi.mocked(getHomePage).mockResolvedValue({
      ...basePage,
      sections: basePage.sections.map((section) =>
        section.section_key === "contact-cta"
          ? {
              ...section,
              props_json: {
                ...section.props_json,
                show_contact_info: false,
              },
            }
          : section,
      ),
    });

    const html = renderToStaticMarkup(await HomePortalPage({ locale: "zh_CN" }));

    expect(html).not.toContain("13800000000");
    expect(html).not.toContain("team@example.com");
    expect(html).not.toContain("fengyun-yingge");
  });

  it("renders actionable contact links in the closing CTA strip", async () => {
    const html = renderToStaticMarkup(await HomePortalPage({ locale: "zh_CN" }));

    expect(html).toContain('href="tel:13800000000"');
    expect(html).toContain('href="mailto:team@example.com"');
    expect(html).toContain('href="/contact"');
  });

  it("renders live-proof videos with controls instead of autoplay-only previews", async () => {
    vi.mocked(getFeaturedMedia).mockResolvedValue([
      {
        ...baseMedia[0],
        id: 202,
        media_type: "video",
        original_name: "field-proof.mp4",
        public_url: "https://cdn.example.com/field-proof.mp4",
        mime_type: "video/mp4",
        ext: "mp4",
      },
      {
        ...baseMedia[0],
        id: 203,
        media_type: "video",
        original_name: "secondary-proof.mp4",
        public_url: "https://cdn.example.com/secondary-proof.mp4",
        mime_type: "video/mp4",
        ext: "mp4",
      },
    ]);

    const html = renderToStaticMarkup(await HomePortalPage({ locale: "zh_CN" }));

    expect(html).toContain("field-proof.mp4");
    expect(html).toContain("controls");
    expect(html).not.toContain("autoplay");
  });

  it("renders english homepage routes through locale-specific links", async () => {
    const html = renderToStaticMarkup(await HomePortalPage({ locale: "en_US" }));

    expect(html).toContain('href="/en/about"');
    expect(html).toContain('href="/en/culture"');
    expect(html).toContain('href="/en/news/fengyun-on-stage"');
    expect(html).toContain("English summary");
  });

  it("keeps the homepage content inside a single main landmark", async () => {
    const html = renderToStaticMarkup(await HomePortalPage({ locale: "zh_CN" }));
    const mainMatches = html.match(/<main\b/g) ?? [];

    expect(mainMatches).toHaveLength(0);
  });
});

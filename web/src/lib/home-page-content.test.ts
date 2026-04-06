import { describe, expect, it } from "vitest";

import type { ArticleData, MediaAsset, Milestone, PageData } from "./api";
import { buildHomePageContentModel } from "./home-page-content";

const pageFixture: PageData = {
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
        autoplay: true,
        transition_ms: 4200,
        items: [
          {
            id: "stage-1",
            enabled: true,
            media_kind: "image",
            asset_url: "https://cdn.example.com/stage-zh.jpg",
            asset_url_en: "https://cdn.example.com/stage-en.jpg",
            asset_alt: "现场图",
            asset_alt_en: "Stage still",
            eyebrow: "视觉信号",
            eyebrow_en: "Visual signal",
            title: "开场图",
            title_en: "Opening frame",
            body: "真实现场",
            body_en: "Live proof",
            cta_label: "查看风采",
            cta_label_en: "View media",
            cta_href: "/media",
            sort_order: 1,
          },
        ],
        trust_signals: [
          {
            label: "场景",
            label_en: "Setting",
            value: "节庆活动",
            value_en: "Festival programs",
          },
        ],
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
        stats: [
          { label: "来自", label_en: "Origin", value: "潮汕", value_en: "Chaoshan" },
        ],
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
        limit: 1,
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
      },
    },
  ],
};

const articleFixture: ArticleData = {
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
};

const imageMediaFixture: MediaAsset = {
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
};

const videoMediaFixture: MediaAsset = {
  ...imageMediaFixture,
  id: 202,
  media_type: "video",
  original_name: "field-proof.mp4",
  storage_key: "media/field-proof.mp4",
  public_url: "https://cdn.example.com/field-proof.mp4",
  mime_type: "video/mp4",
  ext: "mp4",
};

const documentMediaFixture: MediaAsset = {
  ...imageMediaFixture,
  id: 203,
  media_type: "document",
  original_name: "press-kit.pdf",
  storage_key: "media/press-kit.pdf",
  public_url: "https://cdn.example.com/press-kit.pdf",
  mime_type: "application/pdf",
  ext: "pdf",
};

const milestoneFixture: Milestone = {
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
};

describe("buildHomePageContentModel", () => {
  it("derives homepage section order from enabled CMS sections and only injects the static culture bridge between team story and curated content", () => {
    const page = {
      ...pageFixture,
      sections: [
        {
          ...pageFixture.sections.find((section) => section.section_key === "performance-spotlight")!,
          sort_order: 4,
        },
        pageFixture.sections.find((section) => section.section_key === "hero")!,
        {
          ...pageFixture.sections.find((section) => section.section_key === "featured-articles")!,
          sort_order: 3,
        },
        {
          ...pageFixture.sections.find((section) => section.section_key === "brand-intro")!,
          sort_order: 2,
        },
        {
          ...pageFixture.sections.find((section) => section.section_key === "value-pillars")!,
          sort_order: 6,
          is_enabled: false,
        },
        {
          ...pageFixture.sections.find((section) => section.section_key === "contact-cta")!,
          sort_order: 5,
        },
      ],
    };

    const model = buildHomePageContentModel({
      locale: "zh_CN",
      page,
      articles: [],
      media: [],
      milestones: [],
      contact: {},
    });

    expect(model.sectionOrder).toEqual([
      "hero",
      "team-story",
      "culture-intro",
      "curated-content",
      "live-proof",
      "closing-cta",
    ]);
  });

  it("omits sections whose CMS drivers are disabled instead of rendering fallback homepage blocks", () => {
    const model = buildHomePageContentModel({
      locale: "zh_CN",
      page: {
        ...pageFixture,
        sections: pageFixture.sections.map((section) =>
          section.section_key === "performance-spotlight" ||
          section.section_key === "contact-cta" ||
          section.section_key === "brand-intro" ||
          section.section_key === "value-pillars" ||
          section.section_key === "featured-articles" ||
          section.section_key === "milestones"
            ? { ...section, is_enabled: false }
            : section,
        ),
      },
      articles: [],
      media: [],
      milestones: [],
      contact: {},
    });

    expect(model.sectionOrder).toEqual(["hero"]);
  });

  it("builds the zh-CN model from current homepage data and fallbacks", () => {
    const model = buildHomePageContentModel({
      locale: "zh_CN",
      page: pageFixture,
      articles: [articleFixture],
      media: [imageMediaFixture, videoMediaFixture, documentMediaFixture],
      milestones: [milestoneFixture],
      contact: {
        service_phone: "13800000000",
        service_email: "team@example.com",
        wechat_id: "fengyun-yingge",
      },
    });

    expect(model.hero.title).toBe("风云首页");
    expect(model.hero.positioning.points).toHaveLength(3);
    expect(model.hero.stage.trustSignals).toEqual([{ label: "场景", value: "节庆活动" }]);
    expect(model.liveProof.featuredVisual?.title).toBe("main-visual.jpg");
    expect(model.liveProof.secondaryVisuals.map((item) => item.title)).toEqual(["field-proof.mp4"]);
    expect(model.teamStory.intro.stats).toEqual([{ label: "来自", value: "潮汕" }]);
    expect(model.cultureIntro).toMatchObject({
      eyebrow: "文化切口",
      headline: "先理解英歌，再理解风云为什么要继续表达它。",
      href: "/culture",
    });
    expect(model.curatedContent.articles[0]).toMatchObject({
      title: "风云英歌亮相",
      category: "官方发布",
      href: "/news/fengyun-on-stage",
    });
    expect(model.curatedContent.media.map((item) => item.title)).toEqual([
      "main-visual.jpg",
      "field-proof.mp4",
      "press-kit.pdf",
    ]);
    expect(model.curatedContent.featuredMediaSummary).toEqual({
      visualCount: 2,
      documentCount: 1,
    });
    expect(model.closingCta.contactStrip).toEqual({
      enabled: true,
      phone: {
        label: "13800000000",
        href: "tel:13800000000",
      },
      email: {
        label: "team@example.com",
        href: "mailto:team@example.com",
      },
      wechat: {
        label: "fengyun-yingge",
        href: "/contact",
      },
    });
  });

  it("localizes english content and keeps english-safe article fallbacks", () => {
    const model = buildHomePageContentModel({
      locale: "en_US",
      page: {
        ...pageFixture,
        sections: [
          ...pageFixture.sections,
          {
            id: 19,
            section_key: "collaboration-scenarios",
            section_name: "Scenarios",
            section_type: "story",
            sort_order: 9,
            is_enabled: true,
            props_json: {
              team_title_en: "A team people can trust",
              team_body_en: "The team temperament should carry into the closing section.",
              show_contact_info: false,
            },
          },
        ],
      },
      articles: [
        {
          ...articleFixture,
          title_en: "风云英歌亮相",
          summary_en: null,
          category: {
            ...articleFixture.category,
            name_en: "Official release",
          },
        },
      ],
      media: [imageMediaFixture],
      milestones: [milestoneFixture],
      contact: {},
    });

    expect(model.hero.title).toBe("Fengyun Yingge");
    expect(model.hero.kicker).toBe("Opening");
    expect(model.hero.stage.items[0]).toMatchObject({
      assetUrl: "https://cdn.example.com/stage-en.jpg",
      title: "Opening frame",
    });
    expect(model.cultureIntro).toMatchObject({
      headline: "Understand Yingge first, then why Fengyun keeps carrying it forward.",
      href: "/en/culture",
    });
    expect(model.curatedContent.articles[0]).toMatchObject({
      title: "English article version in preparation",
      summary: "English summary will appear here once published.",
      category: "Official release",
      href: "/en/news/fengyun-on-stage",
    });
    expect(model.curatedContent.milestones[0]).toMatchObject({
      title: "Invited to perform",
      description: "English milestone",
      location: "Shantou",
    });
  });

  it("uses the same homepage limits for curated articles and milestones", () => {
    const model = buildHomePageContentModel({
      locale: "zh_CN",
      page: pageFixture,
      articles: [
        articleFixture,
        { ...articleFixture, id: 102, slug: "second-story", title: "第二条动态" },
        { ...articleFixture, id: 103, slug: "third-story", title: "第三条动态" },
      ],
      media: [imageMediaFixture],
      milestones: [
        milestoneFixture,
        { ...milestoneFixture, id: 302, title: "第二个里程碑", event_date: "2026-03-02" },
      ],
      contact: {},
    });

    expect(model.curatedContent.articles).toHaveLength(2);
    expect(model.curatedContent.milestones).toHaveLength(1);
  });
});

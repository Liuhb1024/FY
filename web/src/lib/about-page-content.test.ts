import { describe, expect, it } from "vitest";

import type { Milestone, PageData } from "./api";
import { buildAboutPageContentModel } from "./about-page-content";

const aboutPageFixture: PageData = {
  id: 2,
  page_key: "about",
  name: "About",
  page_type: "portal",
  path: "/about",
  slug: null,
  title: "关于风云",
  title_en: "About Fengyun",
  subtitle: "品牌叙事页",
  subtitle_en: "Brand narrative page",
  summary: "关于风云的品牌说明页。",
  summary_en: "Brand narrative page for Fengyun.",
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
      id: 21,
      section_key: "about-hero",
      section_name: "About hero",
      section_type: "hero",
      sort_order: 1,
      is_enabled: true,
      props_json: {
        kicker: "品牌引言",
        kicker_en: "Brand introduction",
        headline: "关于风云",
        headline_en: "About Fengyun",
      },
    },
    {
      id: 22,
      section_key: "about-identity",
      section_name: "Origin",
      section_type: "story",
      sort_order: 2,
      is_enabled: true,
      props_json: {
        kicker: "风云的来路",
        kicker_en: "Origin story",
        headline: "风云的来路",
        headline_en: "Where Fengyun comes from",
        body: "团队缘起与文化出处。",
        body_en: "The team's origin and cultural root.",
        highlights: ["潮汕文化语境"],
      },
    },
    {
      id: 23,
      section_key: "brand-story",
      section_name: "Expression",
      section_type: "story",
      sort_order: 3,
      is_enabled: true,
      props_json: {
        kicker: "风云的表达方式",
        kicker_en: "Way of expression",
        headline: "风云的表达方式",
        headline_en: "How Fengyun expresses itself",
        body: "青年感和现场感。",
        body_en: "Youth energy and live presence.",
        blocks: [
          {
            title: "青年表达",
            title_en: "Youth expression",
            body: "传统在今天继续发生。",
            body_en: "Tradition continues in the present.",
          },
        ],
      },
    },
    {
      id: 24,
      section_key: "about-credibility",
      section_name: "Proof",
      section_type: "proof",
      sort_order: 4,
      is_enabled: true,
      props_json: {
        kicker: "团队状态",
        kicker_en: "Team condition",
        headline: "团队状态与演出证明",
        headline_en: "Team condition and performance proof",
        stats: [{ label: "团队形态", label_en: "Team type", value: "青年英歌队", value_en: "Youth Yingge troupe" }],
      },
    },
    {
      id: 25,
      section_key: "team-spirit",
      section_name: "Team spirit",
      section_type: "story",
      sort_order: 5,
      is_enabled: true,
      props_json: {
        signals: ["训练状态", "集体气场"],
      },
    },
    {
      id: 26,
      section_key: "about-cta",
      section_name: "About CTA",
      section_type: "cta",
      sort_order: 6,
      is_enabled: true,
      props_json: {
        primary_label: "了解英歌文化",
        primary_label_en: "Explore Yingge culture",
        primary_href: "/culture",
        secondary_label: "联系合作",
        secondary_label_en: "Contact us",
        secondary_href: "/contact",
      },
    },
  ],
};

const milestoneFixtureList: Milestone[] = [
  {
    id: 401,
    title: "参与城市活动演出",
    title_en: "Joined a city program performance",
    description: "团队在城市现场完成公开演出。",
    description_en: "The troupe performed publicly in a city event.",
    event_date: "2026-03-08",
    location: "汕头",
    location_en: "Shantou",
    category: "performance",
    is_highlight: true,
    sort_order: 1,
    status: "published",
    created_at: "2026-03-09T00:00:00Z",
  },
];

describe("buildAboutPageContentModel", () => {
  it("maps about sections into hero, origin, expression, proof, and dual-exit closing", () => {
    const model = buildAboutPageContentModel({
      locale: "zh_CN",
      page: aboutPageFixture,
      milestones: milestoneFixtureList,
    });

    expect(model.sectionOrder).toEqual(["hero", "origin", "expression", "proof", "closing"]);
    expect(model.hero.headline).toBe("关于风云");
    expect(model.origin.headline).toBe("风云的来路");
    expect(model.expression.headline).toBe("风云的表达方式");
    expect(model.proof.trainingSignals).toContain("训练状态");
    expect(model.closing.primary.href).toBe("/culture");
    expect(model.closing.secondary.href).toBe("/contact");
  });
});

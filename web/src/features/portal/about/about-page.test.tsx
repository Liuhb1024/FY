import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { Milestone, PageData } from "../../../lib/api";
import { getMilestones, getPage } from "../../../lib/api";
import { AboutPortalPage } from "../about-page";

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock("../../../lib/api", () => ({
  getMilestones: vi.fn(),
  getPage: vi.fn(),
}));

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
        kicker_en: "Brand Introduction",
        headline: "关于风云",
        headline_en: "About Fengyun",
        subheadline: "团队影像与品牌引言并置开场。",
        subheadline_en: "Open with team imagery and a brand introduction.",
        summary: "这是一个品牌叙事页，不是一页普通介绍。",
        summary_en: "This is a brand narrative page, not a generic introduction.",
        frame_label: "团队影像",
        frame_label_en: "Team imagery",
        frame_title: "让团队形象先建立认知",
        frame_title_en: "Let the team image build recognition first",
        frame_body: "先看见团队，再理解它的来路与表达。",
        frame_body_en: "See the team first, then understand its origin and expression.",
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
        body: "团队缘起、文化出处与坚持原因，要先在这里讲清楚。",
        body_en: "Explain the team's origin, cultural root and reason for continuing here first.",
        highlights: ["潮汕文化语境", "青年团队", "持续训练"],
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
        body: "青年感、现场感与舞台张力，共同构成这页的表达层。",
        body_en: "Youth energy, live presence and stage force define the expression layer.",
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
        kicker: "团队状态",
        kicker_en: "Team condition",
        headline: "团队状态",
        headline_en: "Team condition",
        body: "训练感、纪律和集体气场是证明层的一部分。",
        body_en: "Training, discipline and collective atmosphere are part of the proof layer.",
        signals: ["训练状态", "集体气场", "现场执行"],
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
        kicker: "双出口",
        kicker_en: "Dual exit",
        headline: "继续理解文化，或直接建立联系",
        headline_en: "Continue into culture, or start a conversation",
        body: "这页不硬转化，而是给出自然的下一步。",
        body_en: "This page should not hard-sell; it should offer a natural next step.",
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

beforeEach(() => {
  vi.mocked(getPage).mockResolvedValue(aboutPageFixture);
  vi.mocked(getMilestones).mockResolvedValue(milestoneFixtureList);
});

describe("AboutPortalPage", () => {
  it("renders the approved section order for the About narrative", async () => {
    const html = renderToStaticMarkup(await AboutPortalPage({ locale: "zh_CN" }));

    const heroIndex = html.indexOf("品牌引言");
    const originIndex = html.indexOf("风云的来路");
    const expressionIndex = html.indexOf("风云的表达方式");
    const proofIndex = html.indexOf("团队状态");

    expect(heroIndex).toBeGreaterThan(-1);
    expect(originIndex).toBeGreaterThan(heroIndex);
    expect(expressionIndex).toBeGreaterThan(originIndex);
    expect(proofIndex).toBeGreaterThan(expressionIndex);
  });

  it("renders dual exit closing links to culture and contact", async () => {
    const html = renderToStaticMarkup(await AboutPortalPage({ locale: "zh_CN" }));

    expect(html).toContain('href="/culture"');
    expect(html).toContain('href="/contact"');
  });

  it("localizes the About exits and narrative copy for english routes", async () => {
    const html = renderToStaticMarkup(await AboutPortalPage({ locale: "en_US" }));

    expect(html).toContain('href="/en/culture"');
    expect(html).toContain('href="/en/contact"');
    expect(html).toContain("About Fengyun");
  });
});

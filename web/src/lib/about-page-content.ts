import type { KeyValueItem, StoryBlock } from "./page-sections";
import type { Milestone, PageData } from "./api";
import { getLocalizedPageText } from "./metadata";
import { getPortalCopy } from "./portal-copy";
import {
  getKeyValueItemsPropForLocale,
  getStoryBlocksPropForLocale,
  getStringArrayPropForLocale,
  getStringPropForLocale,
} from "./page-sections";
import type { SiteLocale } from "./site-locale";
import { getLocalePrefix, isEnglishLocale, toRouteLocale } from "./site-locale";

const sectionOrder = ["hero", "origin", "expression", "proof", "closing"] as const;

const defaultOriginHighlights = {
  zh_CN: [
    "来自潮汕文化语境，而不是抽象的传统符号。",
    "先讲清来路，再建立认同。",
    "团队以青年状态继续表达真实现场。",
  ],
  en_US: [
    "Rooted in a living Chaoshan cultural context rather than an abstract tradition label.",
    "Clarify origin before asking for identification.",
    "A youth team carrying real field energy into the present.",
  ],
} as const;

const defaultExpressionBlocks = {
  zh_CN: [
    {
      title: "青年表达",
      body: "让传统继续在青年团队、舞台实践和传播语境里发生。",
    },
    {
      title: "现场张力",
      body: "真正的说服力来自阵列、鼓点、身体力量与集体气场。",
    },
    {
      title: "持续训练",
      body: "训练不是幕后背景，而是团队气质的一部分。",
    },
  ],
  en_US: [
    {
      title: "Youth Expression",
      body: "Tradition keeps happening through youth teams, stage practice and contemporary distribution.",
    },
    {
      title: "Live Force",
      body: "Real persuasion comes from formation, percussion, bodily force and collective atmosphere.",
    },
    {
      title: "Ongoing Training",
      body: "Training is not backstage texture. It is part of the team's identity.",
    },
  ],
} as const;

const defaultTrainingSignals = {
  zh_CN: ["训练状态", "集体气场", "现场执行", "青年表达"],
  en_US: ["Training discipline", "Collective atmosphere", "Field execution", "Youth expression"],
} as const;

type AboutSectionKey = (typeof sectionOrder)[number];

export type AboutPageContentModel = {
  sectionOrder: AboutSectionKey[];
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    summary: string;
    frameLabel: string;
    frameTitle: string;
    frameBody: string;
  };
  origin: {
    kicker: string;
    headline: string;
    body: string;
    highlights: string[];
  };
  expression: {
    kicker: string;
    headline: string;
    body: string;
    blocks: StoryBlock[];
  };
  proof: {
    kicker: string;
    headline: string;
    body: string;
    trainingSignals: string[];
    credibilityStats: KeyValueItem[];
    milestones: Array<{
      id: number;
      eventDate: string;
      title: string;
      description: string;
    }>;
  };
  closing: {
    kicker: string;
    headline: string;
    body: string;
    primary: {
      label: string;
      href: string;
    };
    secondary: {
      label: string;
      href: string;
    };
  };
};

export function buildAboutPageContentModel(args: {
  locale: SiteLocale;
  page: PageData | null;
  milestones: Milestone[];
}): AboutPageContentModel {
  const { locale, milestones, page } = args;
  const copy = getPortalCopy(locale).about;
  const sectionLocale = toRouteLocale(locale);
  const localePrefix = getLocalePrefix(locale);
  const isEnglish = isEnglishLocale(locale);

  const heroProps = getSectionProps(page, "about-hero");
  const identityProps = getSectionProps(page, "about-identity");
  const storyProps = getSectionProps(page, "brand-story");
  const credibilityProps = getSectionProps(page, "about-credibility");
  const teamSpiritProps = getSectionProps(page, "team-spirit");
  const ctaProps = getSectionProps(page, "about-cta");

  return {
    sectionOrder: [...sectionOrder],
    hero: {
      kicker: getStringPropForLocale(heroProps, "kicker", copy.heroKicker, sectionLocale),
      headline: getStringPropForLocale(
        heroProps,
        "headline",
        isEnglish ? getLocalizedPageText(page, "title", locale, copy.heroTitle) : page?.title ?? copy.heroTitle,
        sectionLocale,
      ),
      subtitle: getStringPropForLocale(heroProps, "subheadline", copy.heroSubtitle, sectionLocale),
      summary: getStringPropForLocale(
        heroProps,
        "summary",
        isEnglish ? getLocalizedPageText(page, "summary", locale, copy.heroSummary) : page?.summary ?? copy.heroSummary,
        sectionLocale,
      ),
      frameLabel: getStringPropForLocale(heroProps, "frame_label", copy.frameLabel, sectionLocale),
      frameTitle: getStringPropForLocale(heroProps, "frame_title", copy.frameTitle, sectionLocale),
      frameBody: getStringPropForLocale(heroProps, "frame_body", copy.frameBody, sectionLocale),
    },
    origin: {
      kicker: getStringPropForLocale(identityProps, "kicker", "风云的来路", sectionLocale),
      headline: getStringPropForLocale(identityProps, "headline", "风云的来路", sectionLocale),
      body: getStringPropForLocale(identityProps, "body", copy.identityBody, sectionLocale),
      highlights: getStringArrayPropForLocale(
        identityProps,
        "highlights",
        [...defaultOriginHighlights[locale]],
        sectionLocale,
      ),
    },
    expression: {
      kicker: getStringPropForLocale(storyProps, "kicker", "风云的表达方式", sectionLocale),
      headline: getStringPropForLocale(storyProps, "headline", "风云的表达方式", sectionLocale),
      body: getStringPropForLocale(storyProps, "body", copy.storyBody, sectionLocale),
      blocks: getStoryBlocksPropForLocale(
        storyProps,
        "blocks",
        [...defaultExpressionBlocks[locale]],
        sectionLocale,
      ),
    },
    proof: {
      kicker: getStringPropForLocale(credibilityProps, "kicker", "团队状态", sectionLocale),
      headline: getStringPropForLocale(
        credibilityProps,
        "headline",
        "团队状态与演出场景证明",
        sectionLocale,
      ),
      body: getStringPropForLocale(teamSpiritProps, "body", copy.teamSpiritBody, sectionLocale),
      trainingSignals: getStringArrayPropForLocale(
        teamSpiritProps,
        "signals",
        [...defaultTrainingSignals[locale]],
        sectionLocale,
      ),
      credibilityStats: getKeyValueItemsPropForLocale(
        credibilityProps,
        "stats",
        [],
        sectionLocale,
      ),
      milestones: milestones.map((item) => ({
        id: item.id,
        eventDate: item.event_date,
        title: isEnglish ? item.title_en || copy.milestonePending : item.title,
        description: isEnglish ? item.description_en || copy.milestonePending : item.description ?? copy.milestonePending,
      })),
    },
    closing: {
      kicker: getStringPropForLocale(ctaProps, "kicker", "双出口", sectionLocale),
      headline: getStringPropForLocale(ctaProps, "headline", copy.nextStepHeadline, sectionLocale),
      body: getStringPropForLocale(ctaProps, "body", copy.nextStepBody, sectionLocale),
      primary: {
        label: getStringPropForLocale(ctaProps, "primary_label", copy.secondaryCta, sectionLocale),
        href: getStringPropForLocale(ctaProps, "primary_href", `${localePrefix}/culture`, sectionLocale),
      },
      secondary: {
        label: getStringPropForLocale(ctaProps, "secondary_label", copy.primaryCta, sectionLocale),
        href: getStringPropForLocale(ctaProps, "secondary_href", `${localePrefix}/contact`, sectionLocale),
      },
    },
  };
}

function getSectionProps(page: PageData | null, sectionKey: string): Record<string, unknown> | null {
  if (!page) {
    return null;
  }

  return page.sections.find((section) => section.section_key === sectionKey && section.is_enabled)?.props_json ?? null;
}

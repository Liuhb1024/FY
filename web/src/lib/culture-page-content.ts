import type { ArticleData, MediaAsset, PageData } from "./api";
import {
  getEnglishDisplayText,
  getLocalizedArticleText,
  getLocalizedCategoryName,
} from "./content";
import { getLocalizedPageText } from "./metadata";
import { getPortalCopy } from "./portal-copy";
import {
  getStoryBlocksPropForLocale,
  getStringArrayPropForLocale,
  getStringPropForLocale,
  type StoryBlock,
} from "./page-sections";
import type { SiteLocale } from "./site-locale";
import { getLocalePrefix, isEnglishLocale, toRouteLocale } from "./site-locale";

const sectionOrder = ["hero", "force", "definition", "meaning", "fengyun-bridge", "closing"] as const;

const defaultForceBlocks = {
  zh_CN: [
    { title: "鼓点", body: "节奏先建立身体感与进入感。" },
    { title: "阵列", body: "当队列形成，集体气场才真正出现。" },
    { title: "动作", body: "身体张力与步伐推进构成最直接的视觉冲击。" },
  ],
  en_US: [
    { title: "Drums", body: "Rhythm establishes bodily presence and entry into the field." },
    { title: "Formation", body: "Once formation appears, the collective atmosphere becomes visible." },
    { title: "Motion", body: "Physical tension and advancing steps create the most direct visual force." },
  ],
} as const;

const defaultDefinitionHighlights = {
  zh_CN: ["地方文化现场", "群体动作", "仪式感"],
  en_US: ["Local cultural field", "Collective motion", "Ritual force"],
} as const;

const defaultMeaningSignals = {
  zh_CN: ["青年团队", "当代表达", "现场优先", "持续传播"],
  en_US: ["Youth teams", "Contemporary expression", "Field-first", "Ongoing transmission"],
} as const;

const defaultBridgeSignals = {
  zh_CN: ["风云不是借用文化，而是继续表达它", "从文化回到团队", "从理解回到现场"],
  en_US: [
    "Fengyun does not borrow Yingge; it continues expressing it",
    "Move from culture back to the team",
    "Move from understanding back to the field",
  ],
} as const;

type CultureSectionKey = (typeof sectionOrder)[number];

type CultureArticleCard = {
  id: number;
  title: string;
  summary: string;
  category: string;
  href: string;
};

type CultureVisual = {
  id: string;
  kind: "image" | "video";
  title: string;
  url: string | null;
};

export type CulturePageContentModel = {
  sectionOrder: CultureSectionKey[];
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    summary: string;
    frameLabel: string;
    frameTitle: string;
    frameBody: string;
  };
  force: {
    kicker: string;
    headline: string;
    body: string;
    blocks: StoryBlock[];
    featuredVisual: CultureVisual | null;
  };
  definition: {
    kicker: string;
    headline: string;
    body: string;
    highlights: string[];
  };
  meaning: {
    kicker: string;
    headline: string;
    body: string;
    signals: string[];
    relatedArticles: CultureArticleCard[];
  };
  fengyunBridge: {
    kicker: string;
    headline: string;
    body: string;
    signals: string[];
  };
  closing: {
    kicker: string;
    headline: string;
    body: string;
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
  };
};

export function buildCulturePageContentModel(args: {
  locale: SiteLocale;
  page: PageData | null;
  articles: ArticleData[];
  media: MediaAsset[];
}): CulturePageContentModel {
  const { articles, locale, media, page } = args;
  const copy = getPortalCopy(locale).culture;
  const sectionLocale = toRouteLocale(locale);
  const localePrefix = getLocalePrefix(locale);
  const isEnglish = isEnglishLocale(locale);

  const heroProps = getSectionProps(page, "culture-hero");
  const forceProps = getSectionProps(page, "culture-pillars");
  const definitionProps = getSectionProps(page, "culture-identity");
  const meaningProps = getSectionProps(page, "culture-perspective");
  const bridgeProps = getSectionProps(page, "culture-articles");
  const ctaProps = getSectionProps(page, "culture-cta");

  const visualMedia = media.filter((item) => item.media_type === "image" || item.media_type === "video");
  const featuredVisual = visualMedia[0] ?? null;

  return {
    sectionOrder: [...sectionOrder],
    hero: {
      kicker: getStringPropForLocale(heroProps, "kicker", "文化与节奏", sectionLocale),
      headline: getStringPropForLocale(
        heroProps,
        "headline",
        isEnglish ? getLocalizedPageText(page, "title", locale, "Yingge Culture") : page?.title ?? "英歌文化",
        sectionLocale,
      ),
      subtitle: getStringPropForLocale(
        heroProps,
        "subheadline",
        isEnglish ? "Feel the force first, then move into understanding." : "先感受到力量，再进入理解。",
        sectionLocale,
      ),
      summary: getStringPropForLocale(
        heroProps,
        "summary",
        isEnglish
          ? getLocalizedPageText(
              page,
              "summary",
              locale,
              "This page should let visitors feel Yingge first, then understand it, then connect it back to Fengyun.",
            )
          : page?.summary ?? "先感受，再理解，再回到风云的文化页。",
        sectionLocale,
      ),
      frameLabel: getStringPropForLocale(heroProps, "frame_label", copy.frameLabel, sectionLocale),
      frameTitle: getStringPropForLocale(heroProps, "frame_title", copy.frameTitle, sectionLocale),
      frameBody: getStringPropForLocale(heroProps, "frame_body", copy.frameBody, sectionLocale),
    },
    force: {
      kicker: getStringPropForLocale(forceProps, "kicker", "英歌的力量来自哪里", sectionLocale),
      headline: getStringPropForLocale(forceProps, "headline", "英歌的力量来自哪里", sectionLocale),
      body: getStringPropForLocale(
        forceProps,
        "body",
        isEnglish
          ? "Start from rhythm, formation and bodily force before switching into definition."
          : "先从节奏、阵列与身体张力切入，而不是一上来就用定义压住体验。",
        sectionLocale,
      ),
      blocks: getStoryBlocksPropForLocale(forceProps, "blocks", [...defaultForceBlocks[locale]], sectionLocale),
      featuredVisual: toCultureVisual(featuredVisual),
    },
    definition: {
      kicker: getStringPropForLocale(definitionProps, "kicker", "什么是英歌", sectionLocale),
      headline: getStringPropForLocale(definitionProps, "headline", "什么是英歌", sectionLocale),
      body: getStringPropForLocale(definitionProps, "body", copy.identityBody, sectionLocale),
      highlights: getStringArrayPropForLocale(
        definitionProps,
        "highlights",
        [...defaultDefinitionHighlights[locale]],
        sectionLocale,
      ),
    },
    meaning: {
      kicker: getStringPropForLocale(meaningProps, "kicker", "当代意义", sectionLocale),
      headline: getStringPropForLocale(meaningProps, "headline", "当代意义", sectionLocale),
      body: getStringPropForLocale(
        meaningProps,
        "body",
        isEnglish ? "Why Yingge still matters today needs to be stated clearly." : "要明确回答它为什么在今天仍然有力量。",
        sectionLocale,
      ),
      signals: getStringArrayPropForLocale(
        meaningProps,
        "signals",
        [...defaultMeaningSignals[locale]],
        sectionLocale,
      ),
      relatedArticles: articles.slice(0, 2).map((article) => ({
        id: article.id,
        title: isEnglish
          ? getEnglishDisplayText(
              getLocalizedArticleText(article, "title", locale),
              "English article version in preparation",
            )
          : article.title,
        summary: isEnglish
          ? getEnglishDisplayText(
              getLocalizedArticleText(article, "summary", locale),
              "English summary will appear here once published.",
            )
          : article.summary ?? "文化文章摘要待补充。",
        category: isEnglish ? getLocalizedCategoryName(article.category, locale, "Culture") : article.category?.name ?? "文化",
        href: `${localePrefix}/news/${article.slug}`,
      })),
    },
    fengyunBridge: {
      kicker: getStringPropForLocale(bridgeProps, "kicker", "风云如何理解并呈现英歌", sectionLocale),
      headline: getStringPropForLocale(bridgeProps, "headline", "风云如何理解并呈现英歌", sectionLocale),
      body: getStringPropForLocale(
        bridgeProps,
        "body",
        isEnglish
          ? "The culture page should end by connecting Yingge back to Fengyun's own way of presenting it."
          : "文化页最终要回到风云自身的理解与呈现方式上。",
        sectionLocale,
      ),
      signals: getStringArrayPropForLocale(
        bridgeProps,
        "signals",
        [...defaultBridgeSignals[locale]],
        sectionLocale,
      ),
    },
    closing: {
      kicker: getStringPropForLocale(ctaProps, "kicker", isEnglish ? "Dual exit" : "双出口", sectionLocale),
      headline: getStringPropForLocale(ctaProps, "headline", copy.nextStepHeadline, sectionLocale),
      body: getStringPropForLocale(ctaProps, "body", copy.nextStepBody, sectionLocale),
      primary: {
        label: getStringPropForLocale(ctaProps, "primary_label", isEnglish ? "About Fengyun" : "关于风云", sectionLocale),
        href: getStringPropForLocale(ctaProps, "primary_href", `${localePrefix}/about`, sectionLocale),
      },
      secondary: {
        label: getStringPropForLocale(ctaProps, "secondary_label", isEnglish ? "Media" : "风采媒体", sectionLocale),
        href: getStringPropForLocale(ctaProps, "secondary_href", `${localePrefix}/media`, sectionLocale),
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

function toCultureVisual(item: MediaAsset | null | undefined): CultureVisual | null {
  if (!item) {
    return null;
  }

  return {
    id: String(item.id),
    kind: item.media_type === "video" ? "video" : "image",
    title: item.original_name,
    url: item.public_url,
  };
}

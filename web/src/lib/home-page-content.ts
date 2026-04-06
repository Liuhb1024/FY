import type { ArticleData, MediaAsset, Milestone, PageData, PageSection } from "./api";
import {
  getEnglishDisplayText,
  getLocalizedArticleText,
  getLocalizedCategoryName,
} from "./content";
import { getLocalizedPageText } from "./metadata";
import { getPortalCopy } from "./portal-copy";
import {
  getBooleanProp,
  getHeroVisualStageProp,
  getKeyValueItemsPropForLocale,
  getNumberProp,
  getSectionProps,
  getStoryBlocksPropForLocale,
  getStringArrayPropForLocale,
  getStringPropForLocale,
  type HeroTrustSignalItem,
  type HeroVisualStageItem,
  type KeyValueItem,
  type StoryBlock,
} from "./page-sections";
import type { SiteLocale } from "./site-locale";
import { getLocalePrefix, isEnglishLocale, toRouteLocale } from "./site-locale";

const homeSectionKeys = [
  "hero",
  "live-proof",
  "team-story",
  "culture-intro",
  "curated-content",
  "closing-cta",
] as const;

const defaultPositioningPoints = {
  zh_CN: [
    "先被视觉吸引，再理解团队定位，最后自然进入合作与内容。",
    "首页只承接精选内容，不做总表和公告栏。",
    "每一屏都承担独立任务，让品牌叙事保持清晰节奏。",
  ],
  en_US: [
    "Lead with visual force, then explain the team, then guide visitors naturally toward inquiry and deeper content.",
    "The homepage should curate, not turn into a directory or bulletin board.",
    "Each section should do one clear job so the brand narrative keeps its rhythm.",
  ],
} as const;

const defaultManifestLines = {
  zh_CN: ["英歌新生", "青年之势", "舞台冲击", "文化表达", "合作转化"],
  en_US: [
    "Chaoshan cadence",
    "Contemporary staging",
    "Collective force",
    "Brand storytelling",
    "Lead conversion",
  ],
} as const;

const defaultIntroStats = {
  zh_CN: [
    { label: "来自", value: "潮汕" },
    { label: "核心", value: "英歌文化" },
    { label: "场景", value: "演出·传播·合作" },
    { label: "气质", value: "青年·现场" },
  ],
  en_US: [
    { label: "Origin", value: "Chaoshan" },
    { label: "Core", value: "Yingge culture" },
    { label: "Scenes", value: "Performance · Content · Collaboration" },
    { label: "Tone", value: "Youth · Live field" },
  ],
} as const;

const defaultValueBlocks = {
  zh_CN: [
    {
      title: "文化传承",
      body: "以英歌文化为根，不把它做成空泛符号，而是尊重它来自民间、属于现场的精神。",
    },
    {
      title: "青年表达",
      body: "让传统不只停留在“被介绍”，而是继续在青年团队、舞台实践和传播语境中发声。",
    },
    {
      title: "演出张力",
      body: "真正的说服力来自现场的节奏、阵列、身体力量与观众感受到的集体气场。",
    },
    {
      title: "多元合作",
      body: "从校园、文旅到品牌活动，我们希望让英歌进入更多新的对话场景。",
    },
  ],
  en_US: [
    {
      title: "Cultural Continuity",
      body: "We begin from Yingge culture itself rather than reducing it to a decorative symbol detached from the field.",
    },
    {
      title: "Youth Expression",
      body: "Tradition should not stay trapped inside explanation. It should keep speaking through youth teams, stage practice and contemporary distribution.",
    },
    {
      title: "Stage Force",
      body: "Real persuasion comes from rhythm, formation, bodily power and the collective atmosphere audiences actually feel on site.",
    },
    {
      title: "Open Collaboration",
      body: "From campuses and cultural tourism to brand events, we want Yingge to keep entering new public conversations.",
    },
  ],
} as const;

const defaultSpotlightSignals = {
  zh_CN: ["舞台冲击", "群体节奏", "真实现场", "影像证明"],
  en_US: ["Stage force", "Collective rhythm", "Real field", "Visual proof"],
} as const;

const defaultHeroTrustSignals = {
  zh_CN: [
    { label: "节庆与城市活动", value: "适合巡游、节庆、文旅联动与公共现场。" },
    { label: "品牌与商业演出", value: "可以承接品牌活动、发布舞台与高氛围合作。" },
    { label: "真实现场感染力", value: "强调阵列、鼓点、身体张力与当代传播表达。" },
  ],
  en_US: [
    { label: "Festivals and city programs", value: "Built for parades, festivals, tourism links and public events." },
    { label: "Brand and commercial stages", value: "Suitable for launches, branded events and high-energy appearances." },
    { label: "Real stage intensity", value: "Led by formation, percussion, physical force and contemporary storytelling." },
  ],
} as const;

const defaultCultureIntro = {
  zh_CN: {
    eyebrow: "文化切口",
    headline: "先理解英歌，再理解风云为什么要继续表达它。",
    body: "首页不展开完整文化页，而是先把英歌的节奏、仪式感与集体气场放在这里，让第一次进入官网的人先知道这支队伍为什么值得继续看下去。",
  },
  en_US: {
    eyebrow: "Culture Entry",
    headline: "Understand Yingge first, then why Fengyun keeps carrying it forward.",
    body: "The homepage should not retell the full culture page. It should offer a precise cultural entry point so first-time visitors understand the rhythm, ritual force and collective energy behind the team.",
  },
} as const;

type HomePageSectionKey = (typeof homeSectionKeys)[number];

type HomeLink = {
  label: string;
  href: string;
};

type HomeVisual = {
  id: string;
  kind: "image" | "video";
  title: string;
  url: string | null;
};

type CuratedMediaItem = {
  id: string;
  kind: "image" | "video" | "document" | "audio";
  title: string;
  url: string | null;
};

type LocalizedArticleCard = {
  id: number;
  title: string;
  summary: string;
  category: string;
  badge: string;
  href: string;
};

type LocalizedMilestone = {
  id: number;
  eventDate: string;
  title: string;
  description: string;
  location: string;
};

export type HomePageContentModel = {
  sectionOrder: HomePageSectionKey[];
  hero: {
    kicker: string;
    subtitle: string;
    title: string;
    summary: string;
    ctas: {
      primary: HomeLink;
      secondary: HomeLink;
    };
    positioning: {
      kicker: string;
      headline: string;
      body: string;
      points: string[];
    };
    manifestLines: string[];
    stage: {
      autoplay: boolean;
      placeholder: string;
      transitionMs: number;
      items: HeroVisualStageItem[];
      trustSignals: HeroTrustSignalItem[];
      fallbackItem: HeroVisualStageItem;
    };
  };
  liveProof: {
    eyebrow: string;
    headline: string;
    body: string;
    signals: string[];
    href: string;
    featuredVisual: HomeVisual | null;
    secondaryVisuals: HomeVisual[];
  };
  teamStory: {
    intro: {
      enabled: boolean;
      eyebrow: string;
      headline: string;
      body: string;
      href: string;
      stats: KeyValueItem[];
    };
    values: {
      enabled: boolean;
      eyebrow: string;
      headline: string;
      body: string;
      blocks: StoryBlock[];
    };
  };
  cultureIntro: {
    eyebrow: string;
    headline: string;
    body: string;
    href: string;
  };
  curatedContent: {
    eyebrow: string;
    headline: string;
    href: string;
    articles: LocalizedArticleCard[];
    milestones: LocalizedMilestone[];
    media: CuratedMediaItem[];
    featuredMediaSummary: {
      visualCount: number;
      documentCount: number;
    };
  };
  closingCta: {
    eyebrow: string;
    headline: string;
    body: string;
    ctas: {
      primary: HomeLink;
      secondary: HomeLink;
    };
    contactStrip: {
      enabled: boolean;
      phone: {
        label: string;
        href: string | null;
      };
      email: {
        label: string;
        href: string | null;
      };
      wechat: {
        label: string;
        href: string;
      };
    };
  };
};

export type HomePageContentRequestConfig = {
  articleLimit: number;
  featuredOnly: boolean;
  milestoneLimit: number;
};

export function getHomePageContentRequestConfig(page: PageData | null): HomePageContentRequestConfig {
  const articleProps = getSectionProps(page, "featured-articles");
  const milestoneProps = getSectionProps(page, "milestones");

  return {
    articleLimit: getNumberProp(articleProps, "limit", 3),
    featuredOnly: Boolean(articleProps?.featuredOnly ?? true),
    milestoneLimit: getNumberProp(milestoneProps, "limit", 4),
  };
}

export function buildHomePageContentModel(args: {
  locale: SiteLocale;
  page: PageData | null;
  articles: ArticleData[];
  media: MediaAsset[];
  milestones: Milestone[];
  contact: Record<string, string>;
}): HomePageContentModel {
  const { articles, contact, media, milestones, page } = args;
  const locale = args.locale;
  const isEnglish = isEnglishLocale(locale);
  const sectionLocale = toRouteLocale(locale);
  const localePrefix = getLocalePrefix(locale);
  const homeCopy = getPortalCopy(locale).home;
  const requestConfig = getHomePageContentRequestConfig(page);
  const enabledSectionMap = getEnabledSectionMap(page);

  const heroProps = getSectionProps(page, "hero");
  const heroVisualStageProps = getSectionProps(page, "hero-visual-stage");
  const introProps = getSectionProps(page, "brand-intro");
  const pillarsProps = getSectionProps(page, "value-pillars");
  const spotlightProps = getSectionProps(page, "performance-spotlight");
  const articleProps = getSectionProps(page, "featured-articles");
  const ctaProps = getSectionProps(page, "contact-cta");

  const visualMedia = media.filter((item) => item.media_type === "image" || item.media_type === "video");
  const documentMedia = media.filter((item) => item.media_type === "document" || item.media_type === "audio");
  const featuredVisual = visualMedia[0] ?? null;
  const secondaryVisuals = visualMedia.slice(1, 4);
  const curatedMedia = [...visualMedia.slice(0, 2), ...documentMedia.slice(0, 1)];
  const heroVisualStage = getHeroVisualStageProp(heroVisualStageProps, sectionLocale);
  const heroTrustSignals =
    heroVisualStage.trustSignals.length > 0
      ? heroVisualStage.trustSignals
      : [...defaultHeroTrustSignals[locale]];
  const showContactInfo = getBooleanProp(ctaProps, "show_contact_info", true);
  const homeDisplayTitle = isEnglish
    ? getLocalizedPageText(page, "title", locale, homeCopy.displayTitle)
    : page?.title && page.title !== "首页"
      ? page.title
      : homeCopy.displayTitle;

  const positioningPoints = getStringArrayPropForLocale(
    heroProps,
    "positioning_points",
    [...defaultPositioningPoints[locale]],
    sectionLocale,
  );
  const manifestLines = getStringArrayPropForLocale(
    heroProps,
    "manifest_lines",
    [...defaultManifestLines[locale]],
    sectionLocale,
  );
  const introStats = getKeyValueItemsPropForLocale(
    introProps,
    "stats",
    [...defaultIntroStats[locale]],
    sectionLocale,
  );
  const valueBlocks = getStoryBlocksPropForLocale(
    pillarsProps,
    "blocks",
    [...defaultValueBlocks[locale]],
    sectionLocale,
  );
  const spotlightSignals = getStringArrayPropForLocale(
    spotlightProps,
    "signals",
    [...defaultSpotlightSignals[locale]],
    sectionLocale,
  );

  const fallbackHeroStageItem: HeroVisualStageItem = {
    id: "hero-fallback",
    enabled: true,
    mediaKind: "image",
    assetUrl: "",
    assetAlt: homeDisplayTitle,
    eyebrow: getStringPropForLocale(heroProps, "frame_label", homeCopy.visualSignalLabel, sectionLocale),
    title: getStringPropForLocale(heroProps, "frame_title", homeCopy.visualSignalTitle, sectionLocale),
    body: getStringPropForLocale(heroProps, "frame_body", homeCopy.visualSignalBody, sectionLocale),
    ctaLabel: "",
    ctaHref: "",
    sortOrder: 1,
  };

  const sectionOrder = getHomePageSectionOrder(page, enabledSectionMap);

  return {
    sectionOrder,
    hero: {
      kicker: getStringPropForLocale(heroProps, "kicker", homeCopy.heroKicker, sectionLocale),
      subtitle: getStringPropForLocale(
        heroProps,
        "subheadline",
        isEnglish ? homeCopy.heroSubtitle : page?.subtitle ?? homeCopy.heroSubtitle,
        sectionLocale,
      ),
      title: homeDisplayTitle,
      summary: getStringPropForLocale(
        heroProps,
        "summary",
        isEnglish
          ? getLocalizedPageText(page, "summary", locale, homeCopy.heroSummary)
          : page?.summary ?? homeCopy.heroSummary,
        sectionLocale,
      ),
      ctas: {
        primary: {
          label: getStringPropForLocale(heroProps, "primary_label", homeCopy.primaryCta, sectionLocale),
          href: getStringPropForLocale(heroProps, "primary_href", `${localePrefix}/about`, sectionLocale),
        },
        secondary: {
          label: getStringPropForLocale(heroProps, "secondary_label", homeCopy.secondaryCta, sectionLocale),
          href: getStringPropForLocale(heroProps, "secondary_href", `${localePrefix}/contact`, sectionLocale),
        },
      },
      positioning: {
        kicker: homeCopy.positioningKicker,
        headline: getStringPropForLocale(
          heroProps,
          "positioning_headline",
          homeCopy.positioningHeadline,
          sectionLocale,
        ),
        body: getStringPropForLocale(heroProps, "positioning_body", homeCopy.positioningBody, sectionLocale),
        points: positioningPoints,
      },
      manifestLines,
      stage: {
        autoplay: heroVisualStage.autoplay,
        placeholder: homeCopy.heroFramePlaceholder,
        transitionMs: heroVisualStage.transitionMs,
        items: heroVisualStage.items,
        trustSignals: heroTrustSignals,
        fallbackItem: fallbackHeroStageItem,
      },
    },
    liveProof: {
      eyebrow: getStringPropForLocale(spotlightProps, "kicker", homeCopy.spotlightKicker, sectionLocale),
      headline: getStringPropForLocale(spotlightProps, "headline", homeCopy.spotlightHeadline, sectionLocale),
      body: getStringPropForLocale(spotlightProps, "body", homeCopy.spotlightBody, sectionLocale),
      signals: spotlightSignals,
      href: `${localePrefix}/media`,
      featuredVisual: toHomeVisual(featuredVisual),
      secondaryVisuals: secondaryVisuals.map(toHomeVisual).filter((item): item is HomeVisual => Boolean(item)),
    },
    teamStory: {
      intro: {
        enabled: enabledSectionMap["brand-intro"] ?? false,
        eyebrow: getStringPropForLocale(introProps, "kicker", homeCopy.introKicker, sectionLocale),
        headline: getStringPropForLocale(introProps, "headline", homeCopy.introHeadline, sectionLocale),
        body: getStringPropForLocale(introProps, "body", homeCopy.introBody, sectionLocale),
        href: `${localePrefix}/about`,
        stats: introStats,
      },
      values: {
        enabled: enabledSectionMap["value-pillars"] ?? false,
        eyebrow: getStringPropForLocale(pillarsProps, "kicker", homeCopy.valueKicker, sectionLocale),
        headline: getStringPropForLocale(pillarsProps, "headline", homeCopy.valueHeadline, sectionLocale),
        body: getStringPropForLocale(pillarsProps, "body", homeCopy.valueBody, sectionLocale),
        blocks: valueBlocks,
      },
    },
    cultureIntro: {
      eyebrow: defaultCultureIntro[locale].eyebrow,
      headline: defaultCultureIntro[locale].headline,
      body: defaultCultureIntro[locale].body,
      href: `${localePrefix}/culture`,
    },
    curatedContent: {
      eyebrow: homeCopy.editorialKicker,
      headline: getStringPropForLocale(articleProps, "headline", homeCopy.editorialHeadline, sectionLocale),
      href: `${localePrefix}/news`,
      articles: articles.slice(0, requestConfig.articleLimit).map((article) => ({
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
          : article.summary ?? "当前文章还没有摘要，将在后台内容编辑器完善。",
        category: isEnglish
          ? getLocalizedCategoryName(article.category, locale, homeCopy.officialFallback)
          : article.category?.name ?? homeCopy.officialFallback,
        badge: article.is_featured ? homeCopy.featuredBadge : homeCopy.latestBadge,
        href: `${localePrefix}/news/${article.slug}`,
      })),
      milestones: milestones.slice(0, requestConfig.milestoneLimit).map((item) => ({
        id: item.id,
        eventDate: item.event_date,
        title: isEnglish ? item.title_en || "Milestone update in preparation" : item.title,
        description: isEnglish
          ? item.description_en || homeCopy.milestonePendingDescription
          : item.description ?? homeCopy.milestonePendingDescription,
        location: isEnglish
          ? item.location_en || homeCopy.milestonePendingLocation
          : item.location ?? homeCopy.milestonePendingLocation,
      })),
      media: curatedMedia.map((item) => ({
        id: String(item.id),
        kind: toCuratedMediaKind(item.media_type),
        title: item.original_name,
        url: item.public_url,
      })),
      featuredMediaSummary: {
        visualCount: visualMedia.length,
        documentCount: documentMedia.length,
      },
    },
    closingCta: {
      eyebrow: homeCopy.leadKicker,
      headline: getStringPropForLocale(ctaProps, "headline", homeCopy.leadHeadline, sectionLocale),
      body: getStringPropForLocale(ctaProps, "body", homeCopy.leadBody, sectionLocale),
      ctas: {
        primary: {
          label: getStringPropForLocale(ctaProps, "primary_label", homeCopy.leadPrimaryCta, sectionLocale),
          href: getStringPropForLocale(ctaProps, "primary_href", `${localePrefix}/contact`, sectionLocale),
        },
        secondary: {
          label: getStringPropForLocale(ctaProps, "secondary_label", homeCopy.leadSecondaryCta, sectionLocale),
          href: getStringPropForLocale(ctaProps, "secondary_href", `${localePrefix}/media`, sectionLocale),
        },
      },
      contactStrip: {
        enabled: showContactInfo,
        phone: {
          label: contact.service_phone ?? homeCopy.phonePending,
          href: contact.service_phone ? `tel:${normalizePhone(contact.service_phone)}` : null,
        },
        email: {
          label: contact.service_email ?? homeCopy.emailPending,
          href: contact.service_email ? `mailto:${contact.service_email}` : null,
        },
        wechat: {
          label: contact.wechat_id ?? homeCopy.wechatPending,
          href: `${localePrefix}/contact`,
        },
      },
    },
  };
}

function getEnabledSectionMap(page: PageData | null): Record<string, boolean> {
  return (page?.sections ?? []).reduce<Record<string, boolean>>((accumulator, section) => {
    accumulator[section.section_key] = section.is_enabled;
    return accumulator;
  }, {});
}

function getHomePageSectionOrder(
  page: PageData | null,
  enabledSectionMap: Record<string, boolean>,
): HomePageSectionKey[] {
  const orderedSections = (page?.sections ?? [])
    .filter((section) => section.is_enabled)
    .sort((left, right) => left.sort_order - right.sort_order);

  const configuredSections = orderedSections
    .map((section) => mapPageSectionToHomeSection(section, enabledSectionMap))
    .filter((sectionKey): sectionKey is Exclude<HomePageSectionKey, "culture-intro"> => Boolean(sectionKey))
    .filter((sectionKey, index, items) => items.indexOf(sectionKey) === index) as HomePageSectionKey[];

  if (configuredSections.includes("team-story") && configuredSections.includes("curated-content")) {
    const curatedIndex = configuredSections.indexOf("curated-content");
    configuredSections.splice(curatedIndex, 0, "culture-intro");
  }

  return configuredSections;
}

function mapPageSectionToHomeSection(
  section: PageSection,
  enabledSectionMap: Record<string, boolean>,
): Exclude<HomePageSectionKey, "culture-intro"> | null {
  switch (section.section_key) {
    case "hero":
      return "hero";
    case "performance-spotlight":
      return "live-proof";
    case "brand-intro":
    case "value-pillars":
      return enabledSectionMap["brand-intro"] || enabledSectionMap["value-pillars"] ? "team-story" : null;
    case "featured-articles":
    case "milestones":
      return enabledSectionMap["featured-articles"] || enabledSectionMap["milestones"]
        ? "curated-content"
        : null;
    case "contact-cta":
      return "closing-cta";
    default:
      return null;
  }
}

function normalizePhone(phone: string) {
  return phone.replace(/[^\d+]/g, "");
}

function toCuratedMediaKind(mediaType: string): CuratedMediaItem["kind"] {
  if (mediaType === "video") {
    return "video";
  }

  if (mediaType === "document") {
    return "document";
  }

  if (mediaType === "audio") {
    return "audio";
  }

  return "image";
}

function toHomeVisual(item: MediaAsset | null | undefined): HomeVisual | null {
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

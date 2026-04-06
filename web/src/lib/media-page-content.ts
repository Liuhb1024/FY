import type { MediaAsset, PageData } from "./api";
import { getLocalizedPageText } from "./metadata";
import { getPortalCopy } from "./portal-copy";
import {
  getKeyValueItemsPropForLocale,
  getSectionProps,
  getStringPropForLocale,
} from "./page-sections";
import type { SiteLocale } from "./site-locale";
import { getLocalePrefix, isEnglishLocale, toRouteLocale } from "./site-locale";

const defaultMediaSignals = {
  zh_CN: [
    { label: "素材库", value: "已接入" },
    { label: "视觉层", value: "信任资产" },
    { label: "资料包", value: "可持续补齐" },
  ],
  en_US: [
    { label: "COS", value: "Live" },
    { label: "Visuals", value: "Trust Asset" },
    { label: "Press Kit", value: "Ready Flow" },
  ],
} as const;

const mediaTypeLabels = {
  zh_CN: {
    all: "全部素材",
    image: "图片",
    video: "视频",
    document: "文档",
    audio: "音频",
  },
  en_US: {
    all: "All assets",
    image: "Images",
    video: "Video",
    document: "Documents",
    audio: "Audio",
  },
} as const;

export type MediaVisualCard = {
  id: string;
  kind: "image" | "video";
  title: string;
  url: string | null;
  body: string;
  label: string;
};

export type MediaDocumentCard = {
  id: number;
  label: string;
  title: string;
  body: string;
  href: string | null;
  ctaLabel: string;
  meta: string;
};

export type MediaPageContentModel = {
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    summary: string;
    asideLabel: string;
    asideValue: string;
    asideBody: string;
    collage: MediaVisualCard[];
  };
  curation: {
    eyebrow: string;
    headline: string;
    body: string;
    signals: Array<{ label: string; value: string }>;
    featured: MediaVisualCard | null;
    grid: MediaVisualCard[];
  };
  filters: {
    active: string;
    items: Array<{ value: string; label: string; href: string; active: boolean }>;
  };
  library: {
    eyebrow: string;
    headline: string;
    countLabel: string;
    items: MediaVisualCard[];
    emptyTitle: string;
    emptyBody: string;
  };
  documents: {
    eyebrow: string;
    headline: string;
    body: string;
    countLabel: string;
    items: MediaDocumentCard[];
    emptyTitle: string;
    emptyBody: string;
    footerNote: string;
  };
  closing: {
    kicker: string;
    headline: string;
    body: string;
    primaryHref: string;
    primaryLabel: string;
    secondaryHref: string;
    secondaryLabel: string;
  };
};

function formatSize(bytes: number) {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  if (bytes >= 1024) {
    return `${Math.round(bytes / 1024)} KB`;
  }

  return `${bytes} B`;
}

function toVisualCard(
  item: MediaAsset,
  body: string,
  label: string,
): MediaVisualCard {
  return {
    id: String(item.id),
    kind: item.media_type === "video" ? "video" : "image",
    title: item.original_name,
    url: item.public_url,
    body,
    label,
  };
}

export function buildMediaPageContentModel(args: {
  locale: SiteLocale;
  page: PageData | null;
  media: MediaAsset[];
  activeType: string;
}): MediaPageContentModel {
  const { activeType, locale, media, page } = args;
  const copy = getPortalCopy(locale).media;
  const sectionLocale = toRouteLocale(locale);
  const localePrefix = getLocalePrefix(locale);
  const isEnglish = isEnglishLocale(locale);

  const heroProps = getSectionProps(page, "media-hero");
  const distributionProps = getSectionProps(page, "media-distribution");
  const visualsProps = getSectionProps(page, "media-visuals");
  const documentsProps = getSectionProps(page, "media-documents");
  const ctaProps = getSectionProps(page, "media-cta");

  const filteredMedia =
    activeType === "all" ? media : media.filter((item) => item.media_type === activeType);
  const visualMedia = filteredMedia.filter((item) => item.media_type === "image" || item.media_type === "video");
  const documentMedia = filteredMedia.filter((item) => item.media_type === "document" || item.media_type === "audio");

  const featuredVisual = visualMedia[0] ?? null;
  const supportVisuals = visualMedia.slice(1, 5);

  return {
    hero: {
      kicker: getStringPropForLocale(heroProps, "kicker", copy.heroKicker, sectionLocale),
      headline: isEnglish
        ? getLocalizedPageText(page, "title", locale, "Media Library")
        : page?.title ?? "风采媒体",
      subtitle: getStringPropForLocale(
        heroProps,
        "subheadline",
        isEnglish
          ? "A visual hall for public-facing impact, plus a practical distribution point for media and partners."
          : page?.subtitle ?? "这里既是对外展示风采的影像展厅，也是媒体、学校和合作方可继续索取资料的传播入口。",
        sectionLocale,
      ),
      summary: getStringPropForLocale(
        heroProps,
        "summary",
        isEnglish ? getLocalizedPageText(page, "summary", locale, copy.heroSummary) : page?.summary ?? copy.heroSummary,
        sectionLocale,
      ),
      asideLabel: getStringPropForLocale(heroProps, "aside_label", copy.assetsReady, sectionLocale),
      asideValue: getStringPropForLocale(heroProps, "aside_value", String(media.length), sectionLocale),
      asideBody: getStringPropForLocale(heroProps, "aside_description", copy.heroAsideBody, sectionLocale),
      collage: visualMedia.slice(0, 3).map((item, index) =>
        toVisualCard(
          item,
          index === 0 ? copy.leadVisualBody : item.media_type === "video" ? copy.supportVideoBody : copy.supportImageBody,
          index === 0 ? copy.featuredVisualLabel : copy.supportLabel,
        ),
      ),
    },
    curation: {
      eyebrow: copy.distributionKicker,
      headline: getStringPropForLocale(distributionProps, "headline", copy.distributionHeadline, sectionLocale),
      body: getStringPropForLocale(distributionProps, "body", copy.distributionBody, sectionLocale),
      signals: getKeyValueItemsPropForLocale(distributionProps, "signals", [...defaultMediaSignals[locale]], sectionLocale),
      featured: featuredVisual
        ? toVisualCard(featuredVisual, copy.leadVisualBody, copy.featuredVisualLabel)
        : null,
      grid: supportVisuals.map((item) =>
        toVisualCard(item, item.media_type === "video" ? copy.supportVideoBody : copy.supportImageBody, copy.supportLabel),
      ),
    },
    filters: {
      active: activeType,
      items: Object.entries(mediaTypeLabels[locale]).map(([value, label]) => ({
        value,
        label,
        href: value === "all" ? `${localePrefix}/media` : `${localePrefix}/media?type=${value}`,
        active: activeType === value,
      })),
    },
    library: {
      eyebrow: copy.visualAssetsKicker,
      headline: getStringPropForLocale(visualsProps, "headline", copy.visualsHeadline, sectionLocale),
      countLabel: `${visualMedia.length} ${copy.assetsUnit}`,
      items: visualMedia.map((item) =>
        toVisualCard(
          item,
          item.storage_provider === "cos" ? copy.storageCos : copy.storageLocal,
          item.media_type,
        ),
      ),
      emptyTitle: copy.libraryPendingTitle,
      emptyBody: copy.libraryPendingBody,
    },
    documents: {
      eyebrow: copy.pressKitKicker,
      headline: getStringPropForLocale(documentsProps, "headline", copy.documentsHeadline, sectionLocale),
      body: getStringPropForLocale(
        documentsProps,
        "body",
        isEnglish
          ? "Downloadable materials belong to the support layer. They should not overpower the visuals, but they do need to be easy to find for media, schools and partner teams."
          : "资料下载区更像媒体支持与合作准备区，不应该抢走前面影像内容的视觉节奏，但必须让需要资料的人足够快地拿到入口。",
        sectionLocale,
      ),
      countLabel: `${documentMedia.length} ${copy.filesUnit}`,
      items: documentMedia.map((item) => ({
        id: item.id,
        label: item.media_type,
        title: item.original_name,
        body: copy.documentUsageBody,
        href: item.public_url,
        ctaLabel: item.public_url ? copy.openAsset : copy.internalOnly,
        meta: formatSize(item.size_bytes),
      })),
      emptyTitle: copy.pressPendingTitle,
      emptyBody: copy.pressPendingBody,
      footerNote: getStringPropForLocale(documentsProps, "buttonLabel", copy.footerNote, sectionLocale),
    },
    closing: {
      kicker: copy.nextStepKicker,
      headline: getStringPropForLocale(ctaProps, "headline", copy.nextStepHeadline, sectionLocale),
      body: getStringPropForLocale(ctaProps, "body", copy.nextStepBody, sectionLocale),
      primaryHref: getStringPropForLocale(ctaProps, "primary_href", `${localePrefix}/contact`, sectionLocale),
      primaryLabel: getStringPropForLocale(ctaProps, "primary_label", copy.primaryCta, sectionLocale),
      secondaryHref: getStringPropForLocale(ctaProps, "secondary_href", `${localePrefix}/news`, sectionLocale),
      secondaryLabel: getStringPropForLocale(ctaProps, "secondary_label", copy.secondaryCta, sectionLocale),
    },
  };
}

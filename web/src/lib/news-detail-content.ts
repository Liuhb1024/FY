import type { ArticleData } from "./api";
import {
  getEnglishDisplayText,
  estimateReadingMinutes,
  getLocalizedArticleText,
  getLocalizedCategoryName,
  getLocalizedTagName,
} from "./content";
import { getPortalCopy } from "./portal-copy";
import type { SiteLocale } from "./site-locale";
import { getLocalePrefix, isEnglishLocale } from "./site-locale";

export type NewsDetailActionLink = {
  href: string;
  label: string;
  openInNewTab?: boolean;
  variant: "primary" | "secondary";
};

export type RelatedArticleCard = {
  href: string;
  category: string;
  readingTime: string;
  summary: string;
  title: string;
};

export type NewsDetailContentModel = {
  banner: {
    author: string;
    badge: string;
    category: string;
  };
  body: {
    html: string;
    kicker: string;
    meta: string[];
    summary: string;
    title: string;
  };
  rail: {
    categoryTrackBody: string;
    categoryTrackEyebrow: string;
    categoryTrackTitle: string;
    related: RelatedArticleCard[];
    relatedEmptyBody: string;
    relatedEmptyLabel: string;
    relatedEmptyTitle: string;
    relatedEyebrow: string;
    relatedHeading: string;
  };
  supplemental: {
    nextSteps: NewsDetailActionLink[];
    nextStepsEyebrow: string;
    tags: string[];
    tagsEyebrow: string;
    tagsHeading: string;
  };
};

type BuildNewsDetailContentModelParams = {
  article: ArticleData;
  locale: SiteLocale;
  relatedArticles: ArticleData[];
};

function formatPublishedDate(publishedAt: string | null, isEnglish: boolean) {
  if (!publishedAt) {
    return isEnglish ? "Date to be confirmed" : "待发布";
  }

  return new Date(publishedAt).toLocaleDateString(isEnglish ? "en-US" : "zh-CN");
}

function getArticleTitle(article: ArticleData, locale: SiteLocale, isEnglish: boolean) {
  if (!isEnglish) {
    return article.title;
  }

  return getEnglishDisplayText(
    getLocalizedArticleText(article, "title", locale),
    "English article version in preparation",
  );
}

function getArticleSummary(article: ArticleData, locale: SiteLocale, isEnglish: boolean) {
  if (!isEnglish) {
    return article.summary ?? "当前文章摘要待补充。";
  }

  return getEnglishDisplayText(
    getLocalizedArticleText(article, "summary", locale),
    "English summary will appear here once published.",
  );
}

function getArticleHtml(article: ArticleData, locale: SiteLocale, isEnglish: boolean) {
  if (!isEnglish) {
    return article.content;
  }

  return getEnglishDisplayText(
    getLocalizedArticleText(article, "content", locale),
    "<p>The English article version is being prepared. Please check back after the translation is published.</p>",
  );
}

function getAuthorName(article: ArticleData, isEnglish: boolean) {
  return isEnglish
    ? getEnglishDisplayText(article.author_name, "Fengyun Yingge")
    : article.author_name ?? "风云英歌队";
}

function getCategoryName(
  article: ArticleData,
  locale: SiteLocale,
  isEnglish: boolean,
  fallback: string,
) {
  return isEnglish
    ? getLocalizedCategoryName(article.category, locale, fallback)
    : article.category?.name ?? fallback;
}

function buildRelatedCard(
  article: ArticleData,
  locale: SiteLocale,
  localePrefix: string,
  isEnglish: boolean,
): RelatedArticleCard {
  const summary = isEnglish
    ? getEnglishDisplayText(
        getLocalizedArticleText(article, "summary", locale),
        "Continue with related reading.",
      )
    : article.summary ?? "继续阅读相关文章。";
  const readingBase = isEnglish
    ? getLocalizedArticleText(article, "content", locale) || summary
    : article.content;

  return {
    href: `${localePrefix}/news/${article.slug}` || `/news/${article.slug}`,
    category: getCategoryName(article, locale, isEnglish, isEnglish ? "Content" : "内容"),
    readingTime: `${estimateReadingMinutes(readingBase)} ${isEnglish ? "min read" : "分钟阅读"}`,
    summary,
    title: getArticleTitle(article, locale, isEnglish),
  };
}

export function buildNewsDetailContentModel({
  article,
  locale,
  relatedArticles,
}: BuildNewsDetailContentModelParams): NewsDetailContentModel {
  const isEnglish = isEnglishLocale(locale);
  const localePrefix = getLocalePrefix(locale);
  const copy = getPortalCopy(locale).newsDetail;
  const html = getArticleHtml(article, locale, isEnglish);
  const author = getAuthorName(article, isEnglish);
  const articleCategory = getCategoryName(
    article,
    locale,
    isEnglish,
    isEnglish ? "Official" : "官方发布",
  );

  return {
    banner: {
      author,
      badge: article.is_featured
        ? isEnglish
          ? "Featured Story"
          : "精选内容"
        : isEnglish
          ? "Story Detail"
          : "内容详情",
      category: getCategoryName(article, locale, isEnglish, "Editorial"),
    },
    body: {
      html,
      kicker: copy.editorialKicker,
      meta: [
        articleCategory,
        author,
        formatPublishedDate(article.published_at, isEnglish),
        `${estimateReadingMinutes(html)} ${isEnglish ? "min read" : "分钟阅读"}`,
      ],
      summary: getArticleSummary(article, locale, isEnglish),
      title: getArticleTitle(article, locale, isEnglish),
    },
    rail: {
      categoryTrackBody: copy.categoryTrackBody,
      categoryTrackEyebrow: copy.categoryTrack,
      categoryTrackTitle: getCategoryName(
        article,
        locale,
        isEnglish,
        isEnglish ? "Content track" : "内容延展",
      ),
      related: relatedArticles.slice(0, 3).map((item) => buildRelatedCard(item, locale, localePrefix, isEnglish)),
      relatedEmptyBody: copy.relatedEmptyBody,
      relatedEmptyLabel: copy.relatedLabel,
      relatedEmptyTitle: copy.relatedEmptyTitle,
      relatedEyebrow: copy.relatedReads,
      relatedHeading: copy.relatedHeading,
    },
    supplemental: {
      nextSteps: [
        {
          href: `${localePrefix}/contact` || "/contact",
          label: copy.startInquiry,
          variant: "primary",
        },
        {
          href: `${localePrefix}/news` || "/news",
          label: copy.backToNewsroom,
          variant: "secondary",
        },
        ...(article.source_url
          ? [
              {
                href: article.source_url,
                label: copy.viewSource,
                openInNewTab: true,
                variant: "secondary" as const,
              },
            ]
          : []),
      ],
      nextStepsEyebrow: isEnglish ? "Next Step" : "下一步",
      tags: article.tags.map((tag) => (isEnglish ? getLocalizedTagName(tag, locale) : tag.name)),
      tagsEyebrow: copy.topicTags,
      tagsHeading: copy.themesHeading,
    },
  };
}

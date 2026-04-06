import type { ArticleData, PageData } from "./api";
import {
  estimateReadingMinutes,
  getEnglishDisplayText,
  getLocalizedArticleText,
  getLocalizedCategoryName,
} from "./content";
import { getLocalizedPageText } from "./metadata";
import { getPortalCopy } from "./portal-copy";
import {
  getSectionProps,
  getStringArrayPropForLocale,
  getStringPropForLocale,
} from "./page-sections";
import type { SiteLocale } from "./site-locale";
import { getLocalePrefix, isEnglishLocale, toRouteLocale } from "./site-locale";

const defaultNewsroomSignals = {
  zh_CN: ["官方发布", "活动回顾", "文化解读", "媒体线索", "持续更新"],
  en_US: [
    "Official release",
    "Performance recap",
    "Culture interpretation",
    "Media clues",
    "Long-term updates",
  ],
} as const;

const categoryPresentationMap = {
  zh_CN: {
    performance: {
      label: "演出回顾",
      listingHeadline: "这里承接最能证明现场张力与执行力的演出内容。",
      listingBody:
        "从旧活动页进入的内容现在统一并入动态中心。这里优先展示演出回顾、活动纪实和案例记录，让合作方用一条内容线完成判断。",
      emptyTitle: "演出回顾入口已经就位，等待正式案例持续补充。",
      emptyBody: "后续只需要持续发布 performance 分类文章，就能让这条内容线承担原活动页的判断任务。",
    },
    news: {
      label: "新闻动态",
      listingHeadline: "官方发布和团队消息，会在这里持续输出。",
      listingBody: "这部分更偏向官方动态、团队更新和对外发布，用来维持品牌活跃度与信息同步。",
      emptyTitle: "新闻动态入口已经建立，等待后续官方内容发布。",
      emptyBody: "你可以在后台手工创作官方更新，或从公众号导入文章后校对发布。",
    },
    culture: {
      label: "文化内容",
      listingHeadline: "文化表达不单独游离，而是和品牌内容流一起沉淀。",
      listingBody: "文化解读、延伸阅读和当代表达内容都可以在这里持续累积，让动态中心不只是新闻流。",
      emptyTitle: "文化内容入口已经预留，等待延伸文章进入。",
      emptyBody: "后续发布 culture 分类内容后，这里会成为文化页之外的重要补充入口。",
    },
  },
  en_US: {
    performance: {
      label: "Performance Recap",
      listingHeadline: "Performance stories now live inside the same newsroom stream.",
      listingBody:
        "The old events-facing route now resolves into the unified newsroom. Performance recaps, field records and stage cases all stay in one editorial system.",
      emptyTitle: "The performance recap entry is ready for incoming field stories.",
      emptyBody: "Once more performance-category articles are published, this filtered stream becomes the main partner-facing proof line.",
    },
    news: {
      label: "Official Update",
      listingHeadline: "Official updates and team signals keep the newsroom alive.",
      listingBody: "This slice is best for official announcements, campaign notes and lightweight brand updates.",
      emptyTitle: "The official update stream is connected and waiting for new releases.",
      emptyBody: "You can create stories manually in admin or import WeChat articles as drafts before publishing.",
    },
    culture: {
      label: "Culture Story",
      listingHeadline: "Cultural interpretation also belongs inside the newsroom flow.",
      listingBody: "Culture stories, interpretation pieces and reading extensions should accumulate here alongside brand updates.",
      emptyTitle: "The culture story stream is ready for more editorial content.",
      emptyBody: "As more culture-category stories are published, this becomes a secondary reading layer beyond the culture page.",
    },
  },
} as const;

type KnownCategorySlug = keyof (typeof categoryPresentationMap)["zh_CN"];

export type CategoryChip = {
  href: string;
  isActive: boolean;
  label: string;
  slug: string;
};

export type NewsCard = {
  author: string;
  badge: string;
  categoryLabel: string;
  ctaLabel: string;
  href: string;
  id: number;
  readingTime: string;
  summary: string;
  thumbnailLabel: string;
  title: string;
};

export type NewsListItem = NewsCard;

export type NewsPageContentModel = {
  hero: {
    currentFeedBody: string;
    currentFeedLabel: string;
    currentFeedValue: string;
    headline: string;
    kicker: string;
    signals: string[];
    signalsAria: string;
    summary: string;
  };
  featureArea: {
    lead: NewsCard;
    secondary: [NewsCard | null, NewsCard | null];
  };
  browseArea: {
    body: string;
    emptyBody: string;
    emptyTitle: string;
    feature: NewsCard | null;
    headline: string;
    kicker: string;
    listItems: NewsListItem[];
  };
  categoryFilter: {
    active: string;
    items: CategoryChip[];
  };
  closing: {
    body: string;
    eyebrow: string;
    headline: string;
    primaryHref: string;
    primaryLabel: string;
    secondaryHref: string;
    secondaryLabel: string;
  };
};

function buildHref(localePrefix: string, path: string) {
  return `${localePrefix}${path}` || path;
}

function sortByPublishedAtDesc(left: ArticleData, right: ArticleData) {
  const leftValue = left.published_at ? Date.parse(left.published_at) : 0;
  const rightValue = right.published_at ? Date.parse(right.published_at) : 0;
  return rightValue - leftValue;
}

function getCategoryPresentation(locale: SiteLocale, slug: string | null | undefined) {
  if (!slug) {
    return null;
  }

  return categoryPresentationMap[locale][slug as KnownCategorySlug] ?? null;
}

function getArticleTitle(article: ArticleData, locale: SiteLocale) {
  if (isEnglishLocale(locale)) {
    return getEnglishDisplayText(
      getLocalizedArticleText(article, "title", locale),
      "English article version in preparation",
    );
  }

  return article.title;
}

function getArticleSummary(article: ArticleData, locale: SiteLocale) {
  if (isEnglishLocale(locale)) {
    return getEnglishDisplayText(
      getLocalizedArticleText(article, "summary", locale),
      "English summary will appear here once published.",
    );
  }

  return article.summary ?? "当前文章摘要尚未填写。后续会在后台内容模块补齐。";
}

function getArticleAuthor(article: ArticleData, locale: SiteLocale) {
  if (isEnglishLocale(locale)) {
    return getEnglishDisplayText(article.author_name, "Fengyun Yingge");
  }

  return article.author_name ?? "风云英歌队";
}

function getArticleReadingTime(article: ArticleData, locale: SiteLocale) {
  const isEnglish = isEnglishLocale(locale);
  const readingSource = isEnglish
    ? getLocalizedArticleText(article, "content", locale) ||
      getLocalizedArticleText(article, "summary", locale) ||
      ""
    : article.content || article.summary || "";

  const minutes = estimateReadingMinutes(readingSource);
  return `${minutes} ${isEnglish ? "min read" : "分钟阅读"}`;
}

function getCategoryLabel(article: ArticleData, locale: SiteLocale) {
  const presentation = getCategoryPresentation(locale, article.category?.slug);
  if (presentation) {
    return presentation.label;
  }

  return isEnglishLocale(locale)
    ? getLocalizedCategoryName(article.category, locale, "Official")
    : article.category?.name ?? "官方发布";
}

function buildCard(
  article: ArticleData,
  locale: SiteLocale,
  localePrefix: string,
  ctaLabel: string,
  badge: string,
): NewsCard {
  const categoryLabel = getCategoryLabel(article, locale);

  return {
    author: getArticleAuthor(article, locale),
    badge,
    categoryLabel,
    ctaLabel,
    href: buildHref(localePrefix, `/news/${article.slug}`),
    id: article.id,
    readingTime: getArticleReadingTime(article, locale),
    summary: getArticleSummary(article, locale),
    thumbnailLabel: categoryLabel,
    title: getArticleTitle(article, locale),
  };
}

function buildFallbackLead(locale: SiteLocale, localePrefix: string, ctaLabel: string): NewsCard {
  return {
    author: isEnglishLocale(locale) ? "Fengyun Yingge" : "风云英歌队",
    badge: isEnglishLocale(locale) ? "Editorial" : "编辑精选",
    categoryLabel: isEnglishLocale(locale) ? "Official Update" : "新闻动态",
    ctaLabel,
    href: buildHref(localePrefix, "/news"),
    id: 0,
    readingTime: isEnglishLocale(locale) ? "1 min read" : "1 分钟阅读",
    summary: isEnglishLocale(locale)
      ? "The newsroom is ready for the next story."
      : "动态中心已经准备好，等待下一条正式内容。",
    thumbnailLabel: isEnglishLocale(locale) ? "News" : "动态",
    title: isEnglishLocale(locale) ? "Editorial stream ready" : "动态内容流已就位",
  };
}

export function buildNewsPageContentModel({
  activeCategory,
  articles,
  locale,
  page,
}: {
  activeCategory: string;
  articles: ArticleData[];
  locale: SiteLocale;
  page: PageData | null;
}): NewsPageContentModel {
  const isEnglish = isEnglishLocale(locale);
  const sectionLocale = toRouteLocale(locale);
  const localePrefix = getLocalePrefix(locale);
  const copy = getPortalCopy(locale).news;

  const heroProps = getSectionProps(page, "news-hero");
  const signalsProps = getSectionProps(page, "news-signals");
  const curationProps = getSectionProps(page, "news-curation");
  const ctaProps = getSectionProps(page, "news-cta");

  const filteredArticles =
    activeCategory === "all"
      ? articles
      : articles.filter((article) => article.category?.slug === activeCategory);
  const featureSource = filteredArticles.length > 0 ? filteredArticles : articles;
  const activeCategoryPresentation =
    activeCategory === "all" ? null : getCategoryPresentation(locale, activeCategory);

  const leadArticle =
    featureSource.find((article) => article.is_featured) ??
    featureSource[0] ??
    articles.find((article) => article.is_featured) ??
    articles[0] ??
    null;
  const secondaryArticles = featureSource
    .filter((article) => article.id !== leadArticle?.id)
    .slice(0, 2);

  const browseArticles = [...filteredArticles].sort(sortByPublishedAtDesc);
  const browseFeatureArticle = browseArticles[0] ?? null;
  const browseListArticles = browseArticles.slice(1);

  const allCategoryItems = Array.from(
    new Map(
      articles
        .filter((article) => article.category)
        .map((article) => [article.category!.slug, article.category!]),
    ).values(),
  );

  const featuredBadge = copy.featuredBadge;
  const latestBadge = copy.latestBadge;
  const readDetail = copy.readDetail;
  const readArticle = copy.readArticle;

  return {
    hero: {
      currentFeedBody: getStringPropForLocale(
        heroProps,
        "aside_description",
        copy.currentFeedBody,
        sectionLocale,
      ),
      currentFeedLabel: getStringPropForLocale(
        heroProps,
        "aside_label",
        copy.currentFeed,
        sectionLocale,
      ),
      currentFeedValue: getStringPropForLocale(
        heroProps,
        "aside_value",
        String(filteredArticles.length),
        sectionLocale,
      ),
      headline: isEnglish
        ? getLocalizedPageText(page, "title", locale, "Newsroom")
        : page?.title ?? "动态中心",
      kicker: getStringPropForLocale(
        heroProps,
        "kicker",
        copy.heroKicker,
        sectionLocale,
      ),
      signals: getStringArrayPropForLocale(
        signalsProps,
        "signals",
        [...defaultNewsroomSignals[locale]],
        sectionLocale,
      ),
      signalsAria: copy.signalsAria,
      summary: getStringPropForLocale(
        heroProps,
        "summary",
        isEnglish
          ? getLocalizedPageText(page, "summary", locale, copy.heroSummary)
          : page?.summary ?? copy.heroSummary,
        sectionLocale,
      ),
    },
    featureArea: {
      lead: leadArticle
        ? buildCard(leadArticle, locale, localePrefix, readArticle, featuredBadge)
        : buildFallbackLead(locale, localePrefix, readArticle),
      secondary: [
        secondaryArticles[0]
          ? buildCard(
              secondaryArticles[0],
              locale,
              localePrefix,
              readDetail,
              secondaryArticles[0].is_featured ? featuredBadge : latestBadge,
            )
          : null,
        secondaryArticles[1]
          ? buildCard(
              secondaryArticles[1],
              locale,
              localePrefix,
              readDetail,
              secondaryArticles[1].is_featured ? featuredBadge : latestBadge,
            )
          : null,
      ],
    },
    browseArea: {
      body:
        activeCategoryPresentation?.listingBody ??
        getStringPropForLocale(
          curationProps,
          "listingBody",
          isEnglish
            ? "This page carries performance recaps, official updates and culture stories in one unified line so the brand feels active, visible and trustworthy."
            : "这里只承接最值得放上门户的动态、回顾和文化内容。分类筛选是为了帮助访客理解内容方向，而不是让页面看起来像数据库。",
          sectionLocale,
        ),
      emptyBody:
        activeCategoryPresentation?.emptyBody ??
        getStringPropForLocale(
          curationProps,
          "emptyBody",
          isEnglish
            ? "Once more stories are published in the admin system, this page becomes the English-facing editorial entry."
            : "你可以从后台手工创作文章，也可以输入公众号文章链接导入为待校对草稿。",
          sectionLocale,
        ),
      emptyTitle:
        activeCategoryPresentation?.emptyTitle ??
        getStringPropForLocale(
          curationProps,
          "emptyTitle",
          isEnglish
            ? "The newsroom is connected and waiting for more content."
            : "动态中心已经准备好，等待正式内容持续进入。",
          sectionLocale,
        ),
      feature: browseFeatureArticle
        ? buildCard(
            browseFeatureArticle,
            locale,
            localePrefix,
            readDetail,
            browseFeatureArticle.is_featured ? featuredBadge : latestBadge,
          )
        : null,
      headline:
        activeCategoryPresentation?.listingHeadline ??
        getStringPropForLocale(
          curationProps,
          "listingHeadline",
          isEnglish
            ? "The main browse area should still feel editorial."
            : "动态中心要像内容流，而不是通知栏。",
          sectionLocale,
        ),
      kicker: copy.contentFlow,
      listItems: browseListArticles.map((article) =>
        buildCard(
          article,
          locale,
          localePrefix,
          readDetail,
          article.is_featured ? featuredBadge : latestBadge,
        ),
      ),
    },
    categoryFilter: {
      active: activeCategory,
      items: [
        {
          href: buildHref(localePrefix, "/news"),
          isActive: activeCategory === "all",
          label: copy.allUpdates,
          slug: "all",
        },
        ...allCategoryItems.map((item) => ({
          href: buildHref(localePrefix, `/news?category=${item.slug}`),
          isActive: activeCategory === item.slug,
          label:
            getCategoryPresentation(locale, item.slug)?.label ??
            (isEnglish
              ? getLocalizedCategoryName(item, locale, item.name)
              : item.name),
          slug: item.slug,
        })),
      ],
    },
    closing: {
      body: getStringPropForLocale(
        ctaProps,
        "body",
        copy.nextStepBody,
        sectionLocale,
      ),
      eyebrow: copy.nextStepKicker,
      headline: getStringPropForLocale(
        ctaProps,
        "headline",
        copy.nextStepHeadline,
        sectionLocale,
      ),
      primaryHref: getStringPropForLocale(
        ctaProps,
        "primary_href",
        buildHref(localePrefix, "/contact"),
        sectionLocale,
      ),
      primaryLabel: getStringPropForLocale(
        ctaProps,
        "primary_label",
        copy.primaryCta,
        sectionLocale,
      ),
      secondaryHref: getStringPropForLocale(
        ctaProps,
        "secondary_href",
        buildHref(localePrefix, "/media"),
        sectionLocale,
      ),
      secondaryLabel: getStringPropForLocale(
        ctaProps,
        "secondary_label",
        copy.secondaryCta,
        sectionLocale,
      ),
    },
  };
}

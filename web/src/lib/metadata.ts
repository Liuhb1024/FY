import type { Metadata } from "next";

import type { ArticleData, PageData } from "./api";
import { getLocalizedRecordText } from "./locale-text";
import type { SiteLocale } from "./site-locale";

export const siteName = "风云英歌队";
export const siteDescription = "风云英歌队品牌官网与合作转化平台";
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "http://127.0.0.1:3000";

function resolveAlternateLanguages(pathname: string) {
  const bilingualRoutes = new Set([
    "/",
    "/about",
    "/culture",
    "/contact",
    "/contact/success",
    "/events",
    "/news",
    "/media",
    "/team",
  ]);

  if (pathname.startsWith("/news/")) {
    return {
      "zh-CN": `${siteUrl}${pathname}`,
      en: `${siteUrl}/en${pathname}`,
    };
  }

  if (pathname === "/en") {
    return {
      "zh-CN": `${siteUrl}/`,
      en: `${siteUrl}/en`,
    };
  }

  if (pathname.startsWith("/en/")) {
    if (pathname.startsWith("/en/news/")) {
      const zhPath = pathname.slice(3) || "/";
      return {
        "zh-CN": `${siteUrl}${zhPath}`,
        en: `${siteUrl}${pathname}`,
      };
    }

    const zhPath = pathname.slice(3) || "/";
    if (bilingualRoutes.has(zhPath)) {
      return {
        "zh-CN": `${siteUrl}${zhPath}`,
        en: `${siteUrl}${pathname}`,
      };
    }
  }

  if (bilingualRoutes.has(pathname)) {
    return {
      "zh-CN": `${siteUrl}${pathname}`,
      en: `${siteUrl}${pathname === "/" ? "/en" : `/en${pathname}`}`,
    };
  }

  return undefined;
}

function buildCanonicalAlternates(pathname: string) {
  return {
    canonical: `${siteUrl}${pathname}`,
    languages: resolveAlternateLanguages(pathname),
  };
}

function getKeywords(value: string | null | undefined) {
  return value?.split(",").map((item) => item.trim()).filter(Boolean);
}

function getLocalizedPageTitle(page: PageData | null, locale: SiteLocale) {
  if (locale === "en_US") {
    return page?.seo_title_en || page?.title_en || null;
  }

  return page?.seo_title || page?.title || null;
}

function getLocalizedPageDescription(page: PageData | null, locale: SiteLocale) {
  if (locale === "en_US") {
    return page?.seo_description_en || page?.summary_en || null;
  }

  return page?.seo_description || page?.summary || null;
}

function getLocalizedPageKeywords(page: PageData | null, locale: SiteLocale) {
  if (locale === "en_US") {
    return getKeywords(page?.seo_keywords_en);
  }

  return getKeywords(page?.seo_keywords);
}

export function buildPageMetadata(page: PageData | null, pathname: string): Metadata {
  const rawTitle = getLocalizedPageTitle(page, "zh_CN");
  const title = pathname === "/" && (!rawTitle || rawTitle === "首页") ? siteName : rawTitle || siteName;
  const description = getLocalizedPageDescription(page, "zh_CN") || siteDescription;
  const keywords = getLocalizedPageKeywords(page, "zh_CN");

  return {
    title,
    description,
    keywords,
    alternates: buildCanonicalAlternates(pathname),
    openGraph: {
      title,
      description,
      url: `${siteUrl}${pathname}`,
      siteName,
      locale: "zh_CN",
      type: "website",
    },
  };
}

export function buildLocalizedPageMetadata({
  fallbackDescription,
  fallbackTitle,
  locale,
  page,
  pathname,
}: {
  fallbackDescription: string;
  fallbackTitle: string;
  locale: SiteLocale;
  page: PageData | null;
  pathname: string;
}): Metadata {
  const title = getLocalizedPageTitle(page, locale) || fallbackTitle;
  const description = getLocalizedPageDescription(page, locale) || fallbackDescription;
  const keywords = getLocalizedPageKeywords(page, locale);

  return {
    title,
    description,
    keywords,
    alternates: buildCanonicalAlternates(pathname),
    openGraph: {
      title,
      description,
      url: `${siteUrl}${pathname}`,
      siteName,
      locale,
      type: "website",
    },
  };
}

export function getLocalizedPageText(
  page: PageData | null,
  field: "title" | "subtitle" | "summary",
  locale: SiteLocale,
  fallback: string,
) {
  if (locale === "en_US") {
    const englishKey = `${field}_en` as const;
    return (page?.[englishKey] as string | null | undefined) || fallback;
  }

  return (page?.[field] as string | null | undefined) || fallback;
}

export function buildArticleMetadata(article: ArticleData | null): Metadata {
  if (!article) {
    return {
      title: siteName,
      description: siteDescription,
    };
  }

  const pathname = `/news/${article.slug}`;
  const title = article.seo_title || article.title;
  const description = article.seo_description || article.summary || siteDescription;
  const keywords = article.seo_keywords?.split(",").map((item) => item.trim()).filter(Boolean);

  return {
    title,
    description,
    keywords,
    alternates: buildCanonicalAlternates(pathname),
    openGraph: {
      title,
      description,
      url: `${siteUrl}${pathname}`,
      siteName,
      locale: "zh_CN",
      type: "article",
    },
  };
}

export function buildLocalizedArticleMetadata(
  article: ArticleData | null,
  locale: SiteLocale,
): Metadata {
  if (!article) {
    return {
      title: siteName,
      description: siteDescription,
    };
  }

  const pathname = locale === "en_US" ? `/en/news/${article.slug}` : `/news/${article.slug}`;
  const title =
    locale === "en_US"
      ? article.seo_title_en || article.title_en || "Newsroom | Fengyun Yingge"
      : article.seo_title || article.title;
  const description =
    locale === "en_US"
      ? article.seo_description_en || article.summary_en || siteDescription
      : article.seo_description || article.summary || siteDescription;
  const keywords =
    locale === "en_US"
      ? getKeywords(article.seo_keywords_en || article.seo_keywords)
      : getKeywords(article.seo_keywords);

  return {
    title,
    description,
    keywords,
    alternates: buildCanonicalAlternates(pathname),
    openGraph: {
      title,
      description,
      url: `${siteUrl}${pathname}`,
      siteName,
      locale,
      type: "article",
    },
  };
}

export function buildStaticMetadata({
  description,
  locale,
  pathname,
  title,
}: {
  description: string;
  locale: SiteLocale;
  pathname: string;
  title: string;
}): Metadata {
  return {
    title,
    description,
    alternates: buildCanonicalAlternates(pathname),
    openGraph: {
      title,
      description,
      url: `${siteUrl}${pathname}`,
      siteName,
      locale,
      type: "website",
    },
  };
}

export function buildOrganizationSchema(
  contact: Record<string, string>,
  social: Record<string, string>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteName,
    url: siteUrl,
    description: siteDescription,
    telephone: contact.service_phone || undefined,
    email: contact.service_email || undefined,
    address: contact.service_address || undefined,
    sameAs: [
      social.douyin_url,
      social.xiaohongshu_url,
      social.wechat_channel_url,
    ].filter(Boolean),
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    url: siteUrl,
    description: siteDescription,
    inLanguage: ["zh-CN", "en"],
  };
}

export function buildArticleSchema(article: ArticleData) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary || siteDescription,
    author: {
      "@type": "Organization",
      name: article.author_name || siteName,
    },
    publisher: {
      "@type": "Organization",
      name: siteName,
      url: siteUrl,
    },
    mainEntityOfPage: `${siteUrl}/news/${article.slug}`,
    articleSection: article.category?.name || undefined,
    keywords: article.tags.map((tag) => tag.name),
    datePublished: article.published_at || undefined,
    dateModified: article.published_at || undefined,
  };
}

export function buildLocalizedArticleSchema(article: ArticleData, locale: "zh_CN" | "en_US") {
  const title =
    locale === "en_US" ? article.title_en || "English article version in preparation" : article.title;
  const description =
    locale === "en_US"
      ? article.summary_en || siteDescription
      : article.summary || siteDescription;
  const authorName =
    locale === "en_US"
      ? article.author_name && !/[\u4e00-\u9fff]/.test(article.author_name)
        ? article.author_name
        : "Fengyun Yingge"
      : article.author_name || siteName;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    author: {
      "@type": "Organization",
      name: authorName,
    },
    publisher: {
      "@type": "Organization",
      name: siteName,
      url: siteUrl,
    },
    mainEntityOfPage: `${siteUrl}${locale === "en_US" ? "/en" : ""}/news/${article.slug}`,
    articleSection:
      locale === "en_US"
        ? article.category?.name_en || "Newsroom"
        : article.category?.name || undefined,
    keywords: article.tags.map((tag) => (locale === "en_US" ? tag.name_en || "Topic" : tag.name)),
    datePublished: article.published_at || undefined,
    dateModified: article.published_at || undefined,
  };
}

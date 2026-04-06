import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArticleProgress } from "../../components/article-progress";
import { getArticle, getArticles } from "../../lib/api";
import { buildNewsDetailContentModel } from "../../lib/news-detail-content";
import {
  buildArticleMetadata,
  buildArticleSchema,
  buildLocalizedArticleMetadata,
  buildLocalizedArticleSchema,
  buildStaticMetadata,
} from "../../lib/metadata";
import type { SiteLocale } from "../../lib/site-locale";
import { isEnglishLocale } from "../../lib/site-locale";
import { NewsArticleLayout } from "./news/article-layout";

export async function getNewsDetailPageMetadata(
  slug: string,
  locale: SiteLocale,
): Promise<Metadata> {
  const article = await getArticle(slug);

  if (!article) {
    return buildStaticMetadata({
      title: isEnglishLocale(locale) ? "Newsroom" : "动态中心",
      description: isEnglishLocale(locale)
        ? "Editorial content from Fengyun Yingge."
        : "风云英歌队的内容动态。",
      pathname: isEnglishLocale(locale) ? "/en/news" : "/news",
      locale,
    });
  }

  return isEnglishLocale(locale)
    ? buildLocalizedArticleMetadata(article, locale)
    : buildArticleMetadata(article);
}

export async function NewsDetailPortalPage({
  locale,
  slug,
}: {
  locale: SiteLocale;
  slug: string;
}) {
  const isEnglish = isEnglishLocale(locale);
  const article = await getArticle(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = article.category?.slug
    ? (await getArticles({ categorySlug: article.category.slug, limit: 4 })).filter(
        (item) => item.slug !== article.slug,
      )
    : [];
  const model = buildNewsDetailContentModel({
    article,
    locale,
    relatedArticles,
  });
  const schemaJson = JSON.stringify(
    isEnglish ? buildLocalizedArticleSchema(article, locale) : buildArticleSchema(article),
  );

  return (
    <>
      <ArticleProgress />
      <NewsArticleLayout model={model} schemaJson={schemaJson} />
    </>
  );
}

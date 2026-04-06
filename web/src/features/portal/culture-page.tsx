import type { Metadata } from "next";

import { getArticles, getFeaturedMedia, getPage } from "../../lib/api";
import { buildCulturePageContentModel } from "../../lib/culture-page-content";
import { buildLocalizedPageMetadata, buildPageMetadata } from "../../lib/metadata";
import { getNumberProp } from "../../lib/page-sections";
import type { SiteLocale } from "../../lib/site-locale";
import { isEnglishLocale } from "../../lib/site-locale";
import { CultureNarrativePage } from "./culture/culture-narrative-page";

export async function getCulturePageMetadata(locale: SiteLocale): Promise<Metadata> {
  const page = await getPage("culture");
  if (isEnglishLocale(locale)) {
    return buildLocalizedPageMetadata({
      page,
      pathname: "/en/culture",
      locale,
      fallbackTitle: "Yingge Culture",
      fallbackDescription:
        "This page explains what Yingge is, why it matters and why it still carries force today.",
    });
  }
  return buildPageMetadata(page, "/culture");
}

export async function CulturePortalPage({ locale }: { locale: SiteLocale }) {
  const page = await getPage("culture");
  const articleProps =
    page?.sections.find((section) => section.section_key === "culture-articles" && section.is_enabled)?.props_json ??
    null;

  const articleLimit = getNumberProp(articleProps, "limit", 4);
  const articleCategory = typeof articleProps?.categorySlug === "string" ? articleProps.categorySlug : "culture";

  const [articles, media] = await Promise.all([
    getArticles({ categorySlug: articleCategory, limit: articleLimit }),
    getFeaturedMedia(),
  ]);

  const model = buildCulturePageContentModel({
    locale,
    page,
    articles,
    media,
  });

  return <CultureNarrativePage locale={locale} model={model} />;
}

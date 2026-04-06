import type { Metadata } from "next";

import { getFeaturedMedia, getPage } from "../../lib/api";
import { buildLocalizedPageMetadata, buildPageMetadata } from "../../lib/metadata";
import { buildMediaPageContentModel } from "../../lib/media-page-content";
import type { SiteLocale } from "../../lib/site-locale";
import { isEnglishLocale } from "../../lib/site-locale";
import { MediaCollageHero } from "./media/media-collage-hero";
import { MediaCurationLayout } from "./media/media-curation-layout";

export async function getMediaPageMetadata(locale: SiteLocale): Promise<Metadata> {
  const page = await getPage("gallery");

  if (isEnglishLocale(locale)) {
    return buildLocalizedPageMetadata({
      page,
      pathname: "/en/media",
      locale,
      fallbackTitle: "Media Library",
      fallbackDescription: "Visual assets and downloadable materials for Fengyun Yingge.",
    });
  }

  return buildPageMetadata(page, "/media");
}

export async function MediaPortalPage({
  locale,
  searchParams,
}: {
  locale: SiteLocale;
  searchParams?: { type?: string };
}) {
  const activeType = searchParams?.type ?? "all";
  const [page, media] = await Promise.all([getPage("gallery"), getFeaturedMedia()]);
  const model = buildMediaPageContentModel({ locale, page, media, activeType });

  return (
    <main className="page-shell inner-page-shell media-editorial-page">
      <MediaCollageHero hero={model.hero} />
      <MediaCurationLayout model={model} />
    </main>
  );
}

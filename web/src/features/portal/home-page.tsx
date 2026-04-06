import type { Metadata } from "next";

import {
  getArticles,
  getFeaturedMedia,
  getHomePage,
  getMilestones,
  getSiteSettingsGroup,
} from "../../lib/api";
import {
  buildHomePageContentModel,
  getHomePageContentRequestConfig,
} from "../../lib/home-page-content";
import {
  buildLocalizedPageMetadata,
  buildPageMetadata,
} from "../../lib/metadata";
import { groupToRecord } from "../../lib/settings";
import type { SiteLocale } from "../../lib/site-locale";
import { isEnglishLocale } from "../../lib/site-locale";
import { HomePageSections } from "./home/home-page-sections";

export async function getHomePageMetadata(locale: SiteLocale): Promise<Metadata> {
  const page = await getHomePage();

  if (isEnglishLocale(locale)) {
    return buildLocalizedPageMetadata({
      page,
      pathname: "/en",
      locale,
      fallbackTitle: "Fengyun Yingge",
      fallbackDescription: "Official brand website and collaboration gateway for Fengyun Yingge.",
    });
  }

  return buildPageMetadata(page, "/");
}

export async function HomePortalPage({ locale }: { locale: SiteLocale }) {
  const page = await getHomePage();
  const requestConfig = getHomePageContentRequestConfig(page);

  const [articles, media, milestones, contactGroup] = await Promise.all([
    getArticles({
      featuredOnly: requestConfig.featuredOnly,
      limit: requestConfig.articleLimit,
    }),
    getFeaturedMedia(),
    getMilestones({
      highlightOnly: true,
      limit: requestConfig.milestoneLimit,
    }),
    getSiteSettingsGroup("contact"),
  ]);

  const model = buildHomePageContentModel({
    locale,
    page,
    articles,
    media,
    milestones,
    contact: groupToRecord(contactGroup),
  });

  return <HomePageSections locale={locale} model={model} />;
}

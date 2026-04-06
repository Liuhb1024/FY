import type { Metadata } from "next";

import { getMilestones, getPage } from "../../lib/api";
import { buildAboutPageContentModel } from "../../lib/about-page-content";
import {
  buildLocalizedPageMetadata,
  buildPageMetadata,
} from "../../lib/metadata";
import { getPortalCopy } from "../../lib/portal-copy";
import { getNumberProp } from "../../lib/page-sections";
import type { SiteLocale } from "../../lib/site-locale";
import { isEnglishLocale } from "../../lib/site-locale";
import { AboutNarrativePage } from "./about/about-narrative-page";

export async function getAboutPageMetadata(locale: SiteLocale): Promise<Metadata> {
  const page = await getPage("about");

  if (isEnglishLocale(locale)) {
    return buildLocalizedPageMetadata({
      page,
      pathname: "/en/about",
      locale,
      fallbackTitle: "About Fengyun",
      fallbackDescription:
        "This page is not a member roster. It is the brand explanation layer: who the team is, where it comes from, why it matters and why it deserves further attention.",
    });
  }

  return buildPageMetadata(page, "/about");
}

export async function AboutPortalPage({ locale }: { locale: SiteLocale }) {
  const page = await getPage("about");
  const milestoneProps = page?.sections.find((section) => section.section_key === "milestones" && section.is_enabled)?.props_json ?? null;

  const milestoneLimit = getNumberProp(milestoneProps, "limit", 6);
  const milestones = await getMilestones({
    highlightOnly: Boolean(milestoneProps?.highlightOnly ?? true),
    limit: milestoneLimit,
  });
  const model = buildAboutPageContentModel({ locale, page, milestones });

  return <AboutNarrativePage locale={locale} model={model} />;
}

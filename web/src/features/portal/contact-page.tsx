import type { Metadata } from "next";

import { getPage, getSiteSettingsGroup } from "../../lib/api";
import { buildLocalizedPageMetadata, buildPageMetadata } from "../../lib/metadata";
import { buildContactPageContentModel } from "../../lib/contact-page-content";
import type { SiteLocale } from "../../lib/site-locale";
import { isEnglishLocale } from "../../lib/site-locale";
import { ContactFormShell } from "./contact/contact-form-shell";
import { ContactIntroLayout } from "./contact/contact-intro-layout";

export async function getContactPageMetadata(locale: SiteLocale): Promise<Metadata> {
  const page = await getPage("contact");

  if (isEnglishLocale(locale)) {
    return buildLocalizedPageMetadata({
      page,
      pathname: "/en/contact",
      locale,
      fallbackTitle: "Contact & Cooperation",
      fallbackDescription:
        "If you are exploring performances, media interviews, brand partnerships or institutional collaboration, this is the clearest conversion page on the site.",
    });
  }

  return buildPageMetadata(page, "/contact");
}

export async function ContactPortalPage({ locale }: { locale: SiteLocale }) {
  const isEnglish = isEnglishLocale(locale);
  const [page, contactGroup, socialGroup] = await Promise.all([
    getPage("contact"),
    getSiteSettingsGroup("contact"),
    getSiteSettingsGroup("social"),
  ]);
  const model = buildContactPageContentModel({ locale, page, contactGroup, socialGroup });

  return (
    <main className="page-shell inner-page-shell contact-editorial-page">
      <ContactIntroLayout hero={model.hero} intro={model.intro} trust={model.trust} />
      <ContactFormShell form={model.form} locale={isEnglish ? "en" : "zh"} trust={model.trust} />
    </main>
  );
}

"use client";

import { usePathname } from "next/navigation";
import { Suspense, type ReactNode, useMemo } from "react";

import type { NavigationItem } from "../lib/api";
import { localizePath } from "../lib/localization";
import { getPortalCopy } from "../lib/portal-copy";
import { getLocaleFromPathname, isEnglishLocale } from "../lib/site-locale";
import { BackToTop } from "./back-to-top";
import { DocumentLanguage } from "./document-language";
import { PageVisitTracker } from "./page-visit-tracker";
import { SiteFooter, type SiteShellContact, type SiteShellSocial } from "./shell/site-footer";
import { SiteHeader, type SiteShellNavigationLink } from "./shell/site-header";

type SiteShellProps = {
  navigation: NavigationItem[];
  contact: SiteShellContact;
  social: SiteShellSocial;
  children: ReactNode;
};

function resolveNavigationHref(item: NavigationItem, isEnglish: boolean) {
  if (item.nav_type === "external") {
    return item.external_url ?? null;
  }

  if (item.nav_type === "anchor") {
    return item.anchor_target ?? null;
  }

  if (!item.path) {
    return null;
  }

  return isEnglish ? localizePath(item.path, "en") : item.path;
}

function normalizeNavigationItems(navigation: NavigationItem[], isEnglish: boolean): SiteShellNavigationLink[] {
  return navigation
    .filter((item) => item.is_visible)
    .map((item) => {
      const href = resolveNavigationHref(item, isEnglish);
      if (!href) {
        return null;
      }

      return {
        href,
        label: isEnglish ? item.title_en || item.title : item.title,
        openInNewTab: item.open_in_new_tab,
      };
    })
    .filter((item): item is SiteShellNavigationLink => item !== null);
}

export function SiteShell({ navigation, contact, social, children }: SiteShellProps) {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  const isEnglish = isEnglishLocale(locale);
  const copy = getPortalCopy(locale).shell;
  const activeNavigation = useMemo(
    () => normalizeNavigationItems(navigation, isEnglish),
    [isEnglish, navigation],
  );
  const alternateLanguagePath = useMemo(() => {
    return localizePath(pathname, isEnglish ? "zh" : "en");
  }, [isEnglish, pathname]);

  return (
    <>
      <Suspense fallback={null}>
        <PageVisitTracker />
      </Suspense>
      <DocumentLanguage />
      <BackToTop />
      <a className="skip-link" href="#main-content">
        {copy.skipLink}
      </a>
      <SiteHeader
        alternateLanguagePath={alternateLanguagePath}
        brandMark={copy.brandMark}
        closeMenuLabel={copy.closeMenu}
        currentPath={pathname}
        isEnglish={isEnglish}
        links={activeNavigation}
        mobileMenuEyebrow={copy.mobileMenuEyebrow}
        mobileNavigationLabel={copy.mobileNavigation}
        mobilePrimaryCta={copy.mobilePrimaryCta}
        primaryNavigationLabel={copy.primaryNavigation}
        switchLanguageLabel={copy.switchLanguage}
        toggleNavigationLabel={copy.toggleNavigation}
      />
      <main id="main-content">{children}</main>
      <SiteFooter
        contact={contact}
        emailFallback={copy.emailFallback}
        footerCopy={copy.footerCopy}
        footerPrimaryCta={copy.footerPrimaryCta}
        footerSecondaryCta={copy.footerSecondaryCta}
        footerTitle={copy.footerTitle}
        isEnglish={isEnglish}
        links={activeNavigation}
        phoneFallback={copy.phoneFallback}
        social={social}
      />
    </>
  );
}

export type SiteLocale = "zh_CN" | "en_US";
export type SiteRouteLocale = "zh" | "en";

export const DEFAULT_SITE_LOCALE: SiteLocale = "zh_CN";
export const ENGLISH_SITE_LOCALE: SiteLocale = "en_US";

export function isEnglishLocale(locale: SiteLocale) {
  return locale === ENGLISH_SITE_LOCALE;
}

export function toRouteLocale(locale: SiteLocale): SiteRouteLocale {
  return isEnglishLocale(locale) ? "en" : "zh";
}

export function getHtmlLang(locale: SiteLocale) {
  return isEnglishLocale(locale) ? "en" : "zh-CN";
}

export function getLocaleFromPathname(pathname: string): SiteLocale {
  return pathname === "/en" || pathname.startsWith("/en/") ? ENGLISH_SITE_LOCALE : DEFAULT_SITE_LOCALE;
}

export function getLocalePrefix(locale: SiteLocale) {
  return isEnglishLocale(locale) ? "/en" : "";
}

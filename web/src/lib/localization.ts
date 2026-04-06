import type { SiteRouteLocale } from "./site-locale";

const staticRouteMap: Record<string, string> = {
  "/": "/en",
  "/about": "/en/about",
  "/culture": "/en/culture",
  "/events": "/en/events",
  "/news": "/en/news",
  "/media": "/en/media",
  "/contact": "/en/contact",
  "/contact/success": "/en/contact/success",
  "/team": "/en/team",
};

function localizeDynamicNewsPath(pathname: string, locale: SiteRouteLocale) {
  if (locale === "en" && pathname.startsWith("/news/")) {
    return `/en${pathname}`;
  }

  if (locale === "zh" && pathname.startsWith("/en/news/")) {
    return pathname.replace(/^\/en/, "") || "/";
  }

  return null;
}

export function localizePath(pathname: string, locale: SiteRouteLocale) {
  const dynamicNewsPath = localizeDynamicNewsPath(pathname, locale);
  if (dynamicNewsPath) {
    return dynamicNewsPath;
  }

  if (locale === "en") {
    return staticRouteMap[pathname] ?? pathname;
  }

  const zhEntry = Object.entries(staticRouteMap).find(([, enPath]) => enPath === pathname);
  return zhEntry?.[0] ?? (pathname.replace(/^\/en/, "") || "/");
}

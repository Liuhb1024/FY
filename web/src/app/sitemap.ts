import type { MetadataRoute } from "next";

import { getArticles } from "../lib/api";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "http://127.0.0.1:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getArticles({ limit: 50 });
  const staticRoutes = [
    "",
    "/about",
    "/culture",
    "/news",
    "/media",
    "/events",
    "/contact",
    "/team",
    "/en",
    "/en/about",
    "/en/culture",
    "/en/contact",
    "/en/contact/success",
  ];

  const staticEntries = staticRoutes.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" as const : "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const articleEntries = articles.map((article) => ({
    url: `${siteUrl}/news/${article.slug}`,
    lastModified: article.published_at ? new Date(article.published_at) : new Date(),
    changeFrequency: "monthly" as const,
    priority: article.is_featured ? 0.9 : 0.7,
  }));

  return [...staticEntries, ...articleEntries];
}

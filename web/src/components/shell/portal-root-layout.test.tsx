import { existsSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { PortalRootLayout } from "./portal-root-layout";

vi.mock("../../lib/api", () => ({
  getNavigation: vi.fn().mockResolvedValue([]),
  getSiteSettingsGroup: vi.fn().mockResolvedValue({ setting_group: "contact", items: [] }),
}));

vi.mock("../site-shell", () => ({
  SiteShell: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

vi.mock("../../lib/settings", () => ({
  groupToRecord: vi.fn().mockReturnValue({}),
}));

vi.mock("../../lib/metadata", () => ({
  siteUrl: "https://example.com",
  buildOrganizationSchema: vi.fn().mockReturnValue({ "@type": "Organization" }),
  buildWebsiteSchema: vi.fn().mockReturnValue({ "@type": "WebSite" }),
}));

describe("PortalRootLayout", () => {
  it("keeps active portal routes in locale route groups instead of legacy top-level files", () => {
    const appRoot = path.resolve(__dirname, "../../app");
    const legacyPaths = [
      "page.tsx",
      "about/page.tsx",
      "culture/page.tsx",
      "contact/page.tsx",
      "contact/success/page.tsx",
      "events/page.tsx",
      "media/page.tsx",
      "news/page.tsx",
      "news/[slug]/page.tsx",
      "team/page.tsx",
      "not-found.tsx",
      "en/page.tsx",
      "en/about/page.tsx",
      "en/culture/page.tsx",
      "en/contact/page.tsx",
      "en/contact/success/page.tsx",
      "en/events/page.tsx",
      "en/media/page.tsx",
      "en/news/page.tsx",
      "en/news/[slug]/page.tsx",
      "en/team/page.tsx",
    ];
    const groupedPaths = [
      "(zh)/page.tsx",
      "(zh)/about/page.tsx",
      "(zh)/culture/page.tsx",
      "(zh)/contact/page.tsx",
      "(zh)/contact/success/page.tsx",
      "(zh)/events/page.tsx",
      "(zh)/media/page.tsx",
      "(zh)/news/page.tsx",
      "(zh)/news/[slug]/page.tsx",
      "(zh)/team/page.tsx",
      "(zh)/not-found.tsx",
      "(en)/en/page.tsx",
      "(en)/en/about/page.tsx",
      "(en)/en/culture/page.tsx",
      "(en)/en/contact/page.tsx",
      "(en)/en/contact/success/page.tsx",
      "(en)/en/events/page.tsx",
      "(en)/en/media/page.tsx",
      "(en)/en/news/page.tsx",
      "(en)/en/news/[slug]/page.tsx",
      "(en)/en/team/page.tsx",
      "(en)/not-found.tsx",
    ];

    legacyPaths.forEach((relativePath) => {
      expect(existsSync(path.join(appRoot, relativePath))).toBe(false);
    });

    groupedPaths.forEach((relativePath) => {
      expect(existsSync(path.join(appRoot, relativePath))).toBe(true);
    });
  });

  it("renders zh routes with zh-CN html lang", async () => {
    const html = renderToStaticMarkup(
      await PortalRootLayout({
        children: <main>zh</main>,
        lang: "zh-CN",
      }),
    );

    expect(html).toContain('lang="zh-CN"');
  });

  it("renders en routes with en html lang", async () => {
    const html = renderToStaticMarkup(
      await PortalRootLayout({
        children: <main>en</main>,
        lang: "en",
      }),
    );

    expect(html).toContain('lang="en"');
  });
});

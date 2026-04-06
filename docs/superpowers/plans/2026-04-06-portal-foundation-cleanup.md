# Portal Foundation Cleanup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Repair the portal foundation before homepage redesign by fixing server-rendered locale language tags, removing root-level cache overreach, and extracting safer global style layers.

**Architecture:** Replace the single top-level App Router root layout with locale-specific root layouts using route groups so `/` and `/en` emit the correct `<html lang>` on first response. Keep shell data fetching in a shared server layout helper, remove the client-side language patch, and split global CSS into focused base and shell layers with safe media defaults.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript, Vitest, Testing Library, jsdom, CSS

---

## File Structure

### Existing files to modify

- Modify: `/Users/huabi/code/FY/FY/web/src/components/site-shell.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/page.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/about/page.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/culture/page.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/contact/page.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/contact/success/page.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/events/page.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/media/page.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/news/page.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/news/[slug]/page.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/team/page.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/not-found.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/en/page.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/en/about/page.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/en/culture/page.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/en/contact/page.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/en/contact/success/page.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/en/events/page.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/en/media/page.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/en/news/page.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/en/news/[slug]/page.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/en/team/page.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/lib/site-locale.ts`

### Existing files to delete

- Delete: `/Users/huabi/code/FY/FY/web/src/app/layout.tsx`
- Delete: `/Users/huabi/code/FY/FY/web/src/app/globals.css`
- Delete: `/Users/huabi/code/FY/FY/web/src/components/document-language.tsx`

### New files to create

- Create: `/Users/huabi/code/FY/FY/web/src/components/shell/portal-root-layout.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/components/shell/portal-root-layout.test.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(zh)/layout.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(en)/layout.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(zh)/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(zh)/about/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(zh)/culture/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(zh)/contact/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(zh)/contact/success/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(zh)/events/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(zh)/media/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(zh)/news/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(zh)/news/[slug]/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(zh)/team/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(zh)/not-found.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(en)/en/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(en)/en/about/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(en)/en/culture/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(en)/en/contact/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(en)/en/contact/success/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(en)/en/events/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(en)/en/media/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(en)/en/news/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(en)/en/news/[slug]/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(en)/en/team/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(en)/not-found.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/styles/base.css`
- Create: `/Users/huabi/code/FY/FY/web/src/styles/shell.css`
- Create: `/Users/huabi/code/FY/FY/web/src/styles/portal-content.css`

### Responsibilities

- `portal-root-layout.tsx`
  Owns shared server-side shell data loading, schema injection, and locale-specific `<html lang>` output for all portal routes.

- `(zh)/layout.tsx` and `(en)/layout.tsx`
  Declare multiple root layouts so Chinese routes and English routes emit the correct language attribute on the initial HTML response.

- Route-group `page.tsx` files
  Preserve existing URLs while moving route ownership under the correct locale root layout.

- `base.css`
  Owns resets, tokens, page background, focus styles, and safe global element defaults.

- `shell.css`
  Owns header, footer, language switcher, skip link, and back-to-top styling.

- `portal-content.css`
  Keeps the existing portal page styling that is still shared across homepage, article, media, and narrative pages until later page-specific extractions happen.

---

### Task 1: Introduce Server-Rendered Locale Root Layouts

**Files:**
- Create: `/Users/huabi/code/FY/FY/web/src/components/shell/portal-root-layout.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/components/shell/portal-root-layout.test.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(zh)/layout.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(en)/layout.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/components/site-shell.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/lib/site-locale.ts`
- Delete: `/Users/huabi/code/FY/FY/web/src/app/layout.tsx`
- Delete: `/Users/huabi/code/FY/FY/web/src/components/document-language.tsx`

- [ ] **Step 1: Write the failing root-layout regression test**

```tsx
// /Users/huabi/code/FY/FY/web/src/components/shell/portal-root-layout.test.tsx
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { PortalRootLayout } from "./portal-root-layout";

vi.mock("../../lib/api", () => ({
  getNavigation: vi.fn().mockResolvedValue([]),
  getSiteSettingsGroup: vi.fn().mockResolvedValue({ setting_group: "contact", items: [] }),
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
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- portal-root-layout.test.tsx`

Expected: FAIL because `portal-root-layout.tsx` and the new layouts do not exist yet.

- [ ] **Step 3: Implement the shared server root layout and remove the client-side lang patch**

```tsx
// /Users/huabi/code/FY/FY/web/src/components/shell/portal-root-layout.tsx
import type { ReactNode } from "react";

import { getNavigation, getSiteSettingsGroup } from "../../lib/api";
import { buildOrganizationSchema, buildWebsiteSchema } from "../../lib/metadata";
import { groupToRecord } from "../../lib/settings";
import { SiteShell } from "../site-shell";

type PortalRootLayoutProps = {
  children: ReactNode;
  lang: "zh-CN" | "en";
};

export async function PortalRootLayout({ children, lang }: PortalRootLayoutProps) {
  const [navigation, contactGroup, socialGroup] = await Promise.all([
    getNavigation(),
    getSiteSettingsGroup("contact"),
    getSiteSettingsGroup("social"),
  ]);

  const contact = groupToRecord(contactGroup);
  const social = groupToRecord(socialGroup);
  const schemas = [buildOrganizationSchema(contact, social), buildWebsiteSchema()];

  return (
    <html lang={lang}>
      <body>
        {schemas.map((schema) => (
          <script
            key={schema["@type"]}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        <SiteShell contact={contact} navigation={navigation} social={social}>
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
```

```tsx
// /Users/huabi/code/FY/FY/web/src/app/(zh)/layout.tsx
import "../../styles/base.css";
import "../../styles/shell.css";
import "../../styles/portal-content.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { PortalRootLayout } from "../../components/shell/portal-root-layout";
import { siteUrl } from "../../lib/metadata";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "风云英歌队",
  description: "风云英歌队品牌官网与合作转化平台",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default async function ChineseRootLayout({ children }: { children: ReactNode }) {
  return PortalRootLayout({ children, lang: "zh-CN" });
}
```

```tsx
// /Users/huabi/code/FY/FY/web/src/app/(en)/layout.tsx
import "../../styles/base.css";
import "../../styles/shell.css";
import "../../styles/portal-content.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { PortalRootLayout } from "../../components/shell/portal-root-layout";
import { siteUrl } from "../../lib/metadata";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Fengyun Yingge",
  description: "Fengyun Yingge official website and partnership platform",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default async function EnglishRootLayout({ children }: { children: ReactNode }) {
  return PortalRootLayout({ children, lang: "en" });
}
```

```tsx
// /Users/huabi/code/FY/FY/web/src/components/site-shell.tsx
// Remove:
// import { DocumentLanguage } from "./document-language";
//
// Remove the <DocumentLanguage /> node from the shell output.
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- portal-root-layout.test.tsx`

Expected: PASS with 2 tests confirming server-rendered language attributes.

- [ ] **Step 5: Commit**

```bash
cd /Users/huabi/code/FY/FY
git add web/src/components/shell/portal-root-layout.tsx web/src/components/shell/portal-root-layout.test.tsx web/src/components/site-shell.tsx web/src/lib/site-locale.ts web/src/app/(zh)/layout.tsx web/src/app/(en)/layout.tsx
git rm web/src/app/layout.tsx web/src/components/document-language.tsx
git commit -m "refactor: add locale-specific portal root layouts"
```

---

### Task 2: Move Portal Routes Under Locale Root Layouts And Narrow Cache Scope

**Files:**
- Create: `/Users/huabi/code/FY/FY/web/src/app/(zh)/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(zh)/about/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(zh)/culture/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(zh)/contact/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(zh)/contact/success/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(zh)/events/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(zh)/media/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(zh)/news/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(zh)/news/[slug]/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(zh)/team/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(zh)/not-found.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(en)/en/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(en)/en/about/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(en)/en/culture/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(en)/en/contact/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(en)/en/contact/success/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(en)/en/events/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(en)/en/media/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(en)/en/news/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(en)/en/news/[slug]/page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/app/(en)/en/team/page.tsx`
- Delete: `/Users/huabi/code/FY/FY/web/src/app/page.tsx`
- Delete: `/Users/huabi/code/FY/FY/web/src/app/about/page.tsx`
- Delete: `/Users/huabi/code/FY/FY/web/src/app/culture/page.tsx`
- Delete: `/Users/huabi/code/FY/FY/web/src/app/contact/page.tsx`
- Delete: `/Users/huabi/code/FY/FY/web/src/app/contact/success/page.tsx`
- Delete: `/Users/huabi/code/FY/FY/web/src/app/events/page.tsx`
- Delete: `/Users/huabi/code/FY/FY/web/src/app/media/page.tsx`
- Delete: `/Users/huabi/code/FY/FY/web/src/app/news/page.tsx`
- Delete: `/Users/huabi/code/FY/FY/web/src/app/news/[slug]/page.tsx`
- Delete: `/Users/huabi/code/FY/FY/web/src/app/team/page.tsx`
- Delete: `/Users/huabi/code/FY/FY/web/src/app/not-found.tsx`
- Delete: `/Users/huabi/code/FY/FY/web/src/app/en/page.tsx`
- Delete: `/Users/huabi/code/FY/FY/web/src/app/en/about/page.tsx`
- Delete: `/Users/huabi/code/FY/FY/web/src/app/en/culture/page.tsx`
- Delete: `/Users/huabi/code/FY/FY/web/src/app/en/contact/page.tsx`
- Delete: `/Users/huabi/code/FY/FY/web/src/app/en/contact/success/page.tsx`
- Delete: `/Users/huabi/code/FY/FY/web/src/app/en/events/page.tsx`
- Delete: `/Users/huabi/code/FY/FY/web/src/app/en/media/page.tsx`
- Delete: `/Users/huabi/code/FY/FY/web/src/app/en/news/page.tsx`
- Delete: `/Users/huabi/code/FY/FY/web/src/app/en/news/[slug]/page.tsx`
- Delete: `/Users/huabi/code/FY/FY/web/src/app/en/team/page.tsx`

- [ ] **Step 1: Write a failing route smoke test**

```tsx
// Append to /Users/huabi/code/FY/FY/web/src/components/shell/portal-root-layout.test.tsx
it("keeps english routes under the /en path while using the english root layout", async () => {
  const module = await import("../../app/(en)/en/page");
  expect(typeof module.default).toBe("function");
});
```

- [ ] **Step 2: Run the smoke test to verify it fails**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- portal-root-layout.test.tsx`

Expected: FAIL because the `(en)/en/page.tsx` route file does not exist yet.

- [ ] **Step 3: Move the route files into locale root groups and remove root-level cache forcing**

```bash
cd /Users/huabi/code/FY/FY/web/src/app
mkdir -p '(zh)/about' '(zh)/culture' '(zh)/contact/success' '(zh)/events' '(zh)/media' '(zh)/news/[slug]' '(zh)/team'
mkdir -p '(en)/en/about' '(en)/en/culture' '(en)/en/contact/success' '(en)/en/events' '(en)/en/media' '(en)/en/news/[slug]' '(en)/en/team'
git mv page.tsx '(zh)/page.tsx'
git mv about/page.tsx '(zh)/about/page.tsx'
git mv culture/page.tsx '(zh)/culture/page.tsx'
git mv contact/page.tsx '(zh)/contact/page.tsx'
git mv contact/success/page.tsx '(zh)/contact/success/page.tsx'
git mv events/page.tsx '(zh)/events/page.tsx'
git mv media/page.tsx '(zh)/media/page.tsx'
git mv news/page.tsx '(zh)/news/page.tsx'
git mv news/'[slug]'/page.tsx '(zh)/news/[slug]/page.tsx'
git mv team/page.tsx '(zh)/team/page.tsx'
git mv en/page.tsx '(en)/en/page.tsx'
git mv en/about/page.tsx '(en)/en/about/page.tsx'
git mv en/culture/page.tsx '(en)/en/culture/page.tsx'
git mv en/contact/page.tsx '(en)/en/contact/page.tsx'
git mv en/contact/success/page.tsx '(en)/en/contact/success/page.tsx'
git mv en/events/page.tsx '(en)/en/events/page.tsx'
git mv en/media/page.tsx '(en)/en/media/page.tsx'
git mv en/news/page.tsx '(en)/en/news/page.tsx'
git mv en/news/'[slug]'/page.tsx '(en)/en/news/[slug]/page.tsx'
git mv en/team/page.tsx '(en)/en/team/page.tsx'
```

```ts
// Update relative imports after the move, for example:
// /Users/huabi/code/FY/FY/web/src/app/(zh)/page.tsx
import { HomePortalPage, getHomePageMetadata } from "../../features/portal/home-page";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  return <HomePortalPage locale="zh_CN" />;
}

export async function generateMetadata() {
  return getHomePageMetadata("zh_CN");
}
```

```ts
// /Users/huabi/code/FY/FY/web/src/app/(en)/en/page.tsx
import { HomePortalPage, getHomePageMetadata } from "../../../features/portal/home-page";

export const dynamic = "force-dynamic";

export default async function EnglishHomePage() {
  return <HomePortalPage locale="en_US" />;
}

export async function generateMetadata() {
  return getHomePageMetadata("en_US");
}
```

```tsx
// /Users/huabi/code/FY/FY/web/src/app/(zh)/not-found.tsx
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="page-shell inner-page-shell">
      <section className="success-panel">
        <p className="eyebrow">404</p>
        <h1>页面不存在</h1>
        <p>当前链接没有对应内容。你可以回到首页继续浏览，或者进入联系合作页发起咨询。</p>
        <div className="success-actions">
          <Link className="primary-link" href="/">
            返回首页
          </Link>
          <Link className="secondary-link" href="/contact">
            联系合作
          </Link>
        </div>
      </section>
    </main>
  );
}
```

```tsx
// /Users/huabi/code/FY/FY/web/src/app/(en)/not-found.tsx
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="page-shell inner-page-shell">
      <section className="success-panel">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p>This link does not map to published content yet. You can return to the homepage or open the partnership page.</p>
        <div className="success-actions">
          <Link className="primary-link" href="/en">
            Back to home
          </Link>
          <Link className="secondary-link" href="/en/contact">
            Contact us
          </Link>
        </div>
      </section>
    </main>
  );
}
```

```ts
// Root layout cache forcing should be gone entirely.
// Keep page-level `export const dynamic = "force-dynamic"` where the page already depends on uncached content.
// No replacement for `fetchCache = "force-no-store"` is needed because `web/src/lib/api.ts` already fetches with `cache: "no-store"` and `revalidate: 0`.
```

- [ ] **Step 4: Run the route smoke test and production build**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- portal-root-layout.test.tsx`

Expected: PASS with the new route import smoke assertion.

Run: `cd /Users/huabi/code/FY/FY/web && npm run build`

Expected: PASS and Next.js reports the app can compile with the locale route groups in place.

- [ ] **Step 5: Commit**

```bash
cd /Users/huabi/code/FY/FY
git add web/src/app web/src/components/shell/portal-root-layout.test.tsx
git commit -m "refactor: move portal routes into locale root groups"
```

---

### Task 3: Extract Safer Global Style Layers

**Files:**
- Create: `/Users/huabi/code/FY/FY/web/src/styles/base.css`
- Create: `/Users/huabi/code/FY/FY/web/src/styles/shell.css`
- Create: `/Users/huabi/code/FY/FY/web/src/styles/portal-content.css`
- Delete: `/Users/huabi/code/FY/FY/web/src/app/globals.css`
- Modify: `/Users/huabi/code/FY/FY/web/src/components/shell/site-header.test.tsx`

- [ ] **Step 1: Add a regression assertion that shell classes still exist after the stylesheet split**

```tsx
// Append to /Users/huabi/code/FY/FY/web/src/components/shell/site-header.test.tsx
it("keeps the shell class hooks used by the extracted stylesheet", () => {
  render(
    <SiteHeader
      alternateLanguagePath="/en"
      brandMark="风云英歌"
      currentPath="/"
      isEnglish={false}
      links={[{ href: "/", label: "首页", openInNewTab: false }]}
      mobileMenuEyebrow="导航"
      mobilePrimaryCta="联系合作"
      primaryNavigationLabel="主导航"
      switchLanguageLabel="EN"
      toggleNavigationLabel="打开导航"
    />,
  );

  expect(screen.getByRole("banner")).toHaveClass("site-header");
  expect(screen.getByRole("navigation", { name: "主导航" })).toHaveClass("site-nav");
});
```

- [ ] **Step 2: Run the shell test to verify the new assertion passes before the split**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- site-header.test.tsx`

Expected: PASS with the added regression assertion.

- [ ] **Step 3: Split `globals.css` into base, shell, and portal-content layers with safer media defaults**

```css
/* /Users/huabi/code/FY/FY/web/src/styles/base.css */
:root {
  color-scheme: dark;
  --bg: #08090c;
  --bg-soft: #11141a;
  --panel: rgba(15, 18, 24, 0.74);
  --panel-strong: rgba(20, 24, 33, 0.92);
  --line: rgba(255, 255, 255, 0.08);
  --text: #f4ede4;
  --muted: #b7b0a4;
  --gold: #caa160;
  --gold-soft: rgba(202, 161, 96, 0.18);
  --crimson: #8a3327;
  --serif: "Iowan Old Style", "Songti SC", "Noto Serif SC", serif;
  --sans: "Avenir Next", "PingFang SC", "Noto Sans SC", sans-serif;
}

* {
  box-sizing: border-box;
}

html {
  background:
    radial-gradient(circle at 18% 12%, rgba(202, 161, 96, 0.2), transparent 22%),
    radial-gradient(circle at 82% 18%, rgba(138, 51, 39, 0.22), transparent 20%),
    linear-gradient(180deg, #050608 0%, var(--bg) 52%, #050608 100%);
}

body {
  margin: 0;
  min-height: 100vh;
  color: var(--text);
  font-family: var(--sans);
  background:
    linear-gradient(rgba(255, 255, 255, 0.015) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.015) 1px, transparent 1px);
  background-size: 32px 32px;
}

a {
  color: inherit;
  text-decoration: none;
}

img,
video {
  display: block;
  max-width: 100%;
  height: auto;
}
```

```css
/* /Users/huabi/code/FY/FY/web/src/styles/shell.css */
.skip-link {
  position: fixed;
  top: 14px;
  left: 14px;
  z-index: 50;
}

.site-header,
.site-footer {
  width: 100%;
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  backdrop-filter: blur(16px);
}

.site-nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 18px;
}
```

```css
/* /Users/huabi/code/FY/FY/web/src/styles/portal-content.css */
/* Move the remaining homepage/article/media/page-specific rules here.
   Keep local selectors that intentionally use object-fit: cover, for example: */
.hero-stage__media,
.media-card__visual img,
.article-feature__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

- [ ] **Step 4: Run tests and build after the split**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- site-header.test.tsx portal-root-layout.test.tsx`

Expected: PASS with all shell and root-layout tests green.

Run: `cd /Users/huabi/code/FY/FY/web && npm run build`

Expected: PASS and no missing global CSS import errors.

- [ ] **Step 5: Commit**

```bash
cd /Users/huabi/code/FY/FY
git add web/src/styles web/src/components/shell/site-header.test.tsx web/src/app/(zh)/layout.tsx web/src/app/(en)/layout.tsx
git rm web/src/app/globals.css
git commit -m "refactor: extract portal style foundations"
```

---

## Self-Review

- Spec coverage:
  - Fix initial HTML language tag for `/` and `/en`: covered by Task 1.
  - Stop forcing the entire app tree dynamic from the root layout: covered by Task 2.
  - Replace dangerous global `img`/`video` defaults and create focused style layers: covered by Task 3.
  - Prepare a safer base for homepage redesign without changing the approved palette: covered by Tasks 2 and 3.

- Placeholder scan:
  - No `TODO`, `TBD`, or “implement later” placeholders remain.
  - CSS extraction keeps explicit target files and commands.

- Type consistency:
  - Shared root helper takes `lang: "zh-CN" | "en"` consistently across tests and layouts.
  - `SiteShell` keeps the existing `contact`, `navigation`, and `social` contracts; only the language side effect is removed.

## Execution Handoff

Plan complete and saved to `/Users/huabi/code/FY/FY/docs/superpowers/plans/2026-04-06-portal-foundation-cleanup.md`.

Two execution options:

1. Subagent-Driven (recommended) - fresh subagent per task, with spec review and code review between tasks
2. Inline Execution - execute directly in this session with checkpoints

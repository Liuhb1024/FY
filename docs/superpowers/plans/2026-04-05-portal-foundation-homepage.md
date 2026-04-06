# Portal Foundation And Homepage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Establish the new portal shell structure and ship the redesigned homepage without changing the approved color system.

**Architecture:** Keep the existing Next.js App Router and data-fetching shape, but refactor the portal into smaller shell and homepage section modules. The shell should own transparent-to-solid header behavior and editorial layout primitives, while the homepage should be split into page-owned sections that reflect the approved narrative order.

**Tech Stack:** Next.js 15, React 19, TypeScript, Vitest, Testing Library, jsdom

---

## File Structure

### Existing files to modify

- Modify: `/Users/huabi/code/FY/FY/web/package.json`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/layout.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/globals.css`
- Modify: `/Users/huabi/code/FY/FY/web/src/components/site-shell.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/features/portal/home-page.tsx`

### New files to create

- Create: `/Users/huabi/code/FY/FY/web/vitest.config.ts`
- Create: `/Users/huabi/code/FY/FY/web/src/test/setup.ts`
- Create: `/Users/huabi/code/FY/FY/web/src/components/shell/site-header.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/components/shell/site-footer.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/components/shell/site-header.test.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/lib/home-page-content.ts`
- Create: `/Users/huabi/code/FY/FY/web/src/lib/home-page-content.test.ts`
- Create: `/Users/huabi/code/FY/FY/web/src/features/portal/home/hero-section.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/features/portal/home/live-proof-section.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/features/portal/home/team-story-section.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/features/portal/home/culture-intro-section.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/features/portal/home/curated-content-section.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/features/portal/home/closing-cta-section.tsx`

### Responsibilities

- `site-header.tsx`
  Owns transparent floating header, solid-on-scroll behavior, desktop nav, mobile menu, and language switch.

- `site-footer.tsx`
  Owns footer navigation, contact info, social links, and footer CTAs.

- `site-shell.tsx`
  Coordinates shell data, visit tracking, language helpers, and shell composition.

- `home-page-content.ts`
  Converts raw homepage page-section data and API payloads into a single typed content model for section components.

- `hero-section.tsx`
  Renders the split-story homepage hero.

- `live-proof-section.tsx`
  Renders the image-first live proof block.

- `team-story-section.tsx`
  Renders the team memory/story block.

- `culture-intro-section.tsx`
  Renders the lightweight Yingge Culture introduction block.

- `curated-content-section.tsx`
  Renders the curated article/media content bridge.

- `closing-cta-section.tsx`
  Renders the dual-layer emotional closing and cooperation CTA.

---

### Task 1: Add Portal Web Test Harness

**Files:**
- Modify: `/Users/huabi/code/FY/FY/web/package.json`
- Create: `/Users/huabi/code/FY/FY/web/vitest.config.ts`
- Create: `/Users/huabi/code/FY/FY/web/src/test/setup.ts`

- [ ] **Step 1: Write the failing config and setup files**

```ts
// /Users/huabi/code/FY/FY/web/vitest.config.ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    css: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

```ts
// /Users/huabi/code/FY/FY/web/src/test/setup.ts
import "@testing-library/jest-dom/vitest";
```

- [ ] **Step 2: Update package.json with test dependencies and script**

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "vitest run"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.3.0",
    "@vitejs/plugin-react": "4.3.4",
    "jsdom": "^26.1.0",
    "typescript": "5.8.2",
    "vitest": "^3.2.4"
  }
}
```

- [ ] **Step 3: Install the new packages**

Run: `cd /Users/huabi/code/FY/FY/web && npm install`

Expected: install completes and `package-lock.json` is updated.

- [ ] **Step 4: Run test command to verify harness boots**

Run: `cd /Users/huabi/code/FY/FY/web && npm test`

Expected: PASS with `No test files found`, which confirms the Vitest harness is wired correctly.

- [ ] **Step 5: Commit**

```bash
cd /Users/huabi/code/FY/FY
git add web/package.json web/package-lock.json web/vitest.config.ts web/src/test/setup.ts
git commit -m "test: add portal web test harness"
```

---

### Task 2: Extract The Portal Shell Into Header And Footer Units

**Files:**
- Modify: `/Users/huabi/code/FY/FY/web/src/components/site-shell.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/components/shell/site-header.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/components/shell/site-footer.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/components/shell/site-header.test.tsx`

- [ ] **Step 1: Write the failing shell behavior test**

```tsx
// /Users/huabi/code/FY/FY/web/src/components/shell/site-header.test.tsx
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SiteHeader } from "./site-header";

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("SiteHeader", () => {
  it("switches from transparent to solid after scroll", () => {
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

    const header = screen.getByRole("banner");
    expect(header.className).toContain("site-header--transparent");

    Object.defineProperty(window, "scrollY", { value: 160, writable: true });
    fireEvent.scroll(window);

    expect(header.className).toContain("site-header--solid");
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- site-header.test.tsx`

Expected: FAIL because `site-header.tsx` does not exist yet.

- [ ] **Step 3: Create SiteHeader and SiteFooter with focused responsibilities**

```tsx
// /Users/huabi/code/FY/FY/web/src/components/shell/site-header.tsx
"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type HeaderLink = {
  href: string;
  label: string;
  openInNewTab: boolean;
};

type SiteHeaderProps = {
  alternateLanguagePath: string;
  brandMark: string;
  currentPath: string;
  isEnglish: boolean;
  links: HeaderLink[];
  mobileMenuEyebrow: string;
  mobilePrimaryCta: string;
  primaryNavigationLabel: string;
  switchLanguageLabel: string;
  toggleNavigationLabel: string;
};

export function SiteHeader({
  alternateLanguagePath,
  brandMark,
  currentPath,
  isEnglish,
  links,
  mobileMenuEyebrow,
  mobilePrimaryCta,
  primaryNavigationLabel,
  switchLanguageLabel,
  toggleNavigationLabel,
}: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  useEffect(() => {
    function onScroll() {
      setSolid(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const headerClassName = useMemo(
    () => `site-header ${solid ? "site-header--solid" : "site-header--transparent"}`,
    [solid],
  );

  function isActive(href: string) {
    if (href === "/" || href === "/en") return currentPath === href;
    return currentPath === href || currentPath.startsWith(`${href}/`);
  }

  return (
    <header className={headerClassName}>
      <div className="site-header__inner">
        <Link className="brand-mark" href={isEnglish ? "/en" : "/"}>
          <span className="brand-mark__en">FENGYUN</span>
          <span className="brand-mark__cn">{brandMark}</span>
        </Link>
        <button
          aria-expanded={mobileOpen}
          aria-label={toggleNavigationLabel}
          className="site-menu-toggle"
          onClick={() => setMobileOpen((value) => !value)}
          type="button"
        >
          <span />
          <span />
        </button>
        <nav aria-label={primaryNavigationLabel} className="site-nav">
          {links.map((item) => (
            <Link
              className={`site-nav__link${isActive(item.href) ? " site-nav__link--active" : ""}`}
              href={item.href}
              key={item.href}
              rel={item.openInNewTab ? "noreferrer" : undefined}
              target={item.openInNewTab ? "_blank" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className={`site-mobile-menu${mobileOpen ? " site-mobile-menu--open" : ""}`}>
          <div className="site-mobile-menu__panel">
            <p className="eyebrow">{mobileMenuEyebrow}</p>
            <nav aria-label={primaryNavigationLabel} className="site-mobile-nav">
              {links.map((item) => (
                <Link href={item.href} key={`mobile-${item.href}`} onClick={() => setMobileOpen(false)}>
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="site-mobile-menu__footer">
              <Link className="primary-link" href={isEnglish ? "/en/contact" : "/contact"}>
                {mobilePrimaryCta}
              </Link>
              <Link className="secondary-link" href={alternateLanguagePath}>
                {switchLanguageLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
```

```tsx
// /Users/huabi/code/FY/FY/web/src/components/shell/site-footer.tsx
import Link from "next/link";

type FooterLink = {
  href: string;
  label: string;
  openInNewTab: boolean;
};

type SiteFooterProps = {
  contact: Record<string, string>;
  footerCopy: string;
  footerPrimaryCta: string;
  footerSecondaryCta: string;
  footerTitle: string;
  isEnglish: boolean;
  links: FooterLink[];
  social: Record<string, string>;
};

export function SiteFooter({
  contact,
  footerCopy,
  footerPrimaryCta,
  footerSecondaryCta,
  footerTitle,
  isEnglish,
  links,
  social,
}: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div>
          <p className="eyebrow">FENGYUN YINGGE</p>
          <p className="site-footer__title">{footerTitle}</p>
          <div className="site-footer__nav">
            {links.map((item) => (
              <Link
                className="site-footer__nav-link"
                href={item.href}
                key={item.href}
                rel={item.openInNewTab ? "noreferrer" : undefined}
                target={item.openInNewTab ? "_blank" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="site-footer__meta">
          <p className="site-footer__copy">{footerCopy}</p>
          <div className="site-footer__cta">
            <Link className="primary-link" href={isEnglish ? "/en/contact" : "/contact"}>
              {footerPrimaryCta}
            </Link>
            <Link className="secondary-link" href={isEnglish ? "/en/news" : "/news"}>
              {footerSecondaryCta}
            </Link>
          </div>
          <div className="site-footer__links">
            <span>{contact.service_phone ?? ""}</span>
            <span>{contact.service_email ?? ""}</span>
            {social.douyin_url ? <a href={social.douyin_url}>Douyin</a> : null}
            {social.xiaohongshu_url ? <a href={social.xiaohongshu_url}>Xiaohongshu</a> : null}
          </div>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 4: Update SiteShell to compose the new shell units**

```tsx
// /Users/huabi/code/FY/FY/web/src/components/site-shell.tsx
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
import { SiteFooter } from "./shell/site-footer";
import { SiteHeader } from "./shell/site-header";

type SiteShellProps = {
  navigation: NavigationItem[];
  contact: Record<string, string>;
  social: Record<string, string>;
  children: ReactNode;
};

function resolveNavigationHref(item: NavigationItem, isEnglish: boolean) {
  if (item.nav_type === "external") return item.external_url ?? null;
  if (item.nav_type === "anchor") return item.anchor_target ?? null;
  if (!item.path) return null;
  return isEnglish ? localizePath(item.path, "en") : item.path;
}

function normalizeNavigationItems(navigation: NavigationItem[], isEnglish: boolean) {
  return navigation
    .filter((item) => item.is_visible && item.path !== "/events")
    .map((item) => {
      const href = resolveNavigationHref(item, isEnglish);
      if (!href) return null;
      return {
        href,
        label: isEnglish ? item.title_en || item.title : item.title,
        openInNewTab: item.open_in_new_tab,
      };
    })
    .filter((item): item is { href: string; label: string; openInNewTab: boolean } => item !== null);
}

export function SiteShell({ navigation, contact, social, children }: SiteShellProps) {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  const isEnglish = isEnglishLocale(locale);
  const copy = getPortalCopy(locale).shell;
  const links = useMemo(() => normalizeNavigationItems(navigation, isEnglish), [isEnglish, navigation]);
  const alternateLanguagePath = useMemo(
    () => localizePath(pathname, isEnglish ? "zh" : "en"),
    [isEnglish, pathname],
  );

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
        currentPath={pathname}
        isEnglish={isEnglish}
        links={links}
        mobileMenuEyebrow={copy.mobileMenuEyebrow}
        mobilePrimaryCta={copy.mobilePrimaryCta}
        primaryNavigationLabel={copy.primaryNavigation}
        switchLanguageLabel={copy.switchLanguage}
        toggleNavigationLabel={copy.toggleNavigation}
      />
      <main id="main-content">{children}</main>
      <SiteFooter
        contact={contact}
        footerCopy={copy.footerCopy}
        footerPrimaryCta={copy.footerPrimaryCta}
        footerSecondaryCta={copy.footerSecondaryCta}
        footerTitle={copy.footerTitle}
        isEnglish={isEnglish}
        links={links}
        social={social}
      />
    </>
  );
}
```

- [ ] **Step 5: Run the tests to verify they pass**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- site-header.test.tsx`

Expected: PASS with the transparent-to-solid header behavior test succeeding.

- [ ] **Step 6: Commit**

```bash
cd /Users/huabi/code/FY/FY
git add web/src/components/site-shell.tsx web/src/components/shell web/src/test/setup.ts web/vitest.config.ts web/package.json web/package-lock.json
git commit -m "refactor: split portal shell into header and footer"
```

---

### Task 3: Introduce Shell And Editorial Styling Layers

**Files:**
- Modify: `/Users/huabi/code/FY/FY/web/src/app/layout.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/globals.css`

- [ ] **Step 1: Write the failing build expectation**

Run: `cd /Users/huabi/code/FY/FY/web && npm run build`

Expected: PASS before the refactor, establishing the baseline build.

- [ ] **Step 2: Refactor globals.css so shell states support the new header**

```css
/* /Users/huabi/code/FY/FY/web/src/app/globals.css */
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

.site-header {
  position: sticky;
  top: 0;
  z-index: 20;
  transition:
    background 220ms ease,
    border-color 220ms ease,
    backdrop-filter 220ms ease;
}

.site-header--transparent {
  background: linear-gradient(180deg, rgba(8, 9, 12, 0.72), rgba(8, 9, 12, 0.08));
  border-bottom: 1px solid transparent;
  backdrop-filter: blur(6px);
}

.site-header--solid {
  background: rgba(8, 9, 12, 0.82);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(16px);
}

.site-section {
  width: min(1220px, calc(100% - 40px));
  margin: 0 auto;
}

.editorial-kicker {
  color: var(--gold);
  font-size: 12px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}
```

- [ ] **Step 3: Update layout to keep shell responsibilities obvious**

```tsx
// /Users/huabi/code/FY/FY/web/src/app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { SiteShell } from "../components/site-shell";
import { getNavigation, getSiteSettingsGroup } from "../lib/api";
import { buildOrganizationSchema, buildWebsiteSchema, siteUrl } from "../lib/metadata";
import { groupToRecord } from "../lib/settings";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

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

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [navigation, contactGroup, socialGroup] = await Promise.all([
    getNavigation(),
    getSiteSettingsGroup("contact"),
    getSiteSettingsGroup("social"),
  ]);

  const contact = groupToRecord(contactGroup);
  const social = groupToRecord(socialGroup);
  const organizationSchema = buildOrganizationSchema(contact, social);
  const websiteSchema = buildWebsiteSchema();

  return (
    <html lang="zh-CN">
      <body>
        <script
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
          type="application/ld+json"
        />
        <script
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
          type="application/ld+json"
        />
        <SiteShell contact={contact} navigation={navigation} social={social}>
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
```

- [ ] **Step 4: Run build verification**

Run: `cd /Users/huabi/code/FY/FY/web && npm run build`

Expected: PASS and the portal shell compiles with the extracted header/footer structure.

- [ ] **Step 5: Commit**

```bash
cd /Users/huabi/code/FY/FY
git add web/src/app/layout.tsx web/src/app/globals.css
git commit -m "style: add editorial shell states for portal redesign"
```

---

### Task 4: Add A Typed Homepage Content Builder

**Files:**
- Create: `/Users/huabi/code/FY/FY/web/src/lib/home-page-content.ts`
- Create: `/Users/huabi/code/FY/FY/web/src/lib/home-page-content.test.ts`

- [ ] **Step 1: Write the failing content-builder test**

```ts
// /Users/huabi/code/FY/FY/web/src/lib/home-page-content.test.ts
import { describe, expect, it } from "vitest";

import { buildHomePageContentModel } from "./home-page-content";

describe("buildHomePageContentModel", () => {
  it("returns the homepage sections in the approved narrative order", () => {
    const model = buildHomePageContentModel({
      locale: "zh_CN",
      page: null,
      articles: [],
      media: [],
      milestones: [],
      contact: {},
    });

    expect(model.sectionOrder).toEqual([
      "hero",
      "live-proof",
      "team-story",
      "culture-intro",
      "curated-content",
      "closing-cta",
    ]);
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- home-page-content.test.ts`

Expected: FAIL because `home-page-content.ts` does not exist.

- [ ] **Step 3: Implement the typed content model builder**

```ts
// /Users/huabi/code/FY/FY/web/src/lib/home-page-content.ts
import type { ArticleData, MediaAsset, Milestone, PageData } from "./api";
import type { SiteLocale } from "./site-locale";

export type HomePageContentModel = {
  sectionOrder: Array<
    "hero" | "live-proof" | "team-story" | "culture-intro" | "curated-content" | "closing-cta"
  >;
  hero: {
    title: string;
    supportingCopy: string[];
    trustSignals: Array<{ label: string; value: string }>;
  };
  liveProof: {
    featuredMediaUrl: string | null;
    secondaryMediaUrls: string[];
  };
  teamStory: {
    title: string;
    body: string;
  };
  cultureIntro: {
    title: string;
    body: string;
    href: string;
  };
  curatedContent: {
    articles: ArticleData[];
    media: MediaAsset[];
    milestones: Milestone[];
  };
  closingCta: {
    title: string;
    body: string;
    href: string;
  };
};

export function buildHomePageContentModel(args: {
  locale: SiteLocale;
  page: PageData | null;
  articles: ArticleData[];
  media: MediaAsset[];
  milestones: Milestone[];
  contact: Record<string, string>;
}): HomePageContentModel {
  const isEnglish = args.locale === "en_US";
  const visuals = args.media.filter((item) => item.media_type === "image" || item.media_type === "video");

  return {
    sectionOrder: ["hero", "live-proof", "team-story", "culture-intro", "curated-content", "closing-cta"],
    hero: {
      title: isEnglish ? "Fengyun Yingge" : "风云英歌队",
      supportingCopy: isEnglish
        ? ["Live force first.", "Then identity.", "Then deeper cultural meaning."]
        : ["先建立现场冲击。", "再讲清团队定位。", "再把用户带入文化与内容。"],
      trustSignals: isEnglish
        ? [
            { label: "Stage", value: "Festivals, brand programs, and public performances" },
            { label: "Tone", value: "Youthful, intense, collective, real" },
          ]
        : [
            { label: "场景", value: "节庆、商演、公共现场与合作活动" },
            { label: "气质", value: "青年、现场、集体、真实" },
          ],
    },
    liveProof: {
      featuredMediaUrl: visuals[0]?.public_url ?? null,
      secondaryMediaUrls: visuals.slice(1, 3).map((item) => item.public_url ?? "").filter(Boolean),
    },
    teamStory: {
      title: isEnglish ? "A team people remember" : "让人记住的不是介绍，而是气场",
      body: isEnglish
        ? "The homepage should create a memory of the team before it becomes a content directory."
        : "首页要先让人记住风云是谁，再把用户带入更深的内容与合作入口。",
    },
    cultureIntro: {
      title: isEnglish ? "Why Yingge still matters" : "为什么今天还要去理解英歌",
      body: isEnglish
        ? "Use a light bridge here, then route to the full culture page."
        : "这里只做轻量引导，完整表达交给英歌文化独立页面。",
      href: isEnglish ? "/en/culture" : "/culture",
    },
    curatedContent: {
      articles: args.articles.slice(0, 3),
      media: args.media.slice(0, 3),
      milestones: args.milestones.slice(0, 3),
    },
    closingCta: {
      title: isEnglish ? "Bring the stage closer" : "把现场的力量带到真正需要它的地方",
      body: isEnglish
        ? "End with a short statement and a strong cooperation path."
        : "首页结尾先留一句话，再明确引导合作咨询。",
      href: isEnglish ? "/en/contact" : "/contact",
    },
  };
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- home-page-content.test.ts`

Expected: PASS with the narrative order test succeeding.

- [ ] **Step 5: Commit**

```bash
cd /Users/huabi/code/FY/FY
git add web/src/lib/home-page-content.ts web/src/lib/home-page-content.test.ts
git commit -m "refactor: add typed homepage content model"
```

---

### Task 5: Rebuild Homepage As Page-Owned Section Modules

**Files:**
- Modify: `/Users/huabi/code/FY/FY/web/src/features/portal/home-page.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/features/portal/home/hero-section.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/features/portal/home/live-proof-section.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/features/portal/home/team-story-section.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/features/portal/home/culture-intro-section.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/features/portal/home/curated-content-section.tsx`
- Create: `/Users/huabi/code/FY/FY/web/src/features/portal/home/closing-cta-section.tsx`

- [ ] **Step 1: Write a failing integration test around the homepage content model**

```ts
// Add to /Users/huabi/code/FY/FY/web/src/lib/home-page-content.test.ts
it("keeps the culture intro between team story and curated content", () => {
  const model = buildHomePageContentModel({
    locale: "zh_CN",
    page: null,
    articles: [],
    media: [],
    milestones: [],
    contact: {},
  });

  expect(model.sectionOrder.indexOf("team-story")).toBeLessThan(model.sectionOrder.indexOf("culture-intro"));
  expect(model.sectionOrder.indexOf("culture-intro")).toBeLessThan(model.sectionOrder.indexOf("curated-content"));
});
```

- [ ] **Step 2: Implement the homepage section modules**

```tsx
// /Users/huabi/code/FY/FY/web/src/features/portal/home/hero-section.tsx
import Link from "next/link";

import type { HomePageContentModel } from "../../../lib/home-page-content";

export function HeroSection({ hero, localePrefix }: { hero: HomePageContentModel["hero"]; localePrefix: string }) {
  return (
    <section className="home-hero site-section">
      <div className="home-hero__copy">
        <p className="editorial-kicker">FENGYUN YINGGE</p>
        <h1>{hero.title}</h1>
        <div className="home-hero__manifest">
          {hero.supportingCopy.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <div className="home-hero__actions">
          <Link className="primary-link" href={`${localePrefix}/media`}>
            查看风采
          </Link>
          <Link className="secondary-link" href={`${localePrefix}/contact`}>
            联系合作
          </Link>
        </div>
      </div>
      <div className="home-hero__visual" />
    </section>
  );
}
```

```tsx
// /Users/huabi/code/FY/FY/web/src/features/portal/home/live-proof-section.tsx
import type { HomePageContentModel } from "../../../lib/home-page-content";

export function LiveProofSection({ liveProof }: { liveProof: HomePageContentModel["liveProof"] }) {
  return (
    <section className="home-live-proof site-section">
      <div className="home-live-proof__featured">
        {liveProof.featuredMediaUrl ? <img alt="" src={liveProof.featuredMediaUrl} /> : <div className="placeholder" />}
      </div>
      <div className="home-live-proof__secondary">
        {liveProof.secondaryMediaUrls.map((url) => (
          <div className="home-live-proof__secondary-item" key={url}>
            <img alt="" src={url} />
          </div>
        ))}
      </div>
    </section>
  );
}
```

```tsx
// /Users/huabi/code/FY/FY/web/src/features/portal/home/team-story-section.tsx
import type { HomePageContentModel } from "../../../lib/home-page-content";

export function TeamStorySection({ teamStory }: { teamStory: HomePageContentModel["teamStory"] }) {
  return (
    <section className="home-team-story site-section">
      <p className="editorial-kicker">Team Story</p>
      <h2>{teamStory.title}</h2>
      <p>{teamStory.body}</p>
    </section>
  );
}
```

```tsx
// /Users/huabi/code/FY/FY/web/src/features/portal/home/culture-intro-section.tsx
import Link from "next/link";

import type { HomePageContentModel } from "../../../lib/home-page-content";

export function CultureIntroSection({ cultureIntro }: { cultureIntro: HomePageContentModel["cultureIntro"] }) {
  return (
    <section className="home-culture-intro site-section">
      <p className="editorial-kicker">Yingge Culture</p>
      <h2>{cultureIntro.title}</h2>
      <p>{cultureIntro.body}</p>
      <Link className="secondary-link" href={cultureIntro.href}>
        了解更多
      </Link>
    </section>
  );
}
```

```tsx
// /Users/huabi/code/FY/FY/web/src/features/portal/home/curated-content-section.tsx
import Link from "next/link";

import type { HomePageContentModel } from "../../../lib/home-page-content";

export function CuratedContentSection({
  curatedContent,
  localePrefix,
}: {
  curatedContent: HomePageContentModel["curatedContent"];
  localePrefix: string;
}) {
  return (
    <section className="home-curated-content site-section">
      <div className="home-curated-content__header">
        <p className="editorial-kicker">Curated Content</p>
        <Link href={`${localePrefix}/news`}>查看动态</Link>
      </div>
      <div className="home-curated-content__grid">
        {curatedContent.articles.map((article) => (
          <article className="home-curated-content__card" key={article.id}>
            <h3>{article.title}</h3>
            <p>{article.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
```

```tsx
// /Users/huabi/code/FY/FY/web/src/features/portal/home/closing-cta-section.tsx
import Link from "next/link";

import type { HomePageContentModel } from "../../../lib/home-page-content";

export function ClosingCtaSection({ closingCta }: { closingCta: HomePageContentModel["closingCta"] }) {
  return (
    <section className="home-closing-cta site-section">
      <p className="editorial-kicker">Closing Statement</p>
      <h2>{closingCta.title}</h2>
      <p>{closingCta.body}</p>
      <Link className="primary-link" href={closingCta.href}>
        联系合作
      </Link>
    </section>
  );
}
```

- [ ] **Step 3: Rewrite home-page.tsx around the new content model**

```tsx
// /Users/huabi/code/FY/FY/web/src/features/portal/home-page.tsx
import type { Metadata } from "next";

import { ClosingCtaSection } from "./home/closing-cta-section";
import { CultureIntroSection } from "./home/culture-intro-section";
import { CuratedContentSection } from "./home/curated-content-section";
import { HeroSection } from "./home/hero-section";
import { LiveProofSection } from "./home/live-proof-section";
import { TeamStorySection } from "./home/team-story-section";
import { getArticles, getFeaturedMedia, getHomePage, getMilestones, getSiteSettingsGroup } from "../../lib/api";
import { buildHomePageContentModel } from "../../lib/home-page-content";
import { buildLocalizedPageMetadata, buildPageMetadata } from "../../lib/metadata";
import { groupToRecord } from "../../lib/settings";
import type { SiteLocale } from "../../lib/site-locale";
import { getLocalePrefix, isEnglishLocale } from "../../lib/site-locale";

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
  const localePrefix = getLocalePrefix(locale);
  const [page, articles, media, milestones, contactGroup] = await Promise.all([
    getHomePage(),
    getArticles({ featuredOnly: true, limit: 3 }),
    getFeaturedMedia(),
    getMilestones({ highlightOnly: true, limit: 4 }),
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

  return (
    <>
      <HeroSection hero={model.hero} localePrefix={localePrefix} />
      <LiveProofSection liveProof={model.liveProof} />
      <TeamStorySection teamStory={model.teamStory} />
      <CultureIntroSection cultureIntro={model.cultureIntro} />
      <CuratedContentSection curatedContent={model.curatedContent} localePrefix={localePrefix} />
      <ClosingCtaSection closingCta={model.closingCta} />
    </>
  );
}
```

- [ ] **Step 4: Run targeted tests and build verification**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- home-page-content.test.ts site-header.test.tsx`

Expected: PASS with homepage order and shell behavior tests succeeding.

Run: `cd /Users/huabi/code/FY/FY/web && npm run build`

Expected: PASS with the new homepage modules compiling successfully.

- [ ] **Step 5: Commit**

```bash
cd /Users/huabi/code/FY/FY
git add web/src/features/portal/home-page.tsx web/src/features/portal/home web/src/lib/home-page-content.ts web/src/lib/home-page-content.test.ts
git commit -m "feat: rebuild portal homepage into narrative sections"
```

---

### Task 6: Final Verification For This Slice

**Files:**
- No new files

- [ ] **Step 1: Run the full web test suite**

Run: `cd /Users/huabi/code/FY/FY/web && npm test`

Expected: PASS with all current web tests succeeding.

- [ ] **Step 2: Run production build verification**

Run: `cd /Users/huabi/code/FY/FY/web && npm run build`

Expected: PASS with a successful Next.js production build.

- [ ] **Step 3: Manual smoke check**

Run:

```bash
cd /Users/huabi/code/FY/FY/web
npm run dev
```

Expected manual checks:

- homepage header starts transparent
- homepage header becomes solid after scroll
- homepage reads in this order:
  - hero
  - live proof
  - team story
  - culture intro
  - curated content
  - closing CTA
- desktop navigation still works
- mobile navigation still opens and closes
- language switch still routes correctly

- [ ] **Step 4: Commit any final polish if needed**

```bash
cd /Users/huabi/code/FY/FY
git status --short
git add -A
git commit -m "chore: verify portal foundation and homepage redesign"
```

Only make this commit if manual-polish changes were actually needed after verification.

---

## Self-Review

### Spec coverage

- Portal shell structure: covered by Tasks 2 and 3
- Transparent floating navigation: covered by Task 2 and verification
- Homepage narrative order: covered by Tasks 4 and 5
- Homepage culture intro placement: covered by Task 5 test
- Homepage closing CTA: covered by Task 5 section module

### Placeholder scan

- No TODO or TBD markers remain
- All tasks include exact file paths
- All run steps include exact commands and expected outcomes

### Type consistency

- `HomePageContentModel` is defined before it is consumed by section components
- Shell link shape is consistent between `site-shell.tsx`, `site-header.tsx`, and `site-footer.tsx`


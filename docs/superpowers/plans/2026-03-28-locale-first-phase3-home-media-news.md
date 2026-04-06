# Locale First Home Media News Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Finish the remaining Locale First portal rollout by deduplicating `home`, `media`, `news`, and `news detail` into shared locale-aware implementations, then align any remaining bilingual seed data exposed during browser review.

**Architecture:** Keep the public URL structure unchanged while moving page rendering and metadata into shared feature components that accept a `SiteLocale`. Route files become locale wrappers only, and any remaining mixed-language content found during review is fixed at the data layer with a numbered SQL alignment migration so the current local database and future environments stay consistent.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript, MySQL seed SQL

---

### Task 1: Lock the scope for the final Locale First slice

**Files:**
- Create: `docs/superpowers/plans/2026-03-28-locale-first-phase3-home-media-news.md`

- [x] **Step 1: Record the remaining page surface**

This slice covers only:

```text
/
/en
/media
/en/media
/news
/en/news
/news/[slug]
/en/news/[slug]
```

- [x] **Step 2: Record the verification contract**

Every completion claim for this slice requires:

```bash
cd /Users/huabi/code/FY/FY/web
npm run build
```

and browser review of all eight routes above.

### Task 2: Shared media page

**Files:**
- Create: `web/src/features/portal/media-page.tsx`
- Modify: `web/src/app/media/page.tsx`
- Modify: `web/src/app/en/media/page.tsx`

- [x] **Step 1: Build the shared media feature component**

Move locale-aware rendering into one component:

```tsx
export async function getMediaPageMetadata(locale: SiteLocale): Promise<Metadata> { ... }

export async function MediaPortalPage({
  locale,
  searchParams,
}: {
  locale: SiteLocale;
  searchParams?: { type?: string };
}) { ... }
```

- [x] **Step 2: Keep route wrappers thin**

Expected wrapper shape:

```tsx
export default async function MediaPage({ searchParams }) {
  const params = (await searchParams) ?? {};
  return <MediaPortalPage locale="zh_CN" searchParams={params} />;
}
```

```tsx
export default async function EnglishMediaPage({ searchParams }) {
  const params = (await searchParams) ?? {};
  return <MediaPortalPage locale="en_US" searchParams={params} />;
}
```

- [x] **Step 3: Preserve locale-specific filter links**

Chinese links stay under `/media`; English links stay under `/en/media`.

### Task 3: Shared newsroom listing page

**Files:**
- Create: `web/src/features/portal/news-page.tsx`
- Modify: `web/src/app/news/page.tsx`
- Modify: `web/src/app/en/news/page.tsx`

- [x] **Step 1: Build the shared news listing feature**

Move category handling, featured story selection, CTA rendering, and metadata into one locale-aware module.

- [x] **Step 2: Keep Chinese and English route wrappers thin**

Each route file should only parse `searchParams`, pass `locale`, and export metadata.

- [x] **Step 3: Keep English article fallbacks intact**

English listing cards must still support:
- translated title/summary when present
- English fallback copy when translation is missing

### Task 4: Shared newsroom detail page

**Files:**
- Create: `web/src/features/portal/news-detail-page.tsx`
- Modify: `web/src/app/news/[slug]/page.tsx`
- Modify: `web/src/app/en/news/[slug]/page.tsx`

- [x] **Step 1: Build the shared article detail feature**

Move locale-aware banner labels, metadata, related reads, tags, and CTA logic into one shared feature file.

- [x] **Step 2: Keep locale-specific schema and metadata behavior**

Chinese detail uses Chinese metadata; English detail uses localized metadata and localized schema.

- [x] **Step 3: Preserve empty English translation behavior**

When an English article translation is missing, the page must still render safely with the existing English placeholder copy.

### Task 5: Shared homepage

**Files:**
- Create: `web/src/features/portal/home-page.tsx`
- Modify: `web/src/app/page.tsx`
- Modify: `web/src/app/en/page.tsx`

- [x] **Step 1: Build the shared homepage feature**

Move hero, intro, pillars, spotlight, article rail, milestones, scenarios, and CTA rendering into one locale-aware component.

- [x] **Step 2: Keep English route behavior without separate layout drift**

The English homepage should use the same module structure as Chinese while still preserving locale-specific fallback copy and links.

- [x] **Step 3: Preserve homepage asset formatting**

Keep current media rendering, byte formatting, and contact info behavior intact while moving them into the shared feature.

### Task 6: Data alignment for any remaining mixed-language labels

**Files:**
- Create: `infra/sql/019_locale_first_home_media_news_alignment.sql`

- [x] **Step 1: Inspect browser findings after the shared refactor**

If Chinese pages still show English-first labels from `props_json`, record the exact sections and keys before patching.

- [x] **Step 2: Add a numbered SQL alignment migration**

Patch only the sections proven by browser review to need `zh base + *_en` alignment.

- [x] **Step 3: Apply the migration to the local FY MySQL database**

Run:

```bash
docker exec -i fy-mysql mysql --default-character-set=utf8mb4 -uroot -p123456 fengyun < /Users/huabi/code/FY/FY/infra/sql/019_locale_first_home_media_news_alignment.sql
```

### Task 7: Full verification

**Files:**
- Verify only

- [x] **Step 1: Run a fresh production build**

Run:

```bash
cd /Users/huabi/code/FY/FY/web
npm run build
```

Expected:
- exit code `0`
- all eight routes compile cleanly

- [x] **Step 2: Start the standalone web preview**

Run:

```bash
cd /Users/huabi/code/FY/FY/web
npm run build
mkdir -p .next/standalone/.next/static
cp -R .next/static/. .next/standalone/.next/static/
cd .next/standalone
node server.js
```

- [x] **Step 3: Browser-review all target routes**

Check:
- correct page title language
- no console errors
- no route-level 404/500
- locale-specific CTA labels and links
- no Chinese page showing English-first labels unless explicitly intended

### Task 8: Final rollout summary

**Files:**
- Update: `docs/superpowers/plans/2026-03-28-locale-first-phase3-home-media-news.md`

- [x] **Step 1: Mark all completed steps**

- [x] **Step 2: Report the completed Locale First coverage**

Expected final coverage summary:
- `about`
- `contact`
- `team`
- `culture`
- `media`
- `news`
- `news detail`
- `home`

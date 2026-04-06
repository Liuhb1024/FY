# Portal Hybrid I18n Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 为 FY 门户建立“代码字典负责固定 UI、数据库负责可运营内容”的中英文国际化结构，并将现有门户页面收口到该方案。

**Status:** Completed on 2026-03-28

**Architecture:** 新增一个集中式 `portal-copy` 文案字典作为门户固定 UI 单一来源；共享门户页面继续读取数据库双语字段承载可运营内容；所有门户页面和站点壳子统一通过 locale 选择代码字典和数据字段，避免样式层、结构层、内容层耦合。

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript, MySQL seed SQL

---

### Task 1: Add the portal fixed-copy dictionary

**Files:**
- Create: `web/src/lib/portal-copy.ts`

- [x] **Step 1: Add typed portal locale copy groups**
- [x] **Step 2: Export shell copy and per-page copy helpers**
- [x] **Step 3: Keep the dictionary focused on fixed UI only**

### Task 2: Move shell/UI chrome strings into the dictionary

**Files:**
- Modify: `web/src/components/site-shell.tsx`

- [x] **Step 1: Replace header/mobile/footer inline bilingual strings**
- [x] **Step 2: Keep navigation labels data-driven from portal navigation records**
- [x] **Step 3: Verify language switcher and footer CTA still resolve correct locale paths**

### Task 3: Move about/contact/team/culture fixed UI strings into the dictionary

**Files:**
- Modify: `web/src/features/portal/about-page.tsx`
- Modify: `web/src/features/portal/contact-page.tsx`
- Modify: `web/src/features/portal/team-page.tsx`
- Modify: `web/src/features/portal/culture-page.tsx`

- [x] **Step 1: Replace page chrome, empty state, CTA, and section-eyebrow literals with dictionary lookups**
- [x] **Step 2: Leave editable portal content on `getStringPropForLocale` and page bilingual fields**
- [x] **Step 3: Keep existing locale-aware route wrappers unchanged**

### Task 4: Move home/media/news/detail fixed UI strings into the dictionary

**Files:**
- Modify: `web/src/features/portal/home-page.tsx`
- Modify: `web/src/features/portal/media-page.tsx`
- Modify: `web/src/features/portal/news-page.tsx`
- Modify: `web/src/features/portal/news-detail-page.tsx`

- [x] **Step 1: Replace remaining inline fixed labels, placeholders, CTA labels, and empty-state copy**
- [x] **Step 2: Keep article/body/content fallbacks unchanged where English translations are intentionally absent**
- [x] **Step 3: Preserve current locale-first behavior and DB bilingual reads**

### Task 5: Rebuild and browser-audit the portal

**Files:**
- Verify only

- [x] **Step 1: Run a fresh production build**
Run: `cd /Users/huabi/code/FY/FY/web && npm run build`
Expected: exit code `0`

- [x] **Step 2: Start the standalone preview**
Run: `node server.js` from `/Users/huabi/code/FY/FY/web/.next/standalone`
Expected: local preview on `http://127.0.0.1:3000`

- [x] **Step 3: Browser-review representative portal pages**
Check at minimum:
- `/`
- `/en`
- `/about`
- `/en/about`
- `/contact`
- `/en/contact`
- `/team`
- `/en/team`
- `/culture`
- `/en/culture`
- `/media`
- `/en/media`
- `/news`
- `/en/news`
- `/news/yingge-cultural-rhythm`
- `/en/news/yingge-cultural-rhythm`

Expected:
- correct language in page title and fixed UI
- no console errors
- Chinese pages do not leak English fixed UI labels

### Task 6: Mark progress and summarize coverage

**Files:**
- Update: `docs/superpowers/plans/2026-03-28-portal-i18n-hybrid-implementation.md`

- [x] **Step 1: Mark completed steps**
- [x] **Step 2: Record final coverage for the portal i18n hybrid scheme**

## Final Coverage

Completed portal coverage:

- `site-shell`
- `home`
- `about`
- `contact`
- `team`
- `culture`
- `media`
- `news`
- `news detail`

Hybrid i18n structure now in place:

- Fixed UI strings live in `web/src/lib/portal-copy.ts`
- Editable portal content remains on bilingual DB fields and section props
- Portal pages use shared locale-aware implementations instead of duplicated zh/en templates
- Milestones now support bilingual fields across SQL, API, admin, and web rendering

Verification completed:

- `web`: `npm run build` passed
- `admin`: `npm run build` passed
- `api`: `python -m compileall app` passed
- Browser audit completed across 16 representative zh/en portal routes with `200` responses, `0` console errors, and no mixed-language fixed UI leakage

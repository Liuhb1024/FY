# Locale First Team Culture Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Complete the second Locale First refactor slice by deduplicating the `team` and `culture` portal pages into shared locale-aware implementations, then verify the result with a fresh build and browser review.

**Architecture:** Keep the public URLs unchanged (`/team`, `/en/team`, `/culture`, `/en/culture`) while moving rendering logic into shared feature components that accept a `SiteLocale`. Route files become thin wrappers for metadata and rendering only. Verification for this slice uses the project’s existing safety net: a fresh Next.js production build plus manual browser review, because the web app does not currently include an automated page-render test harness.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript

---

### Task 1: Lock the current slice plan and boundary

**Files:**
- Create: `docs/superpowers/plans/2026-03-28-locale-first-phase2-team-culture.md`

- [x] **Step 1: Record the implementation boundary**

Document that this slice only covers `team` and `culture`, and that `home / media / news` are explicitly deferred to later slices.

- [x] **Step 2: Record the verification contract**

Document that every completion claim for this slice requires:

```bash
cd /Users/huabi/code/FY/FY/web
npm run build
```

and a real browser pass over:

```text
/team
/en/team
/culture
/en/culture
```

### Task 2: Wire the shared team page

**Files:**
- Modify: `web/src/app/team/page.tsx`
- Modify: `web/src/app/en/team/page.tsx`
- Existing shared file: `web/src/features/portal/team-page.tsx`

- [x] **Step 1: Replace the Chinese route with a thin locale wrapper**

Expected route shape:

```tsx
import { TeamPortalPage, getTeamPageMetadata } from "../../features/portal/team-page";

export default function TeamPage() {
  return <TeamPortalPage locale="zh_CN" />;
}

export async function generateMetadata() {
  return getTeamPageMetadata("zh_CN");
}
```

- [x] **Step 2: Replace the English route with a thin locale wrapper**

Expected route shape:

```tsx
import { TeamPortalPage, getTeamPageMetadata } from "../../../features/portal/team-page";

export default function EnglishTeamPage() {
  return <TeamPortalPage locale="en_US" />;
}

export async function generateMetadata() {
  return getTeamPageMetadata("en_US");
}
```

- [x] **Step 3: Verify there is no duplicated page logic left in route files**

The route files should only contain imports, wrapper components, and metadata exports.

### Task 3: Wire the shared culture page

**Files:**
- Modify: `web/src/app/culture/page.tsx`
- Modify: `web/src/app/en/culture/page.tsx`
- Existing shared file: `web/src/features/portal/culture-page.tsx`

- [x] **Step 1: Replace the Chinese route with a thin locale wrapper**

Expected route shape:

```tsx
import { CulturePortalPage, getCulturePageMetadata } from "../../features/portal/culture-page";

export default function CulturePage() {
  return <CulturePortalPage locale="zh_CN" />;
}

export async function generateMetadata() {
  return getCulturePageMetadata("zh_CN");
}
```

- [x] **Step 2: Replace the English route with a thin locale wrapper**

Expected route shape:

```tsx
import { CulturePortalPage, getCulturePageMetadata } from "../../../features/portal/culture-page";

export default function EnglishCulturePage() {
  return <CulturePortalPage locale="en_US" />;
}

export async function generateMetadata() {
  return getCulturePageMetadata("en_US");
}
```

- [x] **Step 3: Verify locale-aware data reads stay inside the shared component**

Route files should not contain any direct section parsing, fallback text logic, or content fetch branching.

### Task 4: Run build verification for this slice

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
- Next.js production build completes successfully

- [x] **Step 2: If build fails, fix only the failing slice**

Typical failure classes to inspect:
- bad imports after route wrapper rewrites
- invalid locale helper usage in shared feature files
- TypeScript errors caused by new locale-aware section helpers

### Task 5: Run browser self-review

**Files:**
- Verify only

- [x] **Step 1: Start the built standalone site**

Use the known production-review flow for this repo:

```bash
cd /Users/huabi/code/FY/FY/web
npm run build
rm -rf .next/standalone/.next/static
cp -R .next/static .next/standalone/.next/
cd .next/standalone
node server.js
```

- [x] **Step 2: Review the four target routes**

Check:
- page title language is correct
- no console errors
- no route-level 404/500
- locale-specific CTA labels and hero labels are correct
- shared templates did not regress Chinese or English copy fallbacks

- [x] **Step 3: Record remaining issues clearly**

If mixed-language strings remain, distinguish:
- code fallback bug
- CMS / page section data problem

### Task 6: Report progress and next slice

**Files:**
- Update: `docs/superpowers/plans/2026-03-28-locale-first-phase2-team-culture.md`

- [x] **Step 1: Mark completed steps in the plan**

- [x] **Step 2: Report current progress against the broader Locale First rollout**

Expected report format:
- completed this slice
- tested this slice
- audited this slice
- next slice candidates: `media`, `home`, `news`, `news detail`

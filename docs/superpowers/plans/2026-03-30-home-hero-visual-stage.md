# Home Hero Visual Stage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans or superpowers:subagent-driven-development to execute this plan step-by-step. Track progress with checkbox updates and verify before claiming completion.

**Goal:** Rebuild the homepage Hero right-side visual area into a homepage-owned bilingual visual stage with direct upload from `门户页面 -> 首页编辑`, user-controlled slide switching, and trust-signal cards replacing CMS-facing stat blocks.

**Architecture:** Keep homepage content driven by portal page sections, add one new homepage section `hero-visual-stage`, extend the admin page editor with a dedicated field type for structured hero visual items, reuse the existing admin upload/COS route for files, and render the interactive visual stage through a focused client component on the web app.

**Tech Stack:** FastAPI upload endpoints (existing), React 19, Vite admin, Next.js 15 web, TypeScript, Ant Design, Vitest, Testing Library

---

## File Structure

**Modify**

- `/Users/huabi/code/FY/FY/admin/src/App.tsx`
- `/Users/huabi/code/FY/FY/admin/src/components/PortalPageEditor.tsx`
- `/Users/huabi/code/FY/FY/admin/src/hooks/useAdminContentActions.ts`
- `/Users/huabi/code/FY/FY/admin/src/lib/portal-blueprints.ts`
- `/Users/huabi/code/FY/FY/admin/src/styles.css`
- `/Users/huabi/code/FY/FY/web/src/app/globals.css`
- `/Users/huabi/code/FY/FY/web/src/features/portal/home-page.tsx`
- `/Users/huabi/code/FY/FY/web/src/lib/page-sections.ts`

**Create**

- `/Users/huabi/code/FY/FY/admin/src/lib/hero-visual-stage.ts`
- `/Users/huabi/code/FY/FY/admin/src/lib/hero-visual-stage.test.ts`
- `/Users/huabi/code/FY/FY/admin/src/components/PortalPageEditor.test.tsx`
- `/Users/huabi/code/FY/FY/web/src/features/portal/home-hero-visual-stage.tsx`

**Verify**

- `cd /Users/huabi/code/FY/FY/admin && npm test`
- `cd /Users/huabi/code/FY/FY/admin && npm run build`
- `cd /Users/huabi/code/FY/FY/web && npm run build`
- Manual browser regression on homepage editor and portal homepage hero

---

## Task 1: Add homepage visual stage section contract

**Files:**

- Modify: `/Users/huabi/code/FY/FY/admin/src/lib/portal-blueprints.ts`
- Create: `/Users/huabi/code/FY/FY/admin/src/lib/hero-visual-stage.ts`
- Create: `/Users/huabi/code/FY/FY/admin/src/lib/hero-visual-stage.test.ts`

- [ ] **Step 1: Write failing helper tests for hero visual stage normalization**

Cover these behaviors:

- empty props produce an empty item list and disabled autoplay by default
- malformed items are filtered or normalized safely
- enabled items are sorted by `sort_order`
- bilingual field fallback behavior is stable for admin previews

- [ ] **Step 2: Add a shared hero visual stage type and helpers**

Create a small shared helper module that defines:

- `HeroVisualStageItem`
- `HeroTrustSignalItem`
- `normalizeHeroVisualStageProps`

This module should accept loose section props and return safe, typed arrays for editor and renderer use.

- [ ] **Step 3: Extend the homepage blueprint**

Add a new homepage module:

- `sectionKey: "hero-visual-stage"`
- label: `Hero 视觉舞台`

The module should expose a dedicated custom field kind instead of flattening item fields into ad hoc text inputs.

---

## Task 2: Build admin-side visual stage editor with direct upload

**Files:**

- Modify: `/Users/huabi/code/FY/FY/admin/src/components/PortalPageEditor.tsx`
- Modify: `/Users/huabi/code/FY/FY/admin/src/App.tsx`
- Modify: `/Users/huabi/code/FY/FY/admin/src/hooks/useAdminContentActions.ts`
- Modify: `/Users/huabi/code/FY/FY/admin/src/styles.css`
- Create: `/Users/huabi/code/FY/FY/admin/src/components/PortalPageEditor.test.tsx`

- [ ] **Step 1: Write a failing editor test for the new field type**

Cover these interactions:

- homepage editor renders the `Hero 视觉舞台` module
- users can add a visual item
- users can update Chinese title/body and English title/body
- users can add trust signals

- [ ] **Step 2: Add a dedicated `visualStage` field kind to the editor**

Extend the editor renderer so the new field kind supports:

- multiple visual items
- bilingual text inputs
- CTA text/link inputs
- enable toggle and sort order
- trust signal list editing
- autoplay toggle and transition duration

- [ ] **Step 3: Reuse the existing upload route from homepage editor**

Expose a focused upload callback from `useAdminContentActions` and pass it into `PortalPageEditor`.

Upload flow expectations:

- user uploads directly inside homepage editor
- file goes through the existing admin upload/COS route
- returned public URL is written into the current hero visual item
- no dependency on selecting from global media library

- [ ] **Step 4: Polish the editor UX**

Make the new editor block feel like a real visual-stage workspace:

- item cards
- clear bilingual grouping
- preview thumbnail
- add/remove/reorder affordances

---

## Task 3: Render the new homepage hero visual stage

**Files:**

- Modify: `/Users/huabi/code/FY/FY/web/src/features/portal/home-page.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/lib/page-sections.ts`
- Create: `/Users/huabi/code/FY/FY/web/src/features/portal/home-hero-visual-stage.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/app/globals.css`

- [ ] **Step 1: Parse the new section props safely on the web side**

Add a small helper in `page-sections.ts` so homepage rendering can read:

- visual items
- trust signals
- autoplay / transition settings

- [ ] **Step 2: Move Hero interactivity into a focused client component**

Create `home-hero-visual-stage.tsx` as a client component responsible for:

- active visual switching
- image/video rendering
- optional gentle autoplay if enabled
- reduced-motion-safe transitions
- mobile-friendly layout behavior

- [ ] **Step 3: Replace the old stats cards with trust signals**

Remove:

- `当前模块`
- `内容`
- `视觉`

Replace them with:

- 3 visitor-facing trust signal cards
- visual navigation metadata if helpful

- [ ] **Step 4: Keep a safe fallback**

If the new section has no enabled visual items, the homepage should still render cleanly using the old hero copy without crashing. A fallback visual shell is acceptable; silently depending on portal media is not.

---

## Task 4: Integrate, migrate defaults, and verify end-to-end

**Files:**

- Modify: `/Users/huabi/code/FY/FY/admin/src/lib/portal-blueprints.ts`
- Modify: `/Users/huabi/code/FY/FY/admin/src/components/PortalPageEditor.tsx`
- Modify: `/Users/huabi/code/FY/FY/web/src/features/portal/home-page.tsx`

- [ ] **Step 1: Seed homepage defaults**

Provide sensible empty/default values for:

- one hero visual item shell
- three trust signal shells
- autoplay disabled

This keeps the editor from feeling blank on first open.

- [ ] **Step 2: Run test suites**

Run:

```bash
cd /Users/huabi/code/FY/FY/admin && npm test
cd /Users/huabi/code/FY/FY/admin && npm run build
cd /Users/huabi/code/FY/FY/web && npm run build
```

Expected:

- new admin helper/editor tests pass
- admin build passes
- web build passes with the new client hero component

- [ ] **Step 3: Manual regression**

Verify in browser:

- homepage editor can add/upload/update visual items
- save persists the new section payload
- homepage right-side hero visual switches correctly
- trust signals replace the old stat cards
- Chinese and English portal pages both read the correct language fields

- [ ] **Step 4: Record residual risks**

If manual regression reveals edge cases such as video autoplay policies or missing existing homepage data, document them explicitly before closeout.

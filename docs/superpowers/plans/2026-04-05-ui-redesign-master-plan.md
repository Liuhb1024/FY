# Portal And Admin UI Redesign Master Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the Fengyun portal and admin UI around the approved redesign spec while keeping color usage intact and shipping the work in reviewable, testable slices.

**Architecture:** Treat this as a staged redesign program rather than one giant code pass. The portal keeps using Next.js App Router and the admin keeps using Vite + React + Ant Design, but both will be refactored toward page-owned feature modules, shared shell/layout primitives, and page-specific admin workspaces that map directly to the portal IA.

**Tech Stack:** Next.js 15, React 19, TypeScript, Vite 6, Ant Design 5, Ant Design Pro, Vitest, Testing Library, FastAPI, pytest

---

## 1. Scope Split

This redesign is too large for a single execution plan. Implementation should be split into separate execution plans, one per subsystem or phase:

1. Portal foundation
2. Portal homepage
3. Portal narrative pages
4. Portal news and article detail
5. Portal media and contact
6. Admin shell and dashboard
7. Admin portal page editors
8. Admin news workspace with WeChat import
9. Admin media workspace
10. Admin leads and settings
11. Final QA, polish, and regression verification

Each phase should produce working software on its own and should be planned in detail before code starts.

---

## 2. Target Code Directory

The goal is not a blind rewrite of everything. It is a controlled re-organization that makes portal pages and admin workspaces easier to reason about and extend.

### 2.1 Top level

```text
FY/
├── README.md
├── docs/
│   └── superpowers/
│       ├── specs/
│       └── plans/
├── web/
├── admin/
├── api/
└── infra/
```

### 2.2 Portal target structure

```text
web/
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── about/page.tsx
│   │   ├── culture/page.tsx
│   │   ├── news/page.tsx
│   │   ├── media/page.tsx
│   │   ├── contact/page.tsx
│   │   └── news/[slug]/page.tsx
│   ├── components/
│   │   ├── shell/
│   │   │   ├── site-header.tsx
│   │   │   ├── site-footer.tsx
│   │   │   └── site-shell.tsx
│   │   ├── editorial/
│   │   ├── content/
│   │   └── feedback/
│   ├── features/
│   │   ├── portal/
│   │   │   ├── home/
│   │   │   ├── about/
│   │   │   ├── culture/
│   │   │   ├── news/
│   │   │   ├── media/
│   │   │   └── contact/
│   │   └── analytics/
│   ├── lib/
│   │   ├── api/
│   │   ├── content/
│   │   ├── metadata/
│   │   ├── localization/
│   │   └── settings/
│   └── styles/
│       ├── tokens.css
│       ├── shell.css
│       ├── editorial.css
│       └── pages/
```

### 2.3 Admin target structure

```text
admin/
├── src/
│   ├── app/
│   │   ├── shell/
│   │   ├── navigation/
│   │   └── dashboard/
│   ├── components/
│   │   ├── shared/
│   │   ├── forms/
│   │   └── editors/
│   ├── features/
│   │   ├── overview/
│   │   ├── portal-pages/
│   │   │   ├── home-editor/
│   │   │   ├── about-editor/
│   │   │   ├── culture-editor/
│   │   │   └── contact-editor/
│   │   ├── news/
│   │   ├── media/
│   │   ├── leads/
│   │   └── settings/
│   ├── hooks/
│   ├── lib/
│   │   ├── api/
│   │   ├── workspace/
│   │   ├── dashboard/
│   │   └── portal-editors/
│   ├── test/
│   └── styles/
│       ├── tokens.css
│       ├── shell.css
│       ├── dashboard.css
│       └── workspaces.css
```

### 2.4 API target structure

The API does not need a broad rewrite, but the redesign will benefit from cleaner boundaries around page-driven content payloads.

```text
api/
├── app/
│   ├── api/
│   ├── core/
│   ├── db/
│   ├── schemas/
│   └── services/
│       ├── translation/
│       ├── portal/
│       ├── news_import/
│       └── media_curations/
```

The first API additions should be incremental service modules rather than a full route rewrite.

---

## 3. Working Rules For Every Development Slice

Every implementation slice must follow this loop:

1. Confirm scope for the slice
2. Write a focused execution plan for that slice
3. Use the right supporting skills before coding
4. Implement in small reviewable steps
5. Run targeted tests during development
6. Run broader verification before claiming completion
7. Summarize what changed and what still needs follow-up

### 3.1 Required skills by situation

- `brainstorming`
  Use before any new design or behavior change that is not already approved.

- `writing-plans`
  Use before each coding phase to produce the exact implementation plan.

- `test-driven-development`
  Use before implementing a feature or bugfix where tests can be written first.

- `systematic-debugging`
  Use before fixing any bug, regression, or unexpected behavior.

- `verification-before-completion`
  Use before claiming a slice is complete or stable.

- `requesting-code-review`
  Use when a major slice is complete and ready for a final pass.

- `subagent-driven-development`
  Use for larger phases with multiple independent tasks.

### 3.2 Testing rule

No slice is considered done without explicit verification evidence.

Portal slice minimum:

- targeted component or page tests
- build verification where touched

Admin slice minimum:

- targeted Vitest or Testing Library tests
- build verification where touched

API slice minimum:

- targeted pytest coverage for new behavior

### 3.3 Planning rule

Before each real implementation slice, produce a dedicated plan file under:

`docs/superpowers/plans/`

The plan should be phase-specific, not generic.

---

## 4. Program Roadmap

### Phase 1: Portal Foundation

**Outcome:** A stable shell and module structure that supports the redesign without forcing page-level work to happen inside the old large files.

**Files expected to change:**

- Modify: `web/src/components/site-shell.tsx`
- Create: `web/src/components/shell/site-header.tsx`
- Create: `web/src/components/shell/site-footer.tsx`
- Create: `web/src/styles/tokens.css`
- Create: `web/src/styles/shell.css`
- Create: `web/src/styles/editorial.css`
- Modify: `web/src/app/layout.tsx`

**Deliverables:**

- simplified shell ownership
- transparent-to-solid header behavior scaffold
- editorial spacing primitives
- page-level CSS organization

**Tests to require later:**

- shell rendering tests
- navigation state tests
- build verification with `npm run build`

### Phase 2: Portal Homepage

**Outcome:** Ship the approved cinematic homepage structure.

**Files expected to change:**

- Modify: `web/src/features/portal/home-page.tsx`
- Create: `web/src/features/portal/home/hero-section.tsx`
- Create: `web/src/features/portal/home/live-proof-section.tsx`
- Create: `web/src/features/portal/home/team-story-section.tsx`
- Create: `web/src/features/portal/home/culture-intro-section.tsx`
- Create: `web/src/features/portal/home/curated-content-section.tsx`
- Create: `web/src/features/portal/home/closing-cta-section.tsx`
- Create: `web/src/styles/pages/home.css`

**Tests to require later:**

- homepage section rendering tests
- locale-aware CTA link tests
- build verification

### Phase 3: Portal Narrative Pages

**Outcome:** Ship About Fengyun and Yingge Culture as editorial narrative pages.

**Files expected to change:**

- Modify: `web/src/features/portal/about-page.tsx`
- Modify: `web/src/features/portal/culture-page.tsx`
- Create: `web/src/features/portal/about/`
- Create: `web/src/features/portal/culture/`
- Create: `web/src/styles/pages/about.css`
- Create: `web/src/styles/pages/culture.css`

**Tests to require later:**

- page section order tests
- navigation exit-link tests
- build verification

### Phase 4: News And Article Detail

**Outcome:** Ship the editorial news listing and article-reading experience that supports imported WeChat content gracefully.

**Files expected to change:**

- Modify: `web/src/features/portal/news-page.tsx`
- Modify: `web/src/features/portal/news-detail-page.tsx`
- Create: `web/src/features/portal/news/feature-grid.tsx`
- Create: `web/src/features/portal/news/article-list.tsx`
- Create: `web/src/features/portal/news/article-layout.tsx`
- Create: `web/src/styles/pages/news.css`
- Create: `web/src/styles/pages/article.css`

**Tests to require later:**

- featured layout rendering tests
- article support-rail tests
- imported-content rendering tests

### Phase 5: Media And Contact

**Outcome:** Ship the curated media showcase and split-structure contact page.

**Files expected to change:**

- Modify: `web/src/features/portal/media-page.tsx`
- Modify: `web/src/features/portal/contact-page.tsx`
- Create: `web/src/features/portal/media/`
- Create: `web/src/features/portal/contact/`
- Create: `web/src/styles/pages/media.css`
- Create: `web/src/styles/pages/contact.css`

**Tests to require later:**

- media filter/tab tests
- contact grouped-form tests
- submit success/failure behavior tests

### Phase 6: Admin Shell And Dashboard

**Outcome:** Reframe the admin as a portal-mapped operating console.

**Files expected to change:**

- Modify: `admin/src/App.tsx`
- Create: `admin/src/app/shell/`
- Create: `admin/src/app/navigation/`
- Create: `admin/src/app/dashboard/`
- Create: `admin/src/styles/shell.css`
- Create: `admin/src/styles/dashboard.css`

**Tests to require later:**

- workspace routing tests
- dashboard priority rendering tests
- build verification with `npm run build`

### Phase 7: Admin Portal Page Editors

**Outcome:** Replace abstract portal editing with page-owned workbenches for Home, About, Culture, and Contact.

**Files expected to change:**

- Modify: `admin/src/components/PortalPageEditor.tsx`
- Create: `admin/src/features/portal-pages/home-editor/`
- Create: `admin/src/features/portal-pages/about-editor/`
- Create: `admin/src/features/portal-pages/culture-editor/`
- Create: `admin/src/features/portal-pages/contact-editor/`
- Create: `admin/src/lib/portal-editors/`
- Create: `admin/src/styles/workspaces.css`

**Tests to require later:**

- section-card expand/collapse tests
- page-goal hint tests
- field grouping and save tests

### Phase 8: Admin News Workspace

**Outcome:** Build the table-based news workspace with visible import/create actions and drawer-based WeChat import.

**Files expected to change:**

- Modify: `admin/src/components/ArticlesTab.tsx`
- Create: `admin/src/features/news/`
- Create: `admin/src/features/news/import-drawer.tsx`
- Create: `admin/src/features/news/featured-layout-panel.tsx`
- Modify: `admin/src/hooks/useAdminContentActions.ts`
- Create: `api/app/services/news_import/`

**Tests to require later:**

- import drawer parsing-state tests
- preview and import settings tests
- API parse/import tests

### Phase 9: Admin Media Workspace

**Outcome:** Build the hybrid media library plus front-end curation controls.

**Files expected to change:**

- Modify: `admin/src/components/MediaTab.tsx`
- Create: `admin/src/features/media/`
- Create: `admin/src/features/media/curation-panel.tsx`
- Create: `api/app/services/media_curations/`

**Tests to require later:**

- grid/table switch tests
- curation quick-config tests
- API payload shape tests if needed

### Phase 10: Leads And Settings

**Outcome:** Build the lightweight operations experience for leads and keep settings split and simple.

**Files expected to change:**

- Modify: `admin/src/components/LeadsTab.tsx`
- Modify: `admin/src/components/SettingsTab.tsx`
- Create: `admin/src/features/leads/`
- Create: `admin/src/features/settings/`

**Tests to require later:**

- table/card view switching tests
- drawer detail tests
- settings group save tests

### Phase 11: Final Verification And Polish

**Outcome:** Confirm the redesign is stable, coherent, and production-ready enough for staged rollout.

**Verification requirements:**

- `cd /Users/huabi/code/FY/FY/web && npm run build`
- `cd /Users/huabi/code/FY/FY/admin && npm run test`
- `cd /Users/huabi/code/FY/FY/admin && npm run build`
- `cd /Users/huabi/code/FY/FY/api && pytest`
- manual smoke pass of:
  - homepage
  - about
  - culture
  - news list
  - article detail
  - media
  - contact
  - admin dashboard
  - portal page editors
  - news import flow
  - leads drawer flow

---

## 5. First Slice Recommendation

Start with:

- Portal foundation
- Portal homepage

Reason:

- this locks the visual language for the portal
- this gives the rest of the portal pages a stable shell and spacing system
- this avoids redesigning secondary pages on top of unstable primitives

---

## 6. Per-Slice Execution Contract

Before I implement any slice, I will do all of the following:

- write a dedicated phase plan
- name the skills I am using
- define exact test commands before editing
- implement in small steps
- run tests before claiming success
- summarize what changed and what remains

This is the default operating contract for the redesign.


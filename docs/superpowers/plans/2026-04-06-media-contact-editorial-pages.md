# Media And Contact Editorial Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the public `风采媒体` and `联系合作` pages into the approved editorial layouts: a mixed-media showcase page with curation-first composition, and a collaboration page that leads with trust before the grouped inquiry form.

**Architecture:** Keep `web/src/features/portal/media-page.tsx` and `web/src/features/portal/contact-page.tsx` as server entries, but move data shaping into typed content-model helpers and render through focused `portal/media/` and `portal/contact/` components. Add page-specific style layers so both pages can evolve independently from the shared shell and earlier homepage/about/culture/news styling.

**Tech Stack:** Next.js App Router, React 19 server components, TypeScript, Vitest, existing portal copy / settings / page-section helpers.

---

### Task 1: Lock the approved media and contact layouts in red tests

**Files:**
- Create: `web/src/features/portal/media/media-page.test.tsx`
- Create: `web/src/features/portal/contact/contact-page.test.tsx`
- Create: `web/src/lib/media-page-content.test.ts`
- Create: `web/src/lib/contact-page-content.test.ts`

- [ ] **Step 1: Write the failing media page render tests**

```tsx
it("renders the media page with a multi-media collage opening and curated showcase layout", async () => {
  const html = renderToStaticMarkup(await MediaPortalPage({ locale: "zh_CN" }));

  expect(html).toContain("media-editorial-page");
  expect(html).toContain("media-collage-hero");
  expect(html).toContain("media-curation-layout");
  expect(html).toContain("media-curation-layout__grid");
});
```

- [ ] **Step 2: Write the failing contact page render tests**

```tsx
it("renders the contact page as trust-first collaboration layout with grouped form", async () => {
  const html = renderToStaticMarkup(await ContactPortalPage({ locale: "zh_CN" }));

  expect(html).toContain("contact-editorial-page");
  expect(html).toContain("contact-intro-layout");
  expect(html).toContain("contact-trust-grid");
  expect(html).toContain("contact-form-groups");
});
```

- [ ] **Step 3: Write failing content-model tests for media and contact**

```tsx
it("maps media content into hero collage, curated showcase and compact filters", () => {
  const model = buildMediaPageContentModel({ locale: "zh_CN", page, media, activeType: "all" });

  expect(model.hero.collage.length).toBeGreaterThan(0);
  expect(model.curation.featured).not.toBeNull();
  expect(model.curation.grid.length).toBeGreaterThan(0);
});

it("maps contact content into intro, trust cards and grouped form settings", () => {
  const model = buildContactPageContentModel({ locale: "zh_CN", page, contactGroup, socialGroup });

  expect(model.intro.directions.length).toBeGreaterThan(0);
  expect(model.trust.methods.length).toBeGreaterThan(0);
  expect(model.form.groups.length).toBeGreaterThan(0);
});
```

- [ ] **Step 4: Run the new tests to verify they fail before implementation exists**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/features/portal/media/media-page.test.tsx src/features/portal/contact/contact-page.test.tsx src/lib/media-page-content.test.ts src/lib/contact-page-content.test.ts`
Expected: FAIL because the new layout hooks and content-model helpers do not exist yet.

### Task 2: Extract typed media content model and mixed-media showcase composition

**Files:**
- Create: `web/src/lib/media-page-content.ts`
- Modify: `web/src/lib/media-page-content.test.ts`
- Modify: `web/src/features/portal/media-page.tsx`
- Create: `web/src/features/portal/media/media-collage-hero.tsx`
- Create: `web/src/features/portal/media/media-curation-layout.tsx`

- [ ] **Step 1: Write the failing model test assertions for media composition**

```tsx
expect(model.hero.collage[0].kind).toMatch(/image|video/);
expect(model.curation.featured?.title).toBeTruthy();
expect(model.filters.items.some((item) => item.active)).toBe(true);
expect(model.documents.items.length).toBeGreaterThanOrEqual(0);
```

- [ ] **Step 2: Run the media model test and verify it fails before implementation**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/lib/media-page-content.test.ts`
Expected: FAIL with module/function missing.

- [ ] **Step 3: Implement the minimal `buildMediaPageContentModel()` helper**

```ts
export type MediaPageContentModel = {
  hero: {
    kicker: string;
    headline: string;
    summary: string;
    asideLabel: string;
    asideValue: string;
    asideBody: string;
    collage: MediaVisualCard[];
  };
  curation: {
    featured: MediaVisualCard | null;
    grid: MediaVisualCard[];
  };
  filters: {
    active: string;
    items: FilterChip[];
  };
  documents: {
    headline: string;
    body: string;
    items: MediaDocumentCard[];
  };
  closing: {
    headline: string;
    body: string;
    primaryHref: string;
    secondaryHref: string;
  };
};
```

- [ ] **Step 4: Refactor `MediaPortalPage` to build the model and render through focused components**

```tsx
const model = buildMediaPageContentModel({ locale, page, media, activeType });

return (
  <main className="page-shell inner-page-shell media-editorial-page">
    <MediaCollageHero hero={model.hero} />
    <MediaCurationLayout model={model} />
  </main>
);
```

- [ ] **Step 5: Run the media page tests to verify they now pass**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/lib/media-page-content.test.ts src/features/portal/media/media-page.test.tsx`
Expected: PASS.

### Task 3: Extract typed contact content model and trust-first contact composition

**Files:**
- Create: `web/src/lib/contact-page-content.ts`
- Modify: `web/src/lib/contact-page-content.test.ts`
- Modify: `web/src/features/portal/contact-page.tsx`
- Create: `web/src/features/portal/contact/contact-intro-layout.tsx`
- Create: `web/src/features/portal/contact/contact-form-shell.tsx`

- [ ] **Step 1: Write the failing model test assertions for contact composition**

```tsx
expect(model.intro.headline).toBeTruthy();
expect(model.trust.methods[0].label).toBeTruthy();
expect(model.form.groups.map((group) => group.key)).toEqual([
  "identity",
  "event",
  "brief",
]);
```

- [ ] **Step 2: Run the contact model test and verify it fails before implementation**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/lib/contact-page-content.test.ts`
Expected: FAIL with module/function missing.

- [ ] **Step 3: Implement the minimal `buildContactPageContentModel()` helper**

```ts
export type ContactPageContentModel = {
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    summary: string;
    asideLabel: string;
    asideValue: string;
    asideBody: string;
  };
  intro: {
    headline: string;
    body: string;
    directions: string[];
    blocks: StoryBlock[];
  };
  trust: {
    methods: ContactMethodCard[];
    socialCards: ContactSocialCard[];
  };
  form: {
    heading: string;
    body: string;
    groups: ContactFormGroup[];
    config: ConfiguredFormProps;
  };
};
```

- [ ] **Step 4: Refactor `ContactPortalPage` to build the model and render through focused components**

```tsx
const model = buildContactPageContentModel({ locale, page, contactGroup, socialGroup });

return (
  <main className="page-shell inner-page-shell contact-editorial-page">
    <ContactIntroLayout model={model} />
    <ContactFormShell model={model} />
  </main>
);
```

- [ ] **Step 5: Run the contact page tests to verify they now pass**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/lib/contact-page-content.test.ts src/features/portal/contact/contact-page.test.tsx`
Expected: PASS.

### Task 4: Apply dedicated media and contact styling layers and run regression verification

**Files:**
- Create: `web/src/styles/pages/media.css`
- Create: `web/src/styles/pages/contact.css`
- Modify: `web/src/styles/portal-content.css`
- Modify: `web/src/features/portal/media/media-page.test.tsx`
- Modify: `web/src/features/portal/contact/contact-page.test.tsx`

- [ ] **Step 1: Extend the page tests to assert the dedicated style hooks**

```tsx
expect(html).toContain("media-editorial-page");
expect(html).toContain("media-collage-hero");
expect(html).toContain("contact-editorial-page");
expect(html).toContain("contact-form-groups");
```

- [ ] **Step 2: Run the page tests and confirm the style hooks fail before CSS integration**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/features/portal/media/media-page.test.tsx src/features/portal/contact/contact-page.test.tsx`
Expected: FAIL until the new class hooks and CSS imports are present.

- [ ] **Step 3: Add page-specific CSS for collage hero, curation grid, trust grid and grouped form shell**

```css
.media-collage-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(22rem, 0.9fr);
  gap: 24px;
}

.media-curation-layout {
  display: grid;
  gap: 24px;
}

.contact-intro-layout {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  gap: 24px;
}

.contact-form-groups {
  display: grid;
  gap: 20px;
}
```

- [ ] **Step 4: Import the new page style layers from `portal-content.css`**

```css
@import "./pages/contact.css";
@import "./pages/media.css";
```

- [ ] **Step 5: Run regression tests and production build**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/features/portal/media/media-page.test.tsx src/features/portal/contact/contact-page.test.tsx src/lib/media-page-content.test.ts src/lib/contact-page-content.test.ts src/lib/home-page-content.test.ts src/features/portal/home src/lib/about-page-content.test.ts src/features/portal/about/about-page.test.tsx src/lib/culture-page-content.test.ts src/features/portal/culture/culture-page.test.tsx src/features/portal/news/news-page.test.tsx src/features/portal/news/news-detail-page.test.tsx src/lib/news-page-content.test.ts src/lib/news-detail-content.test.ts`
Expected: PASS.

Run: `cd /Users/huabi/code/FY/FY/web && npm run build`
Expected: PASS.

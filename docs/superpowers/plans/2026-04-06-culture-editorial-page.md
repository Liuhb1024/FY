# Yingge Culture Editorial Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the public Yingge Culture page into the approved contemporary cultural understanding page with visual-first opening, interpretive narrative flow, Fengyun connection, and dual-exit closing while preserving locale-aware CMS content wiring.

**Architecture:** Keep `web/src/features/portal/culture-page.tsx` as the server entry that fetches page, article, and media data, but move composition into a typed culture-page content model and focused `culture/` section components. Preserve CMS-backed copy where available, use page-owned fallback copy only for the approved narrative bridges, and cover section order, localized exits, and editorial render markers with server-render tests.

**Tech Stack:** Next.js App Router, React 19 server components, TypeScript, Vitest, existing portal content helpers.

---

### Task 1: Lock the approved Yingge Culture narrative in tests

**Files:**
- Create: `web/src/features/portal/culture/culture-page.test.tsx`
- Create: `web/src/lib/culture-page-content.test.ts`
- Optional reference: `web/src/features/portal/about/about-page.test.tsx`

- [ ] **Step 1: Write the failing server-render tests for the approved culture narrative structure**

```tsx
it("renders the approved culture section order", async () => {
  const html = renderToStaticMarkup(await CulturePortalPage({ locale: "zh_CN" }));

  expect(html.indexOf("文化与节奏")).toBeLessThan(html.indexOf("英歌的力量来自哪里"));
  expect(html.indexOf("英歌的力量来自哪里")).toBeLessThan(html.indexOf("什么是英歌"));
  expect(html.indexOf("什么是英歌")).toBeLessThan(html.indexOf("当代意义"));
  expect(html.indexOf("当代意义")).toBeLessThan(html.indexOf("风云如何理解并呈现英歌"));
});

it("renders dual exit closing links to About and Media", async () => {
  const html = renderToStaticMarkup(await CulturePortalPage({ locale: "zh_CN" }));

  expect(html).toContain('href="/about"');
  expect(html).toContain('href="/media"');
});
```

- [ ] **Step 2: Run the new culture page tests to verify they fail against the current layout**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/features/portal/culture/culture-page.test.tsx`
Expected: FAIL because the current page structure does not match the approved narrative.

- [ ] **Step 3: Add a page-model test for the editorial section composition**

```tsx
it("maps culture sections into hero, force, definition, meaning, fengyun-bridge, and closing", () => {
  const model = buildCulturePageContentModel({
    locale: "zh_CN",
    page: culturePageFixture,
    articles: articleFixtureList,
    media: mediaFixtureList,
  });

  expect(model.sectionOrder).toEqual([
    "hero",
    "force",
    "definition",
    "meaning",
    "fengyun-bridge",
    "closing",
  ]);
});
```

- [ ] **Step 4: Run the content-model test to verify it fails before implementation exists**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/lib/culture-page-content.test.ts`
Expected: FAIL because the model helper/test file has not been created yet.

### Task 2: Extract a typed culture page content model from CMS-backed data

**Files:**
- Create: `web/src/lib/culture-page-content.ts`
- Create: `web/src/lib/culture-page-content.test.ts`
- Modify: `web/src/features/portal/culture-page.tsx`
- Reference: `web/src/lib/portal-copy.ts`
- Reference: `web/src/lib/page-sections.ts`

- [ ] **Step 1: Create the failing content-model test with fixtures**

```tsx
it("builds the culture-page editorial narrative model", () => {
  const model = buildCulturePageContentModel({
    locale: "zh_CN",
    page: culturePageFixture,
    articles: articleFixtureList,
    media: mediaFixtureList,
  });

  expect(model.hero.headline).toBe("英歌文化");
  expect(model.force.headline).toBe("英歌的力量来自哪里");
  expect(model.definition.headline).toBe("什么是英歌");
  expect(model.meaning.headline).toBe("当代意义");
  expect(model.fengyunBridge.headline).toBe("风云如何理解并呈现英歌");
  expect(model.closing.primary.href).toBe("/about");
  expect(model.closing.secondary.href).toBe("/media");
});
```

- [ ] **Step 2: Run the content-model test and verify it fails before implementation**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/lib/culture-page-content.test.ts`
Expected: FAIL with module/function missing.

- [ ] **Step 3: Implement the minimal `buildCulturePageContentModel()` helper**

```ts
export type CulturePageContentModel = {
  sectionOrder: ["hero", "force", "definition", "meaning", "fengyun-bridge", "closing"];
  hero: { kicker: string; headline: string; subtitle: string; summary: string; frameLabel: string; frameTitle: string; frameBody: string; };
  force: { kicker: string; headline: string; body: string; blocks: StoryBlock[]; featuredVisual: CultureVisual | null; };
  definition: { kicker: string; headline: string; body: string; highlights: string[]; };
  meaning: { kicker: string; headline: string; body: string; signals: string[]; relatedArticles: LocalizedArticleCard[]; };
  fengyunBridge: { kicker: string; headline: string; body: string; signals: string[]; };
  closing: { kicker: string; headline: string; body: string; primary: { label: string; href: string }; secondary: { label: string; href: string } };
};
```

- [ ] **Step 4: Refactor `CulturePortalPage` to fetch data, build the model, and hand off rendering**

```tsx
const model = buildCulturePageContentModel({
  locale,
  page,
  articles,
  media,
});

return <CultureNarrativePage locale={locale} model={model} />;
```

- [ ] **Step 5: Run the culture model and page tests to verify they now pass**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/lib/culture-page-content.test.ts src/features/portal/culture/culture-page.test.tsx`
Expected: PASS.

### Task 3: Build the editorial culture section components

**Files:**
- Create: `web/src/features/portal/culture/culture-narrative-page.tsx`
- Create: `web/src/features/portal/culture/culture-hero-section.tsx`
- Create: `web/src/features/portal/culture/culture-force-section.tsx`
- Create: `web/src/features/portal/culture/culture-definition-section.tsx`
- Create: `web/src/features/portal/culture/culture-meaning-section.tsx`
- Create: `web/src/features/portal/culture/culture-fengyun-bridge-section.tsx`
- Create: `web/src/features/portal/culture/culture-closing-section.tsx`
- Modify: `web/src/features/portal/culture/culture-page.test.tsx`

- [ ] **Step 1: Extend the failing page test to assert the new editorial structure markers**

```tsx
it("renders the editorial culture layout wrappers", async () => {
  const html = renderToStaticMarkup(await CulturePortalPage({ locale: "zh_CN" }));

  expect(html).toContain("culture-editorial-page");
  expect(html).toContain("culture-editorial-hero");
  expect(html).toContain("culture-force-grid");
  expect(html).toContain("culture-dual-exit");
});
```

- [ ] **Step 2: Run the page test to confirm the new structural assertions fail first**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/features/portal/culture/culture-page.test.tsx`
Expected: FAIL because the new component structure/class hooks do not exist yet.

- [ ] **Step 3: Implement the composed culture section components with visual-first editorial rhythm**

```tsx
export function CultureNarrativePage({ model, locale }: { model: CulturePageContentModel; locale: SiteLocale }) {
  return (
    <div className="page-shell inner-page-shell culture-editorial-page">
      <CultureHeroSection hero={model.hero} />
      <CultureForceSection force={model.force} />
      <CultureDefinitionSection definition={model.definition} locale={locale} />
      <CultureMeaningSection meaning={model.meaning} locale={locale} />
      <CultureFengyunBridgeSection fengyunBridge={model.fengyunBridge} />
      <CultureClosingSection closing={model.closing} />
    </div>
  );
}
```

- [ ] **Step 4: Verify the culture page renders the new structure and localized exits**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/features/portal/culture/culture-page.test.tsx`
Expected: PASS.

### Task 4: Apply page-specific styling for the visual-first cultural narrative

**Files:**
- Create: `web/src/styles/pages/culture.css`
- Modify: `web/src/styles/portal-content.css`
- Modify: `web/src/features/portal/culture/culture-page.test.tsx`

- [ ] **Step 1: Add a failing test that asserts the Culture page uses dedicated class hooks**

```tsx
it("uses culture-specific editorial class hooks", async () => {
  const html = renderToStaticMarkup(await CulturePortalPage({ locale: "zh_CN" }));

  expect(html).toContain("culture-editorial-page");
  expect(html).toContain("culture-editorial-rhythm");
});
```

- [ ] **Step 2: Run the page test and confirm the style hooks are not all present yet**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/features/portal/culture/culture-page.test.tsx`
Expected: FAIL until the classes/CSS import are added.

- [ ] **Step 3: Add dedicated Culture page CSS and import it through the portal style entry**

```css
.culture-editorial-page {
  display: grid;
  gap: clamp(2.5rem, 5vw, 5.5rem);
}

.culture-force-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(18rem, 0.9fr);
  gap: clamp(1.5rem, 3vw, 2.5rem);
}

.culture-signal-band {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
```

- [ ] **Step 4: Re-run the Culture page tests and confirm the dedicated styling hooks are rendered**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/features/portal/culture/culture-page.test.tsx`
Expected: PASS.

### Task 5: Run the full culture page verification suite

**Files:**
- Verify only: `web/src/lib/culture-page-content.ts`
- Verify only: `web/src/features/portal/culture-page.tsx`
- Verify only: `web/src/features/portal/culture/`
- Verify only: `web/src/styles/pages/culture.css`

- [ ] **Step 1: Run the Culture-specific test suite**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/lib/culture-page-content.test.ts src/features/portal/culture/culture-page.test.tsx`
Expected: PASS.

- [ ] **Step 2: Run related portal regression tests to ensure homepage and About remain stable**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/lib/home-page-content.test.ts src/features/portal/home src/lib/about-page-content.test.ts src/features/portal/about/about-page.test.tsx`
Expected: PASS.

- [ ] **Step 3: Run the production build**

Run: `cd /Users/huabi/code/FY/FY/web && npm run build`
Expected: PASS.

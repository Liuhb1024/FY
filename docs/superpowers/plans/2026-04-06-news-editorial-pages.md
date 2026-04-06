# Newsroom And Article Detail Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the public news listing and article detail pages into the approved editorial content system: a one-main-two-secondary feature header, left-featured/right-compact listing body, and hybrid article reading layout that handles imported WeChat content gracefully.

**Architecture:** Keep `web/src/features/portal/news-page.tsx` and `web/src/features/portal/news-detail-page.tsx` as server entries, but extract typed view models plus focused `news/` components for curated feature layout, article browse list, and hybrid reading shell. Preserve locale-aware article/category wiring and add page-specific style layers for `news.css` and `article.css` so the newsroom can evolve independently from the older global content CSS.

**Tech Stack:** Next.js App Router, React 19 server components, TypeScript, Vitest, existing portal content helpers.

---

### Task 1: Lock the approved newsroom and article structure in tests

**Files:**
- Create: `web/src/features/portal/news/news-page.test.tsx`
- Create: `web/src/features/portal/news/news-detail-page.test.tsx`
- Create: `web/src/lib/news-page-content.test.ts`
- Create: `web/src/lib/news-detail-content.test.ts`

- [ ] **Step 1: Write the failing server-render tests for the newsroom page structure**

```tsx
it("renders the newsroom with one main feature and two secondary features", async () => {
  const html = renderToStaticMarkup(await NewsPortalPage({ locale: "zh_CN" }));

  expect(html).toContain("news-feature-grid");
  expect(html).toContain("news-feature-grid__lead");
  expect(html).toContain("news-feature-grid__secondary");
});

it("renders the main browse area as left featured block plus right compact list", async () => {
  const html = renderToStaticMarkup(await NewsPortalPage({ locale: "zh_CN" }));

  expect(html).toContain("news-browse-layout");
  expect(html).toContain("news-browse-layout__feature");
  expect(html).toContain("news-browse-layout__list");
});
```

- [ ] **Step 2: Write the failing server-render tests for the article detail layout**

```tsx
it("renders the article detail with a light side rail and supplemental ending content", async () => {
  const html = renderToStaticMarkup(await NewsDetailPortalPage({ locale: "zh_CN", slug: "story-a" }));

  expect(html).toContain("article-reading-layout");
  expect(html).toContain("article-reading-layout__body");
  expect(html).toContain("article-reading-layout__rail");
  expect(html).toContain("article-reading-supplement");
});
```

- [ ] **Step 3: Write failing model tests for newsroom curation and detail support content**

```tsx
it("maps the newsroom into lead feature, two secondary features, and compact browse list", () => {
  const model = buildNewsPageContentModel({ locale: "zh_CN", page: newsPageFixture, articles: articleFixtureList, activeCategory: "all" });

  expect(model.featureArea.lead.title).toBe("主推内容");
  expect(model.featureArea.secondary).toHaveLength(2);
  expect(model.browseArea.listItems.length).toBeGreaterThan(0);
});

it("maps article detail into reading shell, support rail, and supplemental reads", () => {
  const model = buildNewsDetailContentModel({ locale: "zh_CN", article: articleFixture, relatedArticles: relatedArticleFixtureList });

  expect(model.rail.related.length).toBeGreaterThan(0);
  expect(model.supplemental.nextSteps.length).toBeGreaterThan(0);
});
```

- [ ] **Step 4: Run the new tests to verify they fail before implementation exists**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/features/portal/news/news-page.test.tsx src/features/portal/news/news-detail-page.test.tsx src/lib/news-page-content.test.ts src/lib/news-detail-content.test.ts`
Expected: FAIL because the new model helpers and structural class hooks do not exist yet.

### Task 2: Extract a typed newsroom content model and curated page composition

**Files:**
- Create: `web/src/lib/news-page-content.ts`
- Create: `web/src/lib/news-page-content.test.ts`
- Modify: `web/src/features/portal/news-page.tsx`
- Create: `web/src/features/portal/news/feature-grid.tsx`
- Create: `web/src/features/portal/news/article-list.tsx`

- [ ] **Step 1: Create the failing newsroom content-model test with fixtures**

```tsx
it("builds a newsroom model with curated feature area and compact browse list", () => {
  const model = buildNewsPageContentModel({
    locale: "zh_CN",
    page: newsPageFixture,
    articles: articleFixtureList,
    activeCategory: "all",
  });

  expect(model.featureArea.lead.href).toBe("/news/story-a");
  expect(model.featureArea.secondary).toHaveLength(2);
  expect(model.browseArea.feature.href).toBe("/news/story-d");
  expect(model.browseArea.listItems[0].thumbnailLabel).toBeTruthy();
});
```

- [ ] **Step 2: Run the newsroom content-model test and verify it fails before implementation**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/lib/news-page-content.test.ts`
Expected: FAIL with module/function missing.

- [ ] **Step 3: Implement the minimal `buildNewsPageContentModel()` helper**

```ts
export type NewsPageContentModel = {
  hero: { kicker: string; headline: string; summary: string; signals: string[] };
  featureArea: {
    lead: NewsCard;
    secondary: [NewsCard | null, NewsCard | null];
  };
  browseArea: {
    feature: NewsCard | null;
    listItems: NewsListItem[];
  };
  categoryFilter: {
    active: string;
    items: CategoryChip[];
  };
  closing: {
    headline: string;
    body: string;
    primaryHref: string;
    secondaryHref: string;
  };
};
```

- [ ] **Step 4: Refactor `NewsPortalPage` to build the model and render through focused components**

```tsx
const model = buildNewsPageContentModel({
  locale,
  page,
  articles: allArticles,
  activeCategory,
});

return <NewsEditorialPage locale={locale} model={model} />;
```

- [ ] **Step 5: Run the newsroom model and page tests to verify they now pass**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/lib/news-page-content.test.ts src/features/portal/news/news-page.test.tsx`
Expected: PASS.

### Task 3: Extract a typed article-detail model and hybrid reading layout

**Files:**
- Create: `web/src/lib/news-detail-content.ts`
- Create: `web/src/lib/news-detail-content.test.ts`
- Modify: `web/src/features/portal/news-detail-page.tsx`
- Create: `web/src/features/portal/news/article-layout.tsx`

- [ ] **Step 1: Create the failing article-detail content-model test with fixtures**

```tsx
it("builds a hybrid article detail model with reading shell, rail and supplemental content", () => {
  const model = buildNewsDetailContentModel({
    locale: "zh_CN",
    article: articleFixture,
    relatedArticles: relatedArticleFixtureList,
  });

  expect(model.body.title).toBe("文章标题");
  expect(model.rail.related).toHaveLength(3);
  expect(model.supplemental.nextSteps[0].href).toBe("/contact");
});
```

- [ ] **Step 2: Run the article-detail model test and verify it fails before implementation**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/lib/news-detail-content.test.ts`
Expected: FAIL with module/function missing.

- [ ] **Step 3: Implement the minimal `buildNewsDetailContentModel()` helper**

```ts
export type NewsDetailContentModel = {
  banner: { category: string; author: string; badge: string };
  body: { title: string; summary: string; html: string; meta: string[] };
  rail: {
    categoryTrackTitle: string;
    categoryTrackBody: string;
    related: RelatedArticleCard[];
  };
  supplemental: {
    nextSteps: ActionLink[];
    tags: string[];
  };
};
```

- [ ] **Step 4: Refactor `NewsDetailPortalPage` to build the model and render through the article layout component**

```tsx
const model = buildNewsDetailContentModel({
  locale,
  article,
  relatedArticles,
});

return <NewsArticleLayout locale={locale} model={model} schemaJson={schemaJson} />;
```

- [ ] **Step 5: Run the article-detail tests and verify they now pass**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/lib/news-detail-content.test.ts src/features/portal/news/news-detail-page.test.tsx`
Expected: PASS.

### Task 4: Apply newsroom and article-specific styling layers

**Files:**
- Create: `web/src/styles/pages/news.css`
- Create: `web/src/styles/pages/article.css`
- Modify: `web/src/styles/portal-content.css`
- Modify: `web/src/features/portal/news/news-page.test.tsx`
- Modify: `web/src/features/portal/news/news-detail-page.test.tsx`

- [ ] **Step 1: Extend the failing page tests to assert the dedicated layout class hooks**

```tsx
expect(html).toContain("news-editorial-page");
expect(html).toContain("news-feature-grid");
expect(html).toContain("article-reading-layout");
expect(html).toContain("article-reading-supplement");
```

- [ ] **Step 2: Run the page tests and confirm the style hooks fail before CSS/layout integration**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/features/portal/news/news-page.test.tsx src/features/portal/news/news-detail-page.test.tsx`
Expected: FAIL until the new class hooks and CSS imports are present.

- [ ] **Step 3: Add dedicated CSS for feature grid, browse layout, reading shell, rail, and supplemental footer**

```css
.news-feature-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(20rem, 0.8fr);
  gap: clamp(1.5rem, 3vw, 2.5rem);
}

.news-browse-layout {
  display: grid;
  grid-template-columns: minmax(18rem, 0.85fr) minmax(0, 1.15fr);
  gap: clamp(1.5rem, 3vw, 2.25rem);
}

.article-reading-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(18rem, 0.8fr);
  gap: clamp(1.5rem, 3vw, 2.5rem);
}
```

- [ ] **Step 4: Re-run the newsroom and article tests to confirm the dedicated styling hooks are rendered**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/features/portal/news/news-page.test.tsx src/features/portal/news/news-detail-page.test.tsx`
Expected: PASS.

### Task 5: Run the full newsroom verification suite

**Files:**
- Verify only: `web/src/lib/news-page-content.ts`
- Verify only: `web/src/lib/news-detail-content.ts`
- Verify only: `web/src/features/portal/news-page.tsx`
- Verify only: `web/src/features/portal/news-detail-page.tsx`
- Verify only: `web/src/features/portal/news/`
- Verify only: `web/src/styles/pages/news.css`
- Verify only: `web/src/styles/pages/article.css`

- [ ] **Step 1: Run the newsroom and article-specific test suite**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/lib/news-page-content.test.ts src/lib/news-detail-content.test.ts src/features/portal/news/news-page.test.tsx src/features/portal/news/news-detail-page.test.tsx`
Expected: PASS.

- [ ] **Step 2: Run related portal regression tests to ensure Home/About/Culture remain stable**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/lib/home-page-content.test.ts src/features/portal/home src/lib/about-page-content.test.ts src/features/portal/about/about-page.test.tsx src/lib/culture-page-content.test.ts src/features/portal/culture/culture-page.test.tsx`
Expected: PASS.

- [ ] **Step 3: Run the production build**

Run: `cd /Users/huabi/code/FY/FY/web && npm run build`
Expected: PASS.

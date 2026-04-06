# About Fengyun Editorial Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the public About Fengyun page into the approved editorial narrative page with alternating image/text rhythm, dual-column proof, and dual-exit closing while preserving locale-aware CMS content wiring.

**Architecture:** Keep `web/src/features/portal/about-page.tsx` as the server entry that fetches page and milestone data, but move layout and section rendering into focused `about/` components backed by a small typed content model. Preserve CMS text props where they already exist, introduce page-owned fallback copy only where the current schema does not provide the approved narrative bridge, and cover rendering order plus exit-link semantics with server-render tests.

**Tech Stack:** Next.js App Router, React 19 server components, TypeScript, Vitest, existing portal content/page-section helpers.

---

### Task 1: Lock the approved About Fengyun narrative in tests

**Files:**
- Modify: `web/src/features/portal/about-page.tsx`
- Create: `web/src/features/portal/about/about-page.test.tsx`
- Optional reference: `web/src/features/portal/home/home-portal-page.test.tsx`

- [ ] **Step 1: Write the failing server-render tests for the approved narrative structure**

```tsx
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { getMilestones, getPage } from "../../../lib/api";
import { AboutPortalPage } from "../about-page";

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: any) => <a href={href} {...props}>{children}</a>,
}));

vi.mock("../../../lib/api", () => ({
  getMilestones: vi.fn(),
  getPage: vi.fn(),
}));

describe("AboutPortalPage", () => {
  beforeEach(() => {
    vi.mocked(getPage).mockResolvedValue(aboutPageFixture);
    vi.mocked(getMilestones).mockResolvedValue(milestoneFixtureList);
  });

  it("renders the approved section order for the About narrative", async () => {
    const html = renderToStaticMarkup(await AboutPortalPage({ locale: "zh_CN" }));

    expect(html.indexOf("品牌引言")).toBeLessThan(html.indexOf("风云的来路"));
    expect(html.indexOf("风云的来路")).toBeLessThan(html.indexOf("风云的表达方式"));
    expect(html.indexOf("风云的表达方式")).toBeLessThan(html.indexOf("团队状态"));
  });

  it("renders dual exit closing links to culture and contact", async () => {
    const html = renderToStaticMarkup(await AboutPortalPage({ locale: "zh_CN" }));

    expect(html).toContain('href="/culture"');
    expect(html).toContain('href="/contact"');
  });

  it("localizes the About exits and narrative copy for english routes", async () => {
    const html = renderToStaticMarkup(await AboutPortalPage({ locale: "en_US" }));

    expect(html).toContain('href="/en/culture"');
    expect(html).toContain('href="/en/contact"');
    expect(html).toContain("About Fengyun");
  });
});
```

- [ ] **Step 2: Run the new About tests to verify they fail against the current boxed page layout**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/features/portal/about/about-page.test.tsx`
Expected: FAIL because the current page does not expose the approved section structure or the new component/test file yet.

- [ ] **Step 3: Add an explicit page-level narrative model test for section composition rules**

```tsx
it("maps about sections into hero, origin, expression, proof, and dual-exit closing", () => {
  const model = buildAboutPageContentModel({
    locale: "zh_CN",
    page: aboutPageFixture,
    milestones: milestoneFixtureList,
  });

  expect(model.sectionOrder).toEqual([
    "hero",
    "origin",
    "expression",
    "proof",
    "closing",
  ]);
});
```

- [ ] **Step 4: Run the content-model test to verify it fails before implementation exists**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/lib/about-page-content.test.ts`
Expected: FAIL because the model helper/test file has not been created yet.

- [ ] **Step 5: Commit the red test baseline**

```bash
git -C /Users/huabi/code/FY/FY add web/src/features/portal/about/about-page.test.tsx web/src/lib/about-page-content.test.ts

git -C /Users/huabi/code/FY/FY commit -m "test: lock about page narrative redesign"
```

### Task 2: Extract a typed About page content model from the current CMS-backed data

**Files:**
- Create: `web/src/lib/about-page-content.ts`
- Create: `web/src/lib/about-page-content.test.ts`
- Modify: `web/src/features/portal/about-page.tsx`
- Reference: `web/src/lib/page-sections.ts`
- Reference: `web/src/lib/portal-copy.ts`

- [ ] **Step 1: Create the failing content-model test with real fixtures**

```tsx
import { describe, expect, it } from "vitest";

import { buildAboutPageContentModel } from "./about-page-content";

it("builds the about-page editorial narrative model from CMS-backed sections", () => {
  const model = buildAboutPageContentModel({
    locale: "zh_CN",
    page: aboutPageFixture,
    milestones: milestoneFixtureList,
  });

  expect(model.hero.headline).toBe("关于风云");
  expect(model.origin.headline).toBe("风云的来路");
  expect(model.expression.headline).toBe("风云的表达方式");
  expect(model.proof.trainingSignals).toContain("训练状态");
  expect(model.closing.primary.href).toBe("/culture");
  expect(model.closing.secondary.href).toBe("/contact");
});
```

- [ ] **Step 2: Run the content-model test and verify it fails before implementation**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/lib/about-page-content.test.ts`
Expected: FAIL with module/function missing.

- [ ] **Step 3: Implement the minimal `buildAboutPageContentModel()` helper**

```ts
export type AboutPageContentModel = {
  sectionOrder: ["hero", "origin", "expression", "proof", "closing"];
  hero: { kicker: string; headline: string; summary: string; frameLabel: string; frameTitle: string; frameBody: string; };
  origin: { kicker: string; headline: string; body: string; highlights: string[]; };
  expression: { kicker: string; headline: string; body: string; blocks: StoryBlock[]; };
  proof: {
    kicker: string;
    headline: string;
    trainingSignals: string[];
    credibilityStats: KeyValueItem[];
    milestones: { id: number; title: string; description: string; eventDate: string; }[];
  };
  closing: {
    kicker: string;
    headline: string;
    body: string;
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
  };
};
```

- [ ] **Step 4: Refactor `AboutPortalPage` to fetch data, build the model, and hand off rendering**

```tsx
const model = buildAboutPageContentModel({
  locale,
  page,
  milestones,
});

return <AboutNarrativePage locale={locale} model={model} />;
```

- [ ] **Step 5: Run the model and page tests to verify they now pass**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/lib/about-page-content.test.ts src/features/portal/about/about-page.test.tsx`
Expected: PASS.

- [ ] **Step 6: Commit the model extraction**

```bash
git -C /Users/huabi/code/FY/FY add web/src/lib/about-page-content.ts web/src/lib/about-page-content.test.ts web/src/features/portal/about-page.tsx

git -C /Users/huabi/code/FY/FY commit -m "refactor: extract about page content model"
```

### Task 3: Build the new editorial About section components

**Files:**
- Create: `web/src/features/portal/about/about-narrative-page.tsx`
- Create: `web/src/features/portal/about/about-hero-section.tsx`
- Create: `web/src/features/portal/about/about-origin-section.tsx`
- Create: `web/src/features/portal/about/about-expression-section.tsx`
- Create: `web/src/features/portal/about/about-proof-section.tsx`
- Create: `web/src/features/portal/about/about-closing-section.tsx`
- Modify: `web/src/features/portal/about/about-page.test.tsx`

- [ ] **Step 1: Extend the failing page test to assert the new editorial structure markers**

```tsx
it("renders the editorial about layout wrappers", async () => {
  const html = renderToStaticMarkup(await AboutPortalPage({ locale: "zh_CN" }));

  expect(html).toContain("about-editorial-page");
  expect(html).toContain("about-editorial-hero");
  expect(html).toContain("about-proof-grid");
  expect(html).toContain("about-dual-exit");
});
```

- [ ] **Step 2: Run the page test to confirm the new structural assertions fail first**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/features/portal/about/about-page.test.tsx`
Expected: FAIL because the new component structure/class hooks do not exist yet.

- [ ] **Step 3: Implement the composed section components with alternating editorial rhythm**

```tsx
export function AboutNarrativePage({ model, locale }: { model: AboutPageContentModel; locale: SiteLocale }) {
  return (
    <div className="page-shell inner-page-shell about-editorial-page">
      <AboutHeroSection hero={model.hero} />
      <AboutOriginSection origin={model.origin} locale={locale} />
      <AboutExpressionSection expression={model.expression} />
      <AboutProofSection proof={model.proof} locale={locale} />
      <AboutClosingSection closing={model.closing} />
    </div>
  );
}
```

- [ ] **Step 4: Verify the about page renders the new structure and link paths**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/features/portal/about/about-page.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit the section-component split**

```bash
git -C /Users/huabi/code/FY/FY add web/src/features/portal/about/ web/src/features/portal/about-page.tsx

git -C /Users/huabi/code/FY/FY commit -m "feat: build editorial about page sections"
```

### Task 4: Apply page-specific styling for the alternating narrative rhythm

**Files:**
- Create: `web/src/styles/pages/about.css`
- Modify: `web/src/styles/portal-content.css`
- Modify: `web/src/features/portal/about/about-page.test.tsx`

- [ ] **Step 1: Add a failing test that asserts the About page uses its dedicated page-level class hooks**

```tsx
it("uses about-specific editorial class hooks for page styling", async () => {
  const html = renderToStaticMarkup(await AboutPortalPage({ locale: "zh_CN" }));

  expect(html).toContain("about-editorial-page");
  expect(html).toContain("about-editorial-rhythm");
});
```

- [ ] **Step 2: Run the page test and confirm the style hooks are not all present yet**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/features/portal/about/about-page.test.tsx`
Expected: FAIL until the classes/CSS import are added.

- [ ] **Step 3: Add dedicated About page CSS and import it through the portal style entry**

```css
.about-editorial-page {
  display: grid;
  gap: clamp(3rem, 6vw, 6rem);
}

.about-editorial-rhythm {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(18rem, 0.85fr);
  gap: clamp(1.5rem, 4vw, 3rem);
}

.about-proof-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1.25rem, 3vw, 2rem);
}
```

- [ ] **Step 4: Re-run the About page tests and confirm the dedicated styling hooks are rendered**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/features/portal/about/about-page.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit the About page styling layer**

```bash
git -C /Users/huabi/code/FY/FY add web/src/styles/pages/about.css web/src/styles/portal-content.css web/src/features/portal/about/about-page.test.tsx

git -C /Users/huabi/code/FY/FY commit -m "style: add about page editorial layout"
```

### Task 5: Run the full About page verification suite

**Files:**
- Verify only: `web/src/lib/about-page-content.ts`
- Verify only: `web/src/features/portal/about-page.tsx`
- Verify only: `web/src/features/portal/about/`
- Verify only: `web/src/styles/pages/about.css`

- [ ] **Step 1: Run the About-specific test suite**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/lib/about-page-content.test.ts src/features/portal/about/about-page.test.tsx`
Expected: PASS with all About page tests green.

- [ ] **Step 2: Run the related portal regression tests to ensure homepage and shell remain stable**

Run: `cd /Users/huabi/code/FY/FY/web && npm test -- src/lib/home-page-content.test.ts src/features/portal/home src/components/shell/site-header.test.tsx src/components/shell/site-footer.test.tsx`
Expected: PASS.

- [ ] **Step 3: Run the production build**

Run: `cd /Users/huabi/code/FY/FY/web && npm run build`
Expected: PASS.

- [ ] **Step 4: Commit the verified About page redesign**

```bash
git -C /Users/huabi/code/FY/FY add web/src/lib/about-page-content.ts web/src/lib/about-page-content.test.ts web/src/features/portal/about-page.tsx web/src/features/portal/about/ web/src/styles/pages/about.css web/src/styles/portal-content.css

git -C /Users/huabi/code/FY/FY commit -m "feat: redesign about portal page"
```

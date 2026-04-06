import type { Metadata } from "next";
import Link from "next/link";

import { getArticles, getPage } from "../../lib/api";
import { buildLocalizedPageMetadata, buildPageMetadata } from "../../lib/metadata";
import {
  buildNewsPageContentModel,
  type CategoryChip,
} from "../../lib/news-page-content";
import type { SiteLocale } from "../../lib/site-locale";
import { isEnglishLocale } from "../../lib/site-locale";
import { ArticleList } from "./news/article-list";
import { FeatureGrid } from "./news/feature-grid";

function CategoryFilter({ items }: { items: CategoryChip[] }) {
  return (
    <div className="filter-band">
      {items.map((item) => (
        <Link
          className={`filter-chip${item.isActive ? " filter-chip--active" : ""}`}
          href={item.href}
          key={item.slug}
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}

export async function getNewsPageMetadata(locale: SiteLocale): Promise<Metadata> {
  const page = await getPage("news");

  if (isEnglishLocale(locale)) {
    return buildLocalizedPageMetadata({
      fallbackDescription: "Official updates, event recaps and cultural content for Fengyun Yingge.",
      fallbackTitle: "Newsroom",
      locale,
      page,
      pathname: "/en/news",
    });
  }

  return buildPageMetadata(page, "/news");
}

export async function NewsPortalPage({
  locale,
  searchParams,
}: {
  locale: SiteLocale;
  searchParams?: { category?: string };
}) {
  const activeCategory = searchParams?.category ?? "all";
  const [page, articles] = await Promise.all([getPage("news"), getArticles({ limit: 24 })]);
  const model = buildNewsPageContentModel({
    activeCategory,
    articles,
    locale,
    page,
  });

  return (
    <main className="page-shell inner-page-shell newsroom-page-shell news-editorial-page">
      <section className="inner-hero">
        <div>
          <p className="eyebrow">{model.hero.kicker}</p>
          <h1>{model.hero.headline}</h1>
          <p className="inner-hero__summary">{model.hero.summary}</p>
        </div>
        <div className="inner-hero__aside">
          <div className="aside-card">
            <span>{model.hero.currentFeedLabel}</span>
            <strong>{model.hero.currentFeedValue}</strong>
            <p>{model.hero.currentFeedBody}</p>
          </div>
        </div>
      </section>

      <section className="manifest-band newsroom-band" aria-label={model.hero.signalsAria}>
        <div className="manifest-band__track">
          {[...model.hero.signals, ...model.hero.signals].map((item, index) => (
            <span className="manifest-band__item" key={`${item}-${index}`}>
              {item}
            </span>
          ))}
        </div>
      </section>

      <FeatureGrid featureArea={model.featureArea} />

      <section className="listing-section">
        <div className="section-header">
          <div>
            <p className="eyebrow">{model.browseArea.kicker}</p>
            <h2>{model.browseArea.headline}</h2>
          </div>
          <p>{model.browseArea.body}</p>
        </div>

        <CategoryFilter items={model.categoryFilter.items} />
        <ArticleList browseArea={model.browseArea} />
      </section>

      <section className="conversion-band">
        <div className="conversion-band__copy">
          <p className="eyebrow">{model.closing.eyebrow}</p>
          <h2>{model.closing.headline}</h2>
          <p>{model.closing.body}</p>
        </div>
        <div className="conversion-band__actions">
          <Link className="primary-link" href={model.closing.primaryHref}>
            {model.closing.primaryLabel}
          </Link>
          <Link className="secondary-link" href={model.closing.secondaryHref}>
            {model.closing.secondaryLabel}
          </Link>
        </div>
      </section>
    </main>
  );
}

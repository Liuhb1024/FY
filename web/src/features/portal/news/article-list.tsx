import Link from "next/link";

import type { NewsListItem, NewsPageContentModel } from "../../../lib/news-page-content";

function CompactArticleCard({ item }: { item: NewsListItem }) {
  return (
    <article className="content-card news-list-card">
      <div className="news-list-card__thumb" aria-hidden="true">
        {item.thumbnailLabel}
      </div>
      <div className="news-list-card__copy">
        <p className="content-meta">
          {item.categoryLabel}
          <span>{item.badge}</span>
        </p>
        <p className="content-submeta">
          {item.author}
          <span>{item.readingTime}</span>
        </p>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
        <Link className="content-link" href={item.href}>
          {item.ctaLabel}
        </Link>
      </div>
    </article>
  );
}

export function ArticleList({
  browseArea,
}: {
  browseArea: NewsPageContentModel["browseArea"];
}) {
  return (
    <div className="news-browse-layout">
      {browseArea.feature ? (
        <article className="glass-panel news-browse-layout__feature">
          <p className="eyebrow">{browseArea.feature.badge}</p>
          <h3>{browseArea.feature.title}</h3>
          <p>{browseArea.feature.summary}</p>
          <div className="article-meta">
            <span>{browseArea.feature.categoryLabel}</span>
            <span>{browseArea.feature.author}</span>
            <span>{browseArea.feature.readingTime}</span>
          </div>
          <Link className="primary-link" href={browseArea.feature.href}>
            {browseArea.feature.ctaLabel}
          </Link>
        </article>
      ) : null}

      <div className="news-browse-layout__list">
        {browseArea.listItems.length > 0 ? (
          browseArea.listItems.map((item) => (
            <CompactArticleCard item={item} key={item.id} />
          ))
        ) : (
          <article className="content-card empty-card">
            <p className="content-meta">
              Editorial
              <span>Waiting</span>
            </p>
            <h3>{browseArea.emptyTitle}</h3>
            <p>{browseArea.emptyBody}</p>
          </article>
        )}
      </div>
    </div>
  );
}

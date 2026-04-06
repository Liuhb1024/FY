import Link from "next/link";

import type { NewsPageContentModel } from "../../../lib/news-page-content";

function SecondaryFeatureCard({
  card,
}: {
  card: NonNullable<NewsPageContentModel["featureArea"]["secondary"][number]>;
}) {
  return (
    <article className="content-card news-feature-card">
      <p className="content-meta">
        {card.categoryLabel}
        <span>{card.badge}</span>
      </p>
      <p className="content-submeta">
        {card.author}
        <span>{card.readingTime}</span>
      </p>
      <h3>{card.title}</h3>
      <p>{card.summary}</p>
      <Link className="content-link" href={card.href}>
        {card.ctaLabel}
      </Link>
    </article>
  );
}

export function FeatureGrid({
  featureArea,
}: {
  featureArea: NewsPageContentModel["featureArea"];
}) {
  return (
    <section className="news-feature-grid">
      <article className="glass-panel news-feature-grid__lead">
        <p className="eyebrow">{featureArea.lead.badge}</p>
        <h2>{featureArea.lead.title}</h2>
        <p>{featureArea.lead.summary}</p>
        <div className="article-meta">
          <span>{featureArea.lead.categoryLabel}</span>
          <span>{featureArea.lead.author}</span>
          <span>{featureArea.lead.readingTime}</span>
        </div>
        <div className="hero-actions">
          <Link className="primary-link" href={featureArea.lead.href}>
            {featureArea.lead.ctaLabel}
          </Link>
        </div>
      </article>

      <div className="news-feature-grid__secondary">
        {featureArea.secondary.map((card) =>
          card ? <SecondaryFeatureCard card={card} key={card.id} /> : null,
        )}
      </div>
    </section>
  );
}

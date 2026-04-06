import Link from "next/link";

import type { NewsDetailActionLink, NewsDetailContentModel } from "../../../lib/news-detail-content";

function getActionLinkProps(action: NewsDetailActionLink) {
  return {
    rel: action.openInNewTab ? "noreferrer" : undefined,
    target: action.openInNewTab ? "_blank" : undefined,
  };
}

export function NewsArticleLayout({
  model,
  schemaJson,
}: {
  model: NewsDetailContentModel;
  schemaJson: string;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: schemaJson,
        }}
      />
      <main className="page-shell inner-page-shell">
        <section className="article-banner">
          <div className="article-banner__track">
            <span>{model.banner.category}</span>
            <span>{model.banner.author}</span>
            <span>{model.banner.badge}</span>
            <span>{model.banner.category}</span>
            <span>{model.banner.author}</span>
            <span>{model.banner.badge}</span>
          </div>
        </section>

        <div className="article-layout article-reading-layout">
          <article className="article-shell article-reading-layout__body">
            <div className="article-header">
              <p className="eyebrow">{model.body.kicker}</p>
              <h1>{model.body.title}</h1>
              <div className="article-meta">
                {model.body.meta.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <p className="article-summary">{model.body.summary}</p>
            </div>

            <div className="article-content" dangerouslySetInnerHTML={{ __html: model.body.html }} />

            <section className="article-reading-supplement">
              <section className="glass-panel article-side-panel">
                <p className="eyebrow">{model.supplemental.nextStepsEyebrow}</p>
                <div className="article-footer">
                  {model.supplemental.nextSteps.map((action) => (
                    <Link
                      className={action.variant === "primary" ? "primary-link" : "secondary-link"}
                      href={action.href}
                      key={`${action.label}-${action.href}`}
                      {...getActionLinkProps(action)}
                    >
                      {action.label}
                    </Link>
                  ))}
                </div>
              </section>

              {model.supplemental.tags.length > 0 ? (
                <section className="glass-panel article-side-panel">
                  <p className="eyebrow">{model.supplemental.tagsEyebrow}</p>
                  <h2>{model.supplemental.tagsHeading}</h2>
                  <div className="filter-band">
                    {model.supplemental.tags.map((tag) => (
                      <span className="filter-chip filter-chip--active" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </section>
              ) : null}
            </section>
          </article>

          <aside className="article-aside article-reading-layout__rail">
            <section className="glass-panel article-side-panel">
              <p className="eyebrow">{model.rail.categoryTrackEyebrow}</p>
              <h2>{model.rail.categoryTrackTitle}</h2>
              <p>{model.rail.categoryTrackBody}</p>
            </section>

            <section className="glass-panel article-side-panel">
              <p className="eyebrow">{model.rail.relatedEyebrow}</p>
              <h2>{model.rail.relatedHeading}</h2>
              <div className="article-related-list">
                {model.rail.related.length > 0 ? (
                  model.rail.related.map((item) => (
                    <Link className="article-related-item" href={item.href} key={item.href}>
                      <span>{item.category}</span>
                      <small>{item.readingTime}</small>
                      <strong>{item.title}</strong>
                      <small>{item.summary}</small>
                    </Link>
                  ))
                ) : (
                  <div className="article-related-item article-related-item--empty">
                    <span>{model.rail.relatedEmptyLabel}</span>
                    <strong>{model.rail.relatedEmptyTitle}</strong>
                    <small>{model.rail.relatedEmptyBody}</small>
                  </div>
                )}
              </div>
            </section>
          </aside>
        </div>
      </main>
    </>
  );
}

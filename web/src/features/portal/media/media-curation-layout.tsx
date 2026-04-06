import Link from "next/link";

import type { MediaPageContentModel } from "../../../lib/media-page-content";

export function MediaCurationLayout({
  model,
}: {
  model: MediaPageContentModel;
}) {
  return (
    <>
      <section className="glass-panel media-curation-layout">
        <div className="section-header">
          <div>
            <p className="eyebrow">{model.curation.eyebrow}</p>
            <h2>{model.curation.headline}</h2>
          </div>
          <p className="section-body">{model.curation.body}</p>
        </div>

        <div className="signal-band signal-band--compact">
          {model.curation.signals.map((item) => (
            <article className="signal-card" key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </article>
          ))}
        </div>

        <div className="media-curation-layout__grid">
          {model.curation.featured ? (
            <article className="media-curation-layout__feature">
              <div className="media-highlight-card__visual">
                {model.curation.featured.url && model.curation.featured.kind === "image" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img alt={model.curation.featured.title} src={model.curation.featured.url} />
                ) : model.curation.featured.url && model.curation.featured.kind === "video" ? (
                  <video controls muted playsInline preload="metadata" src={model.curation.featured.url} />
                ) : (
                  <div className="media-placeholder">{model.curation.featured.label}</div>
                )}
              </div>
              <div className="media-highlight-card__copy">
                <span>{model.curation.featured.label}</span>
                <strong>{model.curation.featured.title}</strong>
                <p>{model.curation.featured.body}</p>
              </div>
            </article>
          ) : null}

          <div className="media-curation-layout__stack">
            {model.curation.grid.map((item) => (
              <article className="media-highlight-card" key={item.id}>
                <div className="media-highlight-card__visual">
                  {item.url && item.kind === "image" ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img alt={item.title} src={item.url} />
                  ) : item.url && item.kind === "video" ? (
                    <video controls muted playsInline preload="metadata" src={item.url} />
                  ) : (
                    <div className="media-placeholder">{item.label}</div>
                  )}
                </div>
                <div className="media-highlight-card__copy">
                  <span>{item.label}</span>
                  <strong>{item.title}</strong>
                  <p>{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="filter-band">
          {model.filters.items.map((item) => (
            <Link
              className={`filter-chip${item.active ? " filter-chip--active" : ""}`}
              href={item.href}
              key={item.value}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </section>

      <section className="glass-panel media-library-panel">
        <div className="section-header">
          <div>
            <p className="eyebrow">{model.library.eyebrow}</p>
            <h2>{model.library.headline}</h2>
          </div>
          <span className="section-link section-link--static">{model.library.countLabel}</span>
        </div>
        <div className="media-grid media-grid--page">
          {model.library.items.length > 0 ? (
            model.library.items.map((item) => (
              <article className="media-card" key={item.id}>
                <div className="media-visual">
                  {item.url && item.kind === "image" ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img alt={item.title} src={item.url} />
                  ) : item.url && item.kind === "video" ? (
                    <video controls muted playsInline preload="metadata" src={item.url} />
                  ) : (
                    <div className="media-placeholder">{item.label}</div>
                  )}
                </div>
                <div className="media-copy">
                  <p className="content-meta">
                    {item.label}
                    <span>{item.kind}</span>
                  </p>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </article>
            ))
          ) : (
            <article className="media-card empty-card">
              <div className="media-visual">
                <div className="media-placeholder">{model.library.eyebrow}</div>
              </div>
              <div className="media-copy">
                <h3>{model.library.emptyTitle}</h3>
                <p>{model.library.emptyBody}</p>
              </div>
            </article>
          )}
        </div>
      </section>

      <section className="glass-panel media-library-panel">
        <div className="section-header">
          <div>
            <p className="eyebrow">{model.documents.eyebrow}</p>
            <h2>{model.documents.headline}</h2>
          </div>
          <span className="section-link section-link--static">{model.documents.countLabel}</span>
        </div>
        <p className="section-body">{model.documents.body}</p>
        <div className="document-grid">
          {model.documents.items.length > 0 ? (
            model.documents.items.map((item) => (
              <article className="document-card" key={item.id}>
                <p className="content-meta">
                  {item.label}
                  <span>{item.meta}</span>
                </p>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                {item.href ? (
                  <Link className="content-link" href={item.href} rel="noreferrer" target="_blank">
                    {item.ctaLabel}
                  </Link>
                ) : (
                  <span className="content-link">{item.ctaLabel}</span>
                )}
              </article>
            ))
          ) : (
            <article className="document-card empty-card">
              <h3>{model.documents.emptyTitle}</h3>
              <p>{model.documents.emptyBody}</p>
            </article>
          )}
        </div>
        <div className="media-library-panel__footer-note">
          <span>{model.documents.footerNote}</span>
        </div>
      </section>

      <section className="conversion-band">
        <div className="conversion-band__copy">
          <p className="eyebrow">{model.closing.kicker}</p>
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
    </>
  );
}

import type { MediaPageContentModel } from "../../../lib/media-page-content";

export function MediaCollageHero({
  hero,
}: {
  hero: MediaPageContentModel["hero"];
}) {
  return (
    <section className="media-collage-hero">
      <div className="inner-hero">
        <div>
          <p className="eyebrow">{hero.kicker}</p>
          <h1>{hero.headline}</h1>
          <p className="contact-hero__subheadline">{hero.subtitle}</p>
          <p className="inner-hero__summary">{hero.summary}</p>
        </div>
        <div className="inner-hero__aside">
          <div className="aside-card">
            <span>{hero.asideLabel}</span>
            <strong>{hero.asideValue}</strong>
            <p>{hero.asideBody}</p>
          </div>
        </div>
      </div>

      <div className="media-collage-hero__grid">
        {hero.collage.map((item, index) => (
          <article
            className={`media-collage-card${index === 0 ? " media-collage-card--lead" : ""}`}
            key={item.id}
          >
            <div className="media-collage-card__visual">
              {item.url && item.kind === "image" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img alt={item.title} src={item.url} />
              ) : item.url && item.kind === "video" ? (
                <video controls={index !== 0} muted playsInline preload="metadata" src={item.url} />
              ) : (
                <div className="media-placeholder">{item.label}</div>
              )}
            </div>
            <div className="media-collage-card__copy">
              <span>{item.label}</span>
              <strong>{item.title}</strong>
              <p>{item.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

import type { AboutPageContentModel } from "../../../lib/about-page-content";

export function AboutHeroSection({ hero }: { hero: AboutPageContentModel["hero"] }) {
  return (
    <section className="about-editorial-hero about-editorial-rhythm">
      <div className="glass-panel about-editorial-panel about-editorial-panel--copy">
        <p className="eyebrow">{hero.kicker}</p>
        <h1>{hero.headline}</h1>
        <p className="about-editorial-subtitle">{hero.subtitle}</p>
        <p className="about-editorial-body">{hero.summary}</p>
      </div>

      <article className="glass-panel about-editorial-panel about-editorial-panel--visual">
        <p className="eyebrow">{hero.frameLabel}</p>
        <h2>{hero.frameTitle}</h2>
        <p>{hero.frameBody}</p>
      </article>
    </section>
  );
}

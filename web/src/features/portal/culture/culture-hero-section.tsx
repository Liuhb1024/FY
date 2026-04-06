import type { CulturePageContentModel } from "../../../lib/culture-page-content";

export function CultureHeroSection({
  hero,
}: {
  hero: CulturePageContentModel["hero"];
}) {
  return (
    <section className="culture-editorial-hero culture-editorial-rhythm">
      <div className="glass-panel culture-editorial-panel culture-editorial-panel--copy">
        <p className="eyebrow">{hero.kicker}</p>
        <h1>{hero.headline}</h1>
        <p className="culture-editorial-subtitle">{hero.subtitle}</p>
        <p className="culture-editorial-body">{hero.summary}</p>
      </div>

      <article className="glass-panel culture-editorial-panel culture-editorial-panel--visual">
        <p className="eyebrow">{hero.frameLabel}</p>
        <h2>{hero.frameTitle}</h2>
        <p>{hero.frameBody}</p>
      </article>
    </section>
  );
}

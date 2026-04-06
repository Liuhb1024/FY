import type { CulturePageContentModel } from "../../../lib/culture-page-content";

export function CultureForceSection({
  force,
}: {
  force: CulturePageContentModel["force"];
}) {
  return (
    <section className="culture-force-grid">
      <article className="glass-panel culture-editorial-panel">
        <p className="eyebrow">{force.kicker}</p>
        <h2>{force.headline}</h2>
        <p className="culture-editorial-body">{force.body}</p>
        <div className="culture-force-cards">
          {force.blocks.map((block) => (
            <div className="culture-force-card" key={block.title}>
              <span>{block.title}</span>
              <p>{block.body}</p>
            </div>
          ))}
        </div>
      </article>

      <aside className="glass-panel culture-editorial-panel culture-force-visual">
        <p className="eyebrow">Visual slice</p>
        {force.featuredVisual?.url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img alt={force.featuredVisual.title} src={force.featuredVisual.url} />
        ) : (
          <div className="culture-force-placeholder">Yingge Field</div>
        )}
      </aside>
    </section>
  );
}

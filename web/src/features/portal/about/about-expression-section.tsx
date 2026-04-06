import type { AboutPageContentModel } from "../../../lib/about-page-content";

export function AboutExpressionSection({
  expression,
}: {
  expression: AboutPageContentModel["expression"];
}) {
  return (
    <section className="about-expression-section">
      <div className="section-header">
        <div>
          <p className="eyebrow">{expression.kicker}</p>
          <h2>{expression.headline}</h2>
        </div>
        <p className="section-body">{expression.body}</p>
      </div>

      <div className="about-expression-grid">
        {expression.blocks.map((block) => (
          <article className="glass-panel about-expression-card" key={block.title}>
            <span>{block.title}</span>
            <p>{block.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

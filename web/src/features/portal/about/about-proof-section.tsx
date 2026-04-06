import type { AboutPageContentModel } from "../../../lib/about-page-content";
import type { SiteLocale } from "../../../lib/site-locale";

export function AboutProofSection({
  locale,
  proof,
}: {
  locale: SiteLocale;
  proof: AboutPageContentModel["proof"];
}) {
  return (
    <section className="about-proof-section">
      <div className="section-header">
        <div>
          <p className="eyebrow">{proof.kicker}</p>
          <h2>{proof.headline}</h2>
        </div>
        <p className="section-body">{proof.body}</p>
      </div>

      <div className="about-proof-grid">
        <article className="glass-panel about-proof-column">
          <p className="eyebrow">{locale === "en_US" ? "Team condition" : "团队状态"}</p>
          <div className="signal-chip-band">
            {proof.trainingSignals.map((item) => (
              <span className="filter-chip filter-chip--active" key={item}>
                {item}
              </span>
            ))}
          </div>
          <div className="about-proof-stats">
            {proof.credibilityStats.map((item) => (
              <div className="about-proof-stat" key={`${item.label}-${item.value}`}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </article>

        <article className="glass-panel about-proof-column">
          <p className="eyebrow">{locale === "en_US" ? "Stage and event proof" : "演出与场景证明"}</p>
          <div className="about-proof-timeline">
            {proof.milestones.map((item) => (
              <div className="about-proof-timeline__item" key={item.id}>
                <span>{item.eventDate}</span>
                <strong>{item.title}</strong>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

import Link from "next/link";

import type { HomePageContentModel } from "../../../lib/home-page-content";
import type { SiteLocale } from "../../../lib/site-locale";

export function TeamStorySection({
  teamStory,
  locale,
}: {
  teamStory: HomePageContentModel["teamStory"];
  locale: SiteLocale;
}) {
  const showIntro = teamStory.intro.enabled;
  const showValues = teamStory.values.enabled;

  if (!showIntro && !showValues) {
    return null;
  }

  return (
    <>
      {showIntro ? (
        <section className="home-intro-section">
          <article className="glass-panel home-intro-copy">
            <div className="panel-heading">
              <p className="eyebrow">{teamStory.intro.eyebrow}</p>
              <h2>{teamStory.intro.headline}</h2>
            </div>
            <p className="home-intro-copy__body">{teamStory.intro.body}</p>
            <Link className="section-link" href={teamStory.intro.href}>
              {locale === "en_US" ? "Read the About page" : "继续阅读关于我们"}
            </Link>
          </article>

          <div className="home-intro-stats">
            {teamStory.intro.stats.map((item) => (
              <article className="home-intro-stat" key={`${item.label}-${item.value}`}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {showValues ? (
        <section className="pillars-section">
          <div className="section-header">
            <div>
              <p className="eyebrow">{teamStory.values.eyebrow}</p>
              <h2>{teamStory.values.headline}</h2>
            </div>
            <p className="section-body">{teamStory.values.body}</p>
          </div>
          <div className="pillars-grid">
            {teamStory.values.blocks.map((item, index) => (
              <article className="pillar-card" key={`${item.title}-${index}`}>
                <span className="pillar-card__index">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}

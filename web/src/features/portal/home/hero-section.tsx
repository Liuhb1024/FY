import Link from "next/link";

import { HomeHeroVisualStage } from "../home-hero-visual-stage";
import type { HomePageContentModel } from "../../../lib/home-page-content";

export function HeroSection({ hero }: { hero: HomePageContentModel["hero"] }) {
  return (
    <>
      <section className="hero-block hero-block--home">
        <div className="hero-copy">
          <div className="hero-copy__stack">
            <p className="hero-kicker">{hero.kicker}</p>
            <p className="hero-subtitle">{hero.subtitle}</p>
            <h1>{hero.title}</h1>
            <p className="hero-summary">{hero.summary}</p>
          </div>

          <div className="hero-actions">
            <Link className="primary-link" href={hero.ctas.primary.href}>
              {hero.ctas.primary.label}
            </Link>
            <Link className="secondary-link" href={hero.ctas.secondary.href}>
              {hero.ctas.secondary.label}
            </Link>
          </div>

          <div className="hero-positioning">
            <p className="eyebrow">{hero.positioning.kicker}</p>
            <h2>{hero.positioning.headline}</h2>
            <p>{hero.positioning.body}</p>
            <ul className="hero-positioning__list">
              {hero.positioning.points.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hero-frame">
          <div className="hero-orbit hero-orbit-a" />
          <div className="hero-orbit hero-orbit-b" />
          <HomeHeroVisualStage
            autoplay={hero.stage.autoplay}
            fallbackItem={hero.stage.fallbackItem}
            items={hero.stage.items}
            placeholder={hero.stage.placeholder}
            transitionMs={hero.stage.transitionMs}
            trustSignals={hero.stage.trustSignals}
          />
        </div>
      </section>

      <section className="manifest-band" aria-label="Homepage manifest">
        <div className="manifest-band__track">
          {[...hero.manifestLines, ...hero.manifestLines].map((item, index) => (
            <span
              aria-hidden={index >= hero.manifestLines.length}
              className="manifest-band__item"
              key={`${item}-${index}`}
            >
              {item}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}

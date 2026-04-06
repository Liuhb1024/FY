import Link from "next/link";

import type { ContactPageContentModel } from "../../../lib/contact-page-content";

export function ContactIntroLayout({
  hero,
  intro,
  trust,
}: {
  hero: ContactPageContentModel["hero"];
  intro: ContactPageContentModel["intro"];
  trust: ContactPageContentModel["trust"];
}) {
  return (
    <>
      <section className="inner-hero">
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
      </section>

      <section className="glass-panel contact-intro-layout">
        <div className="contact-intro-layout__copy">
          <div className="section-header">
            <div>
              <p className="eyebrow">{intro.kicker}</p>
              <h2>{intro.headline}</h2>
            </div>
            <p className="section-body">{intro.body}</p>
          </div>
          <div className="contact-direction-band">
            {intro.directions.map((item) => (
              <span className="contact-direction-chip" key={item}>
                {item}
              </span>
            ))}
          </div>
          <Link className="secondary-link" href={intro.backHref}>
            {intro.backLabel}
          </Link>
        </div>

        <div className="contact-trust-grid">
          {intro.blocks.map((item) => (
            <article className="contact-trust-card" key={item.title}>
              <span>{item.title}</span>
              <p>{item.body}</p>
            </article>
          ))}
          {trust.methods.map((item) => (
            <article className="contact-method-card" key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
              <p>{item.note}</p>
            </article>
          ))}
          <article className="contact-social-strip">
            <span>{trust.social.label}</span>
            <p>{trust.social.body}</p>
          </article>
        </div>
      </section>
    </>
  );
}

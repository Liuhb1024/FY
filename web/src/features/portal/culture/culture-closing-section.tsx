import Link from "next/link";

import type { CulturePageContentModel } from "../../../lib/culture-page-content";

export function CultureClosingSection({
  closing,
}: {
  closing: CulturePageContentModel["closing"];
}) {
  return (
    <section className="culture-dual-exit">
      <article className="glass-panel conversion-panel">
        <div>
          <p className="eyebrow">{closing.kicker}</p>
          <h2>{closing.headline}</h2>
          <p>{closing.body}</p>
        </div>

        <div className="hero-actions">
          <Link className="secondary-link" href={closing.primary.href}>
            {closing.primary.label}
          </Link>
          <Link className="primary-link" href={closing.secondary.href}>
            {closing.secondary.label}
          </Link>
        </div>
      </article>
    </section>
  );
}

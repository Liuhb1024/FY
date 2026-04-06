import Link from "next/link";

import type { HomePageContentModel } from "../../../lib/home-page-content";
import type { SiteLocale } from "../../../lib/site-locale";

export function CultureIntroSection({
  cultureIntro,
  locale,
}: {
  cultureIntro: HomePageContentModel["cultureIntro"];
  locale: SiteLocale;
}) {
  return (
    <section className="home-intro-section">
      <article className="glass-panel home-intro-copy">
        <div className="panel-heading">
          <p className="eyebrow">{cultureIntro.eyebrow}</p>
          <h2>{cultureIntro.headline}</h2>
        </div>
        <p className="home-intro-copy__body">{cultureIntro.body}</p>
        <Link className="section-link" href={cultureIntro.href}>
          {locale === "en_US" ? "Open the culture page" : "进入英歌文化页"}
        </Link>
      </article>
    </section>
  );
}

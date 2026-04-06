import Link from "next/link";

import type { AboutPageContentModel } from "../../../lib/about-page-content";
import type { SiteLocale } from "../../../lib/site-locale";

export function AboutOriginSection({
  locale,
  origin,
}: {
  locale: SiteLocale;
  origin: AboutPageContentModel["origin"];
}) {
  return (
    <section className="about-editorial-rhythm about-editorial-rhythm--reverse">
      <article className="glass-panel about-editorial-panel">
        <p className="eyebrow">{origin.kicker}</p>
        <h2>{origin.headline}</h2>
        <p className="about-editorial-body">{origin.body}</p>
        <Link className="section-link" href={locale === "en_US" ? "/en/culture" : "/culture"}>
          {locale === "en_US" ? "Continue into culture" : "继续了解英歌文化"}
        </Link>
      </article>

      <aside className="glass-panel about-editorial-panel about-origin-highlights">
        <p className="eyebrow">{locale === "en_US" ? "Origin signals" : "来路信号"}</p>
        <ul>
          {origin.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </aside>
    </section>
  );
}

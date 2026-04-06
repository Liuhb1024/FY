import Link from "next/link";

import type { CulturePageContentModel } from "../../../lib/culture-page-content";
import type { SiteLocale } from "../../../lib/site-locale";

export function CultureDefinitionSection({
  definition,
  locale,
}: {
  definition: CulturePageContentModel["definition"];
  locale: SiteLocale;
}) {
  return (
    <section className="culture-editorial-rhythm culture-editorial-rhythm--reverse">
      <article className="glass-panel culture-editorial-panel">
        <p className="eyebrow">{definition.kicker}</p>
        <h2>{definition.headline}</h2>
        <p className="culture-editorial-body">{definition.body}</p>
        <Link className="section-link" href={locale === "en_US" ? "/en/about" : "/about"}>
          {locale === "en_US" ? "Meet Fengyun" : "回到关于风云"}
        </Link>
      </article>

      <aside className="glass-panel culture-editorial-panel culture-definition-highlights">
        <ul>
          {definition.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </aside>
    </section>
  );
}

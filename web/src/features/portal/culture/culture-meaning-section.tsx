import Link from "next/link";

import type { CulturePageContentModel } from "../../../lib/culture-page-content";
import type { SiteLocale } from "../../../lib/site-locale";

export function CultureMeaningSection({
  locale,
  meaning,
}: {
  locale: SiteLocale;
  meaning: CulturePageContentModel["meaning"];
}) {
  return (
    <section className="culture-meaning-section">
      <div className="section-header">
        <div>
          <p className="eyebrow">{meaning.kicker}</p>
          <h2>{meaning.headline}</h2>
        </div>
        <p className="section-body">{meaning.body}</p>
      </div>

      <div className="culture-signal-band">
        {meaning.signals.map((item) => (
          <span className="filter-chip filter-chip--active" key={item}>
            {item}
          </span>
        ))}
      </div>

      <div className="culture-article-grid">
        {meaning.relatedArticles.map((article) => (
          <article className="glass-panel culture-article-card" key={article.id}>
            <p className="content-meta">{article.category}</p>
            <h3>{article.title}</h3>
            <p>{article.summary}</p>
            <Link className="content-link" href={article.href}>
              {locale === "en_US" ? "Read article" : "继续阅读"}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

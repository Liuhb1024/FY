import Link from "next/link";

import type { SiteLocale } from "../../../lib/site-locale";
import type { HomePageContentModel } from "../../../lib/home-page-content";

const curatedLabels = {
  zh_CN: {
    mediaKicker: "素材精选",
    mediaEmpty: "精选媒体素材持续补充中",
    milestonesKicker: "里程碑",
    milestonesEmpty: "里程碑内容持续补充中",
    articlesEmptyTitle: "动态中心已经接通后台，但首页精选内容还没开始填充。",
    articlesEmptyBody: "下一步只需要在后台发布精选动态，首页这一屏就会自然开始活起来。",
    mediaCounts: (visualCount: number, documentCount: number) =>
      `${visualCount} 个视觉素材 / ${documentCount} 份资料`,
    openMedia: "打开素材",
    readMore: "查看详情",
  },
  en_US: {
    mediaKicker: "Media Picks",
    mediaEmpty: "Curated media is still being assembled.",
    milestonesKicker: "Milestones",
    milestonesEmpty: "Milestones are still being added.",
    articlesEmptyTitle: "The newsroom is connected, but the homepage curation is still empty.",
    articlesEmptyBody: "Once featured stories are published in the CMS, this section will start carrying the homepage forward.",
    mediaCounts: (visualCount: number, documentCount: number) =>
      `${visualCount} visual assets / ${documentCount} documents`,
    openMedia: "Open asset",
    readMore: "Read in context",
  },
} as const;

export function CuratedContentSection({
  curatedContent,
  locale,
}: {
  curatedContent: HomePageContentModel["curatedContent"];
  locale: SiteLocale;
}) {
  const labels = curatedLabels[locale];

  return (
    <section className="content-ribbon">
      <div className="section-header">
        <div>
          <p className="eyebrow">{curatedContent.eyebrow}</p>
          <h2>{curatedContent.headline}</h2>
        </div>
        <Link className="section-link" href={curatedContent.href}>
          {locale === "en_US" ? "Open newsroom" : "查看动态中心"}
        </Link>
      </div>

      <div className="card-grid">
        {curatedContent.articles.length > 0 ? (
          curatedContent.articles.map((article) => (
            <article className="content-card" key={article.id}>
              <p className="content-meta">
                {article.category}
                <span>{article.badge}</span>
              </p>
              <h3>{article.title}</h3>
              <p>{article.summary}</p>
              <Link className="content-link" href={article.href}>
                {labels.readMore}
              </Link>
            </article>
          ))
        ) : (
          <article className="content-card empty-card">
            <p className="content-meta">
              {curatedContent.eyebrow}
              <span>pending</span>
            </p>
            <h3>{labels.articlesEmptyTitle}</h3>
            <p>{labels.articlesEmptyBody}</p>
          </article>
        )}
      </div>

      <div className="section-header">
        <div>
          <p className="eyebrow">{labels.milestonesKicker}</p>
          <h2>{locale === "en_US" ? "Proof over time" : "成长轨迹"}</h2>
        </div>
        <p className="section-body">
          {labels.mediaCounts(
            curatedContent.featuredMediaSummary.visualCount,
            curatedContent.featuredMediaSummary.documentCount,
          )}
        </p>
      </div>

      <div className="timeline-list">
        {curatedContent.milestones.length > 0 ? (
          curatedContent.milestones.map((item) => (
            <article className="timeline-item" key={item.id}>
              <span className="timeline-date">{item.eventDate}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <small>{item.location}</small>
              </div>
            </article>
          ))
        ) : (
          <article className="timeline-item">
            <span className="timeline-date">READY</span>
            <div>
              <h3>{labels.milestonesKicker}</h3>
              <p>{labels.milestonesEmpty}</p>
            </div>
          </article>
        )}
      </div>

      <div className="section-header">
        <div>
          <p className="eyebrow">{labels.mediaKicker}</p>
          <h2>{locale === "en_US" ? "Real curated media" : "真实媒体精选"}</h2>
        </div>
      </div>

      <div className="document-ribbon">
        {curatedContent.media.length > 0 ? (
          curatedContent.media.map((item) => (
            <article className="document-card" key={item.id}>
              <p className="content-meta">
                {item.kind}
              </p>
              <h3>{item.title}</h3>
              <p>{labels.mediaCounts(curatedContent.featuredMediaSummary.visualCount, curatedContent.featuredMediaSummary.documentCount)}</p>
              {item.url ? (
                <Link className="content-link" href={item.url} rel="noreferrer" target="_blank">
                  {labels.openMedia}
                </Link>
              ) : null}
            </article>
          ))
        ) : (
          <article className="document-card">
            <p>{labels.mediaEmpty}</p>
          </article>
        )}
      </div>
    </section>
  );
}

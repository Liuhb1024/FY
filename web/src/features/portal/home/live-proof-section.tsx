import Link from "next/link";

import type { HomePageContentModel } from "../../../lib/home-page-content";
import type { SiteLocale } from "../../../lib/site-locale";

const liveProofLabels = {
  zh_CN: {
    entryLink: "进入风采展示",
    primaryVisual: "主视觉",
    pendingPrimary: "等待高光现场素材",
    secondaryVisuals: "辅助视觉",
    pendingSecondary: "继续补充图片与视频",
    video: "视频",
    image: "图片",
    empty: "现场高光",
  },
  en_US: {
    entryLink: "Open media library",
    primaryVisual: "Primary Visual",
    pendingPrimary: "Waiting for live proof assets",
    secondaryVisuals: "Secondary Visuals",
    pendingSecondary: "Continue adding image and video proof",
    video: "Video",
    image: "Image",
    empty: "Live Proof",
  },
} as const;

export function LiveProofSection({
  liveProof,
  locale,
}: {
  liveProof: HomePageContentModel["liveProof"];
  locale: SiteLocale;
}) {
  const labels = liveProofLabels[locale];

  return (
    <section className="spotlight-section">
      <div className="spotlight-copy">
        <p className="eyebrow">{liveProof.eyebrow}</p>
        <h2>{liveProof.headline}</h2>
        <p>{liveProof.body}</p>
        <div className="spotlight-signals">
          {liveProof.signals.map((item) => (
            <span className="spotlight-signal" key={item}>
              {item}
            </span>
          ))}
        </div>
        <Link className="section-link" href={liveProof.href}>{labels.entryLink}</Link>
      </div>

      <div className="spotlight-media-grid">
        {liveProof.featuredVisual ? (
          <article className="spotlight-media-card spotlight-media-card--main">
            {liveProof.featuredVisual.url && liveProof.featuredVisual.kind === "image" ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img alt={liveProof.featuredVisual.title} src={liveProof.featuredVisual.url} />
            ) : liveProof.featuredVisual.url ? (
              <video
                aria-label={liveProof.featuredVisual.title}
                controls
                muted
                playsInline
                preload="metadata"
                src={liveProof.featuredVisual.url}
              />
            ) : (
              <div className="media-placeholder">{liveProof.featuredVisual.title}</div>
            )}
            <div className="spotlight-media-card__copy">
              <span>{labels.primaryVisual}</span>
              <strong>{liveProof.featuredVisual.title}</strong>
            </div>
          </article>
        ) : (
          <article className="spotlight-media-card spotlight-media-card--main spotlight-media-card--empty">
            <div className="media-placeholder">{labels.empty}</div>
            <div className="spotlight-media-card__copy">
              <span>{labels.primaryVisual}</span>
              <strong>{labels.pendingPrimary}</strong>
            </div>
          </article>
        )}

        <div className="spotlight-media-grid__stack">
          {liveProof.secondaryVisuals.map((item) => (
            <article className="spotlight-media-card" key={item.id}>
              {item.url && item.kind === "image" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img alt={item.title} src={item.url} />
              ) : item.url ? (
                <video
                  aria-label={item.title}
                  controls
                  muted
                  playsInline
                  preload="metadata"
                  src={item.url}
                />
              ) : (
                <div className="media-placeholder">{item.kind.toUpperCase()}</div>
              )}
              <div className="spotlight-media-card__copy">
                <span>{item.kind === "video" ? labels.video : labels.image}</span>
                <strong>{item.title}</strong>
              </div>
            </article>
          ))}
          {liveProof.secondaryVisuals.length === 0 ? (
            <article className="spotlight-media-card spotlight-media-card--empty">
              <div className="media-placeholder">{labels.secondaryVisuals}</div>
              <div className="spotlight-media-card__copy">
                <span>{labels.secondaryVisuals}</span>
                <strong>{labels.pendingSecondary}</strong>
              </div>
            </article>
          ) : null}
        </div>
      </div>
    </section>
  );
}

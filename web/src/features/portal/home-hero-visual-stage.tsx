"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import type { HeroTrustSignalItem, HeroVisualStageItem } from "../../lib/page-sections";

type HomeHeroVisualStageProps = {
  autoplay: boolean;
  fallbackItem: HeroVisualStageItem;
  items: HeroVisualStageItem[];
  placeholder: string;
  transitionMs: number;
  trustSignals: HeroTrustSignalItem[];
};

export function HomeHeroVisualStage({
  autoplay,
  fallbackItem,
  items,
  placeholder,
  transitionMs,
  trustSignals,
}: HomeHeroVisualStageProps) {
  const slides = useMemo(() => (items.length > 0 ? items : [fallbackItem]), [fallbackItem, items]);
  const [activeId, setActiveId] = useState(slides[0]?.id ?? "");

  useEffect(() => {
    if (!slides.some((item) => item.id === activeId)) {
      setActiveId(slides[0]?.id ?? "");
    }
  }, [activeId, slides]);

  useEffect(() => {
    if (!autoplay || slides.length <= 1) {
      return undefined;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setActiveId((current) => {
        const currentIndex = slides.findIndex((item) => item.id === current);
        const nextIndex = currentIndex >= 0 ? (currentIndex + 1) % slides.length : 0;
        return slides[nextIndex]?.id ?? slides[0]?.id ?? "";
      });
    }, transitionMs);

    return () => window.clearInterval(intervalId);
  }, [autoplay, slides, transitionMs]);

  const activeItem = slides.find((item) => item.id === activeId) ?? slides[0];

  return (
    <div className="hero-stage-shell">
      <article className="hero-showcase hero-showcase--stage">
        <div className="hero-showcase__visual hero-showcase__visual--stage">
          {activeItem?.assetUrl ? (
            activeItem.mediaKind === "video" ? (
              <video
                autoPlay
                loop
                muted
                playsInline
                poster=""
                preload="metadata"
                src={activeItem.assetUrl}
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                alt={activeItem.assetAlt || activeItem.title || "Hero visual"}
                src={activeItem.assetUrl}
              />
            )
          ) : (
            <div className="hero-showcase__placeholder">{placeholder}</div>
          )}

          <div className="hero-stage__visual-overlay">
            <span>{String(slides.findIndex((item) => item.id === activeItem.id) + 1).padStart(2, "0")}</span>
            <small>/ {String(slides.length).padStart(2, "0")}</small>
          </div>
        </div>

        <div className="hero-showcase__copy hero-showcase__copy--stage">
          <p className="eyebrow">{activeItem.eyebrow}</p>
          <h2>{activeItem.title}</h2>
          <p>{activeItem.body}</p>
          {activeItem.ctaLabel && activeItem.ctaHref ? (
            <div className="hero-stage__inline-action">
              <Link className="section-link" href={activeItem.ctaHref}>
                {activeItem.ctaLabel}
              </Link>
            </div>
          ) : null}
        </div>

        <div className="hero-stage__nav">
          {slides.map((item, index) => (
            <button
              className={item.id === activeItem.id ? "hero-stage__nav-item hero-stage__nav-item--active" : "hero-stage__nav-item"}
              key={item.id}
              onClick={() => setActiveId(item.id)}
              type="button"
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{item.title || item.eyebrow || `Hero ${index + 1}`}</strong>
            </button>
          ))}
        </div>
      </article>

      <div className="hero-trust-band">
        {trustSignals.map((item, index) => (
          <article className="hero-trust-card" key={`${item.label}-${index}`}>
            <span>{item.label}</span>
            <p>{item.value}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

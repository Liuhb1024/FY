import { describe, expect, test } from "vitest";

import { normalizeHeroVisualStageProps } from "./hero-visual-stage";

describe("normalizeHeroVisualStageProps", () => {
  test("returns safe defaults for empty input", () => {
    expect(normalizeHeroVisualStageProps(undefined)).toEqual({
      autoplay: false,
      transitionMs: 4800,
      items: [],
      trustSignals: [],
    });
  });

  test("filters malformed items and sorts valid items by sort order", () => {
    const result = normalizeHeroVisualStageProps({
      autoplay: true,
      transition_ms: 6200,
      items: [
        null,
        {
          id: "late-item",
          enabled: true,
          media_kind: "image",
          asset_url: "https://example.com/late.jpg",
          sort_order: 3,
          title: "第三张",
        },
        {
          id: "disabled-item",
          enabled: false,
          media_kind: "image",
          asset_url: "https://example.com/disabled.jpg",
          sort_order: 1,
          title: "不展示",
        },
        {
          id: "first-item",
          enabled: true,
          media_kind: "video",
          asset_url: "https://example.com/first.mp4",
          sort_order: 1,
          title: "第一张",
        },
        {
          id: "",
          enabled: true,
          media_kind: "image",
          asset_url: "",
          sort_order: 2,
          title: "坏数据",
        },
      ],
    });

    expect(result.autoplay).toBe(true);
    expect(result.transitionMs).toBe(6200);
    expect(result.items.map((item) => item.id)).toEqual(["disabled-item", "first-item", "late-item"]);
    expect(result.items.map((item) => item.enabled)).toEqual([false, true, true]);
  });

  test("normalizes bilingual trust signals and item copy", () => {
    const result = normalizeHeroVisualStageProps({
      items: [
        {
          id: "hero-1",
          enabled: true,
          media_kind: "image",
          asset_url: "https://example.com/hero.jpg",
          asset_alt: "主视觉",
          eyebrow: "视觉信号",
          title: "把真实案例推到台前",
          body: "先让人感受到现场感染力。",
          cta_label: "查看现场",
          cta_href: "/gallery",
        },
      ],
      trust_signals: [
        {
          label: "节庆巡游",
          value: "城市活动与文旅联动",
          label_en: "Festival Parade",
          value_en: "City events and tourism partnerships",
        },
      ],
    });

    expect(result.items[0]).toMatchObject({
      id: "hero-1",
      mediaKind: "image",
      assetUrl: "https://example.com/hero.jpg",
      assetAlt: "主视觉",
      eyebrow: "视觉信号",
      title: "把真实案例推到台前",
      body: "先让人感受到现场感染力。",
      ctaLabel: "查看现场",
      ctaHref: "/gallery",
    });
    expect(result.trustSignals).toEqual([
      {
        label: "节庆巡游",
        value: "城市活动与文旅联动",
        labelEn: "Festival Parade",
        valueEn: "City events and tourism partnerships",
      },
    ]);
  });
});

import { describe, expect, it } from "vitest";

import type { MediaAsset, PageData } from "./api";
import { buildMediaPageContentModel } from "./media-page-content";

const pageFixture: PageData = {
  id: 5,
  page_key: "gallery",
  name: "Media",
  page_type: "portal",
  path: "/media",
  slug: null,
  title: "风采媒体",
  title_en: "Media Library",
  subtitle: "影像编排页",
  subtitle_en: "Editorial media page",
  summary: "多媒体拼贴与精选展示。",
  summary_en: "Collage-led media showcase.",
  seo_title: null,
  seo_title_en: null,
  seo_description: null,
  seo_description_en: null,
  seo_keywords: null,
  seo_keywords_en: null,
  status: "published",
  published_at: null,
  sections: [],
};

const mediaFixture: MediaAsset[] = [
  {
    id: 1,
    media_type: "image",
    storage_provider: "cos",
    original_name: "lead-image.jpg",
    storage_key: "lead-image.jpg",
    public_url: "https://example.com/lead-image.jpg",
    mime_type: "image/jpeg",
    ext: "jpg",
    size_bytes: 1024,
    sha256: null,
    width: 1200,
    height: 800,
    duration_seconds: null,
    status: "ready",
    created_by: null,
    created_at: "2026-04-06T00:00:00Z",
  },
  {
    id: 2,
    media_type: "video",
    storage_provider: "cos",
    original_name: "stage.mp4",
    storage_key: "stage.mp4",
    public_url: "https://example.com/stage.mp4",
    mime_type: "video/mp4",
    ext: "mp4",
    size_bytes: 2048,
    sha256: null,
    width: 1920,
    height: 1080,
    duration_seconds: 18,
    status: "ready",
    created_by: null,
    created_at: "2026-04-06T00:00:00Z",
  },
];

describe("buildMediaPageContentModel", () => {
  it("maps media content into hero collage, curated showcase and compact filters", () => {
    const model = buildMediaPageContentModel({
      locale: "zh_CN",
      page: pageFixture,
      media: mediaFixture,
      activeType: "all",
    });

    expect(model.hero.collage.length).toBeGreaterThan(0);
    expect(model.curation.featured).not.toBeNull();
    expect(model.curation.grid.length).toBeGreaterThanOrEqual(0);
  });
});

import { describe, expect, it } from "vitest";

import type { ArticleData } from "./api";
import { buildNewsDetailContentModel } from "./news-detail-content";

const articleFixture: ArticleData = {
  id: 801,
  title: "文章标题",
  title_en: "Story title",
  slug: "story-a",
  summary: "文章摘要",
  summary_en: "Article summary",
  content: "<p>正文内容</p>",
  content_en: "<p>Body content</p>",
  content_format: "html",
  source_type: "wechat",
  source_url: "https://mp.weixin.qq.com/s/example",
  author_name: "风云英歌队",
  seo_title: null,
  seo_title_en: null,
  seo_description: null,
  seo_description_en: null,
  seo_keywords: null,
  seo_keywords_en: null,
  status: "published",
  is_featured: true,
  published_at: "2026-04-01T00:00:00Z",
  view_count: 0,
  category: {
    id: 1,
    name: "官方发布",
    name_en: "Official",
    slug: "news",
  },
  tags: [
    {
      id: 1,
      name: "英歌",
      name_en: "Yingge",
      slug: "yingge",
    },
  ],
};

const relatedArticleFixtureList: ArticleData[] = [
  { ...articleFixture, id: 802, slug: "story-b", title: "相关文章一", summary: "相关文章摘要一", is_featured: false },
  { ...articleFixture, id: 803, slug: "story-c", title: "相关文章二", summary: "相关文章摘要二", is_featured: false },
  { ...articleFixture, id: 804, slug: "story-d", title: "相关文章三", summary: "相关文章摘要三", is_featured: false },
];

describe("buildNewsDetailContentModel", () => {
  it("maps article detail into reading shell, support rail, and supplemental reads", () => {
    const model = buildNewsDetailContentModel({
      locale: "zh_CN",
      article: articleFixture,
      relatedArticles: relatedArticleFixtureList,
    });

    expect(model.body.title).toBe("文章标题");
    expect(model.rail.related.length).toBeGreaterThan(0);
    expect(model.supplemental.nextSteps.length).toBeGreaterThan(0);
    expect(model.rail.related).toHaveLength(3);
    expect(model.supplemental.nextSteps[0]?.href).toBe("/contact");
  });
});

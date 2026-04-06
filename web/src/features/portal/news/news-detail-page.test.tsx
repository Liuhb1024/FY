import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { ArticleData } from "../../../lib/api";
import { getArticle, getArticles } from "../../../lib/api";
import { NewsDetailPortalPage } from "../news-detail-page";

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock("../../../components/article-progress", () => ({
  ArticleProgress: () => <div data-testid="article-progress" />,
}));

vi.mock("../../../lib/api", () => ({
  getArticle: vi.fn(),
  getArticles: vi.fn(),
}));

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

beforeEach(() => {
  vi.mocked(getArticle).mockResolvedValue(articleFixture);
  vi.mocked(getArticles).mockResolvedValue(relatedArticleFixtureList);
});

describe("NewsDetailPortalPage", () => {
  it("renders the article detail with a light side rail and supplemental ending content", async () => {
    const html = renderToStaticMarkup(await NewsDetailPortalPage({ locale: "zh_CN", slug: "story-a" }));

    expect(html).toContain("article-reading-layout");
    expect(html).toContain("article-reading-layout__body");
    expect(html).toContain("article-reading-layout__rail");
    expect(html).toContain("article-reading-supplement");
  });
});

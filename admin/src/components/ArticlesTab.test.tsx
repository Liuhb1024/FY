import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { FormInstance } from "antd";
import { Form } from "antd";

import { ArticlesTab } from "./ArticlesTab";
import type { ArticleItem } from "../lib/types";

function createArticleFixture(): ArticleItem[] {
  return [
    {
      id: 1,
      title: "风云演出回顾",
      title_en: null,
      slug: "news-1",
      summary: "摘要",
      summary_en: null,
      content: "<p>正文</p>",
      content_en: null,
      source_type: "original",
      source_url: null,
      author_name: "管理员",
      seo_title: null,
      seo_title_en: null,
      seo_description: null,
      seo_description_en: null,
      seo_keywords: null,
      seo_keywords_en: null,
      translation_status_en: "not_translated",
      translation_source_en: null,
      translation_model_en: null,
      translation_updated_at: null,
      status: "draft",
      is_featured: true,
      published_at: null,
      category: null,
      tags: [],
    },
  ];
}

function renderArticlesTab({
  previewWechatImport = vi.fn().mockResolvedValue({
    source_url: "https://mp.weixin.qq.com/s/demo",
    title: "公众号文章标题",
    summary: "公众号摘要",
    slug_suggestion: "wechat-demo",
    author_name: "微信公众号导入",
    content_preview: "<p>预览正文</p>",
    import_note: "将以草稿导入，后续可继续编辑正文与 SEO。",
  }),
  createWechatDraft = vi.fn().mockResolvedValue(undefined),
} = {}) {
  let articleForm!: FormInstance;
  let articleEditForm!: FormInstance;

  function Harness() {
    [articleForm] = Form.useForm();
    [articleEditForm] = Form.useForm();

    return (
      <ArticlesTab
        allArticles={createArticleFixture()}
        articleEditForm={articleEditForm}
        articleForm={articleForm}
        articleSearch=""
        articleStatusFilter="all"
        categories={[]}
        tags={[]}
        closeArticleEditor={() => {}}
        createArticle={() => {}}
        createWechatDraft={createWechatDraft}
        creatingArticle={false}
        creatingWechatDraft={false}
        deleteArticle={() => {}}
        deletingArticleId={null}
        filteredArticles={createArticleFixture()}
        openArticleEditor={() => {}}
        previewWechatImport={previewWechatImport}
        saveArticleCategoryName={() => {}}
        saveArticleTagName={() => {}}
        savingCategoryId={null}
        savingTagId={null}
        selectedArticle={null}
        setArticleSearch={() => {}}
        setArticleStatusFilter={() => {}}
        translateArticle={() => {}}
        translatingArticleId={null}
        updateArticle={() => {}}
        updatingArticleId={null}
      />
    );
  }

  render(<Harness />);

  return { previewWechatImport, createWechatDraft };
}

describe("ArticlesTab", () => {
  test("renders the newsroom workspace actions and the standard article table", () => {
    renderArticlesTab();

    expect(screen.getByText("新闻动态工作台")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "导入公众号文章" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "新建原创文章" })).toBeInTheDocument();
    expect(screen.getByText("文章总表")).toBeInTheDocument();
  });

  test("opens the wechat import drawer, previews content, and confirms draft import", async () => {
    const { previewWechatImport, createWechatDraft } = renderArticlesTab();

    fireEvent.click(screen.getByRole("button", { name: "导入公众号文章" }));

    fireEvent.change(screen.getByPlaceholderText("https://mp.weixin.qq.com/s/..."), {
      target: { value: "https://mp.weixin.qq.com/s/demo" },
    });

    fireEvent.click(screen.getByRole("button", { name: "解析预览" }));

    await waitFor(() =>
      expect(previewWechatImport).toHaveBeenCalledWith({
        author_name: undefined,
        category_id: undefined,
        source_url: "https://mp.weixin.qq.com/s/demo",
        summary: undefined,
        title: undefined,
      }),
    );

    expect(await screen.findByText("公众号文章标题")).toBeInTheDocument();
    expect(screen.getByText("将以草稿导入，后续可继续编辑正文与 SEO。")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "确认导入为草稿" }));

    await waitFor(() =>
      expect(createWechatDraft).toHaveBeenCalledWith({
        author_name: "微信公众号导入",
        category_id: undefined,
        source_url: "https://mp.weixin.qq.com/s/demo",
        summary: "公众号摘要",
        title: "公众号文章标题",
      }),
    );
  });
});

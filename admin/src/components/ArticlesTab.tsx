import { useEffect, useState } from "react";
import { Button, Card, Drawer, Form, Input, List, Select, Space, Tag, Typography } from "antd";
import type { FormInstance } from "antd";

import { SITE_BASE_URL, articleSourceTypeOptions, articleStatusOptions } from "../lib/constants";
import { formatDate } from "../lib/helpers";
import type { ArticleCategory, ArticleItem, ArticleTag, WechatImportPreview } from "../lib/types";

type ArticleFormValues = {
  category_id?: number;
  tag_ids?: number[];
  title: string;
  title_en?: string;
  slug: string;
  summary?: string;
  summary_en?: string;
  content: string;
  content_en?: string;
  source_type: string;
  source_url?: string;
  seo_title?: string;
  seo_title_en?: string;
  seo_description?: string;
  seo_description_en?: string;
  seo_keywords?: string;
  seo_keywords_en?: string;
  status: string;
  is_featured?: boolean;
  author_name?: string;
};

type WechatDraftValues = {
  source_url: string;
  title?: string;
  summary?: string;
  category_id?: number;
  author_name?: string;
};

type ArticlesTabProps = {
  allArticles: ArticleItem[];
  articleForm: FormInstance<ArticleFormValues>;
  articleEditForm: FormInstance<ArticleFormValues>;
  categories: ArticleCategory[];
  tags: ArticleTag[];
  creatingArticle: boolean;
  creatingWechatDraft: boolean;
  deletingArticleId: number | null;
  filteredArticles: ArticleItem[];
  articleSearch: string;
  articleStatusFilter: string;
  selectedArticle: ArticleItem | null;
  updatingArticleId: number | null;
  createArticle: (values: ArticleFormValues) => void | Promise<void>;
  createWechatDraft: (values: WechatDraftValues) => void | Promise<void>;
  previewWechatImport: (values: WechatDraftValues) => Promise<WechatImportPreview>;
  updateArticle: (values: ArticleFormValues) => void | Promise<void>;
  openArticleEditor: (article: ArticleItem) => void;
  closeArticleEditor: () => void;
  deleteArticle: (article: ArticleItem) => void | Promise<void>;
  translateArticle: (article: ArticleItem, mode: "generate" | "regenerate") => void | Promise<void>;
  translatingArticleId: number | null;
  saveArticleCategoryName: (categoryId: number, nameEn: string) => void | Promise<void>;
  saveArticleTagName: (tagId: number, nameEn: string) => void | Promise<void>;
  savingCategoryId: number | null;
  savingTagId: number | null;
  setArticleSearch: (value: string) => void;
  setArticleStatusFilter: (value: string) => void;
};

export function ArticlesTab({
  allArticles,
  articleForm,
  articleEditForm,
  categories,
  tags,
  creatingArticle,
  creatingWechatDraft,
  deletingArticleId,
  filteredArticles,
  articleSearch,
  articleStatusFilter,
  selectedArticle,
  updatingArticleId,
  createArticle,
  createWechatDraft,
  previewWechatImport,
  updateArticle,
  openArticleEditor,
  closeArticleEditor,
  deleteArticle,
  translateArticle,
  translatingArticleId,
  saveArticleCategoryName,
  saveArticleTagName,
  savingCategoryId,
  savingTagId,
  setArticleSearch,
  setArticleStatusFilter,
}: ArticlesTabProps) {
  const [wechatDraftForm] = Form.useForm<WechatDraftValues>();
  const [categoryNameDrafts, setCategoryNameDrafts] = useState<Record<number, string>>({});
  const [tagNameDrafts, setTagNameDrafts] = useState<Record<number, string>>({});
  const [createComposerOpen, setCreateComposerOpen] = useState(false);
  const [wechatDrawerOpen, setWechatDrawerOpen] = useState(false);
  const [wechatPreview, setWechatPreview] = useState<WechatImportPreview | null>(null);
  const [previewingWechatImport, setPreviewingWechatImport] = useState(false);

  const categoryOptions = categories.map((item) => ({
    label: item.name_en ? `${item.name} / ${item.name_en}` : item.name,
    value: item.id,
  }));
  const tagOptions = tags.map((item) => ({
    label: item.name_en ? `${item.name} / ${item.name_en}` : item.name,
    value: item.id,
  }));
  const featuredArticles = allArticles.filter((item) => item.is_featured);
  const publishedArticles = allArticles.filter((item) => item.status === "published");
  const wechatDraftArticles = allArticles.filter(
    (item) => item.source_type === "wechat_import" && item.status === "draft",
  );

  useEffect(() => {
    setCategoryNameDrafts(Object.fromEntries(categories.map((item) => [item.id, item.name_en ?? ""])));
  }, [categories]);

  useEffect(() => {
    setTagNameDrafts(Object.fromEntries(tags.map((item) => [item.id, item.name_en ?? ""])));
  }, [tags]);

  async function handleWechatPreview(values: WechatDraftValues) {
    setPreviewingWechatImport(true);
    try {
      const preview = await previewWechatImport(values);
      setWechatPreview(preview);
      wechatDraftForm.setFieldsValue({
        source_url: preview.source_url,
        title: values.title ?? preview.title,
        summary: values.summary ?? preview.summary ?? "",
        category_id: values.category_id,
        author_name: values.author_name ?? preview.author_name ?? "",
      });
    } finally {
      setPreviewingWechatImport(false);
    }
  }

  async function confirmWechatImport() {
    const values = await wechatDraftForm.validateFields();
    await createWechatDraft(values);
    setWechatPreview(null);
    setWechatDrawerOpen(false);
    wechatDraftForm.resetFields();
  }

  function openWechatDrawer() {
    setWechatDrawerOpen(true);
  }

  function closeWechatDrawer() {
    setWechatDrawerOpen(false);
    setWechatPreview(null);
    wechatDraftForm.resetFields();
  }

  return (
    <div className="portal-editor-shell">
      <Card title="新闻动态工作台">
        <div className="workspace-summary-grid workspace-summary-grid--three">
          <div className="workspace-summary-item">
            <span>全部文章</span>
            <strong>{allArticles.length}</strong>
            <Typography.Text>当前内容库里的总文章数。</Typography.Text>
          </div>
          <div className="workspace-summary-item">
            <span>已发布</span>
            <strong>{publishedArticles.length}</strong>
            <Typography.Text>会真正出现在门户的动态内容。</Typography.Text>
          </div>
          <div className="workspace-summary-item">
            <span>精选内容</span>
            <strong>{featuredArticles.length}</strong>
            <Typography.Text>会进入首页和动态中心的高光展示位。</Typography.Text>
          </div>
        </div>
        <div className="workspace-summary-grid workspace-summary-grid--three" style={{ marginTop: 14 }}>
          <div className="workspace-summary-item">
            <span>公众号导入草稿</span>
            <strong>{wechatDraftArticles.length}</strong>
            <Typography.Text>适合“先导入再校对”的内容工作流。</Typography.Text>
          </div>
          <div className="workspace-summary-item">
            <span>前台影响</span>
            <Typography.Text>新闻动态页一主两副、首页精选内容、文化页延伸阅读。</Typography.Text>
          </div>
          <div className="workspace-summary-item">
            <span>建议节奏</span>
            <Typography.Text>先导入或建稿，再校对分类与摘要，最后决定是否设为精选。</Typography.Text>
          </div>
        </div>

        <div className="newsroom-workspace-actions">
          <div className="newsroom-workspace-actions__copy">
            <Typography.Title level={4}>编辑入口</Typography.Title>
            <Typography.Paragraph>
              公众号内容先走预览确认，再入库为草稿；原创内容则直接新建并补齐分类、SEO 与精选状态。
            </Typography.Paragraph>
          </div>
          <Space wrap>
            <Button onClick={openWechatDrawer} type="primary">
              导入公众号文章
            </Button>
            <Button onClick={() => setCreateComposerOpen((current) => !current)}>
              新建原创文章
            </Button>
          </Space>
        </div>
      </Card>

      <Card title="精选编排">
        <Typography.Paragraph type="secondary">
          设为 <code>featured</code> 的文章更容易被首页和动态中心前部引用。建议只保留最能代表近期状态或品牌表达的少量内容。
        </Typography.Paragraph>
        {featuredArticles.length > 0 ? (
          <List
            dataSource={featuredArticles.slice(0, 4)}
            renderItem={(article) => (
              <List.Item>
                <List.Item.Meta
                  title={
                    <Space wrap>
                      <span>{article.title}</span>
                      <Tag color="gold">featured</Tag>
                    </Space>
                  }
                  description={
                    <div className="meta-stack">
                      <span>{article.category?.name ?? "未分类"}</span>
                      <span>{article.summary ?? "暂无摘要"}</span>
                    </div>
                  }
                />
                <Button onClick={() => openArticleEditor(article)}>调整这篇</Button>
              </List.Item>
            )}
          />
        ) : (
          <Typography.Text type="secondary">
            当前还没有精选文章。你可以先创建或编辑文章，再把更适合首页和动态中心展示的内容设为精选。
          </Typography.Text>
        )}
      </Card>

      {createComposerOpen ? (
        <Card title="新建原创文章">
          <Form form={articleForm} layout="vertical" onFinish={(values) => void createArticle(values)}>
            <Form.Item label="文章标题" name="title" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
            <Form.Item label="英文标题" name="title_en">
              <Input placeholder="English article title" />
            </Form.Item>
            <Form.Item label="Slug" name="slug" rules={[{ required: true }]}>
              <Input placeholder="news-2026-launch" />
            </Form.Item>
            <Form.Item label="文章分类" name="category_id">
              <Select allowClear options={categoryOptions} placeholder="选择分类" />
            </Form.Item>
            <Form.Item label="文章标签" name="tag_ids">
              <Select allowClear mode="multiple" options={tagOptions} placeholder="选择标签" />
            </Form.Item>
            <Form.Item label="摘要" name="summary">
              <Input.TextArea rows={3} />
            </Form.Item>
            <Form.Item label="英文摘要" name="summary_en">
              <Input.TextArea rows={3} placeholder="English summary for the newsroom and detail page" />
            </Form.Item>
            <Form.Item label="作者" name="author_name">
              <Input />
            </Form.Item>
            <Form.Item initialValue="original" label="来源类型" name="source_type">
              <Select options={articleSourceTypeOptions} />
            </Form.Item>
            <Form.Item label="来源链接" name="source_url">
              <Input placeholder="公众号文章链接或外部来源链接" />
            </Form.Item>
            <Form.Item label="正文内容" name="content" rules={[{ required: true, message: "请输入文章内容" }]}>
              <Input.TextArea rows={8} />
            </Form.Item>
            <Form.Item label="英文正文" name="content_en">
              <Input.TextArea rows={8} placeholder="English body content for the English article page" />
            </Form.Item>
            <Form.Item label="SEO 标题" name="seo_title">
              <Input />
            </Form.Item>
            <Form.Item label="英文 SEO 标题" name="seo_title_en">
              <Input placeholder="English SEO title" />
            </Form.Item>
            <Form.Item label="SEO 描述" name="seo_description">
              <Input.TextArea rows={3} />
            </Form.Item>
            <Form.Item label="英文 SEO 描述" name="seo_description_en">
              <Input.TextArea rows={3} placeholder="English SEO description" />
            </Form.Item>
            <Form.Item label="SEO 关键词" name="seo_keywords">
              <Input placeholder="英歌, 风云英歌队, 潮汕文化" />
            </Form.Item>
            <Form.Item label="英文 SEO 关键词" name="seo_keywords_en">
              <Input placeholder="yingge, chaoshan culture, fengyun yingge" />
            </Form.Item>
            <Form.Item initialValue="draft" label="发布状态" name="status">
              <Select options={articleStatusOptions} />
            </Form.Item>
            <Form.Item initialValue={false} label="设为精选" name="is_featured">
              <Select
                options={[
                  { label: "否", value: false },
                  { label: "是", value: true },
                ]}
              />
            </Form.Item>
            <Space>
              <Button htmlType="submit" loading={creatingArticle} type="primary">
                创建文章
              </Button>
              <Button onClick={() => setCreateComposerOpen(false)}>收起</Button>
            </Space>
          </Form>
        </Card>
      ) : null}

      <Card title="分类与标签英文名">
        <Typography.Paragraph type="secondary">
          这里专门维护英文动态页里使用的分类名和标签名。中文主名与 slug 不动，只补英文显示层。
        </Typography.Paragraph>
        <div className="overview-action-grid overview-action-grid--stacked">
          <div className="overview-action">
            <Typography.Title level={4}>文章分类</Typography.Title>
            <Space className="stack-panel" direction="vertical" size={12} style={{ width: "100%" }}>
              {categories.map((item) => (
                <div className="editor-field editor-field--localized" key={`category-${item.id}`}>
                  <span>{item.slug}</span>
                  <div className="editor-field__localized-grid">
                    <div className="editor-field__localized-item">
                      <strong>默认 / 中文</strong>
                      <Input readOnly value={item.name} />
                    </div>
                    <div className="editor-field__localized-item">
                      <strong>English</strong>
                      <Input
                        onChange={(event) =>
                          setCategoryNameDrafts((current) => ({
                            ...current,
                            [item.id]: event.target.value,
                          }))
                        }
                        placeholder="English category name"
                        value={categoryNameDrafts[item.id] ?? ""}
                      />
                    </div>
                  </div>
                  <Button
                    loading={savingCategoryId === item.id}
                    onClick={() => void saveArticleCategoryName(item.id, categoryNameDrafts[item.id] ?? "")}
                    type="primary"
                  >
                    保存分类英文名
                  </Button>
                </div>
              ))}
            </Space>
          </div>

          <div className="overview-action">
            <Typography.Title level={4}>文章标签</Typography.Title>
            <Space className="stack-panel" direction="vertical" size={12} style={{ width: "100%" }}>
              {tags.map((item) => (
                <div className="editor-field editor-field--localized" key={`tag-${item.id}`}>
                  <span>{item.slug}</span>
                  <div className="editor-field__localized-grid">
                    <div className="editor-field__localized-item">
                      <strong>默认 / 中文</strong>
                      <Input readOnly value={item.name} />
                    </div>
                    <div className="editor-field__localized-item">
                      <strong>English</strong>
                      <Input
                        onChange={(event) =>
                          setTagNameDrafts((current) => ({
                            ...current,
                            [item.id]: event.target.value,
                          }))
                        }
                        placeholder="English tag name"
                        value={tagNameDrafts[item.id] ?? ""}
                      />
                    </div>
                  </div>
                  <Button
                    loading={savingTagId === item.id}
                    onClick={() => void saveArticleTagName(item.id, tagNameDrafts[item.id] ?? "")}
                    type="primary"
                  >
                    保存标签英文名
                  </Button>
                </div>
              ))}
            </Space>
          </div>
        </div>
      </Card>

      <Card title="文章总表">
        <div className="list-toolbar">
          <Input
            onChange={(event) => setArticleSearch(event.target.value)}
            placeholder="搜索标题、slug、摘要、作者"
            value={articleSearch}
          />
          <Select
            onChange={(value) => setArticleStatusFilter(value)}
            options={[{ label: "全部状态", value: "all" }, ...articleStatusOptions]}
            value={articleStatusFilter}
          />
        </div>
        <List
          dataSource={filteredArticles}
          locale={{ emptyText: "当前还没有文章内容" }}
          renderItem={(article) => (
            <List.Item>
              <List.Item.Meta
                title={
                  <Space wrap>
                    <span>{article.title}</span>
                    <Tag>{article.status}</Tag>
                    {article.is_featured ? <Tag color="gold">featured</Tag> : null}
                  </Space>
                }
                description={
                  <div className="meta-stack">
                    <span>{article.category?.name ?? "未分类"}</span>
                    <span>{article.tags.length > 0 ? article.tags.map((tag) => tag.name).join(" / ") : "未打标签"}</span>
                    <span>{article.slug}</span>
                    <span>{article.summary ?? "暂无摘要"}</span>
                    <span>{formatDate(article.published_at)}</span>
                  </div>
                }
              />
              <Space wrap className="list-actions">
                <Button onClick={() => openArticleEditor(article)}>编辑</Button>
                <Button href={`${SITE_BASE_URL}/news/${article.slug}`} target="_blank">
                  预览
                </Button>
                <Button
                  danger
                  loading={deletingArticleId === article.id}
                  onClick={() => void deleteArticle(article)}
                >
                  删除
                </Button>
              </Space>
            </List.Item>
          )}
        />
      </Card>

      {selectedArticle ? (
        <Card extra={<Button onClick={closeArticleEditor}>关闭编辑</Button>} title={`编辑文章：${selectedArticle.title}`}>
          <Space style={{ marginBottom: 16 }}>
            <Tag color="blue">英文状态：{selectedArticle.translation_status_en}</Tag>
            <Button
              loading={translatingArticleId === selectedArticle.id}
              onClick={() =>
                void translateArticle(
                  selectedArticle,
                  selectedArticle.title_en || selectedArticle.summary_en || selectedArticle.content_en
                    ? "regenerate"
                    : "generate",
                )
              }
            >
              {selectedArticle.title_en || selectedArticle.summary_en || selectedArticle.content_en
                ? "重新翻译英文"
                : "生成英文草稿"}
            </Button>
          </Space>
          <Form form={articleEditForm} layout="vertical" onFinish={(values) => void updateArticle(values)}>
            <Form.Item label="文章标题" name="title" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
            <Form.Item label="英文标题" name="title_en">
              <Input placeholder="English article title" />
            </Form.Item>
            <Form.Item label="Slug" name="slug" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
            <Form.Item label="文章分类" name="category_id">
              <Select allowClear options={categoryOptions} />
            </Form.Item>
            <Form.Item label="文章标签" name="tag_ids">
              <Select allowClear mode="multiple" options={tagOptions} />
            </Form.Item>
            <Form.Item label="摘要" name="summary">
              <Input.TextArea rows={3} />
            </Form.Item>
            <Form.Item label="英文摘要" name="summary_en">
              <Input.TextArea rows={3} placeholder="English summary for the newsroom and detail page" />
            </Form.Item>
            <Form.Item label="作者" name="author_name">
              <Input />
            </Form.Item>
            <Form.Item label="来源类型" name="source_type">
              <Select options={articleSourceTypeOptions} />
            </Form.Item>
            <Form.Item label="来源链接" name="source_url">
              <Input />
            </Form.Item>
            <Form.Item label="正文内容" name="content" rules={[{ required: true }]}>
              <Input.TextArea rows={8} />
            </Form.Item>
            <Form.Item label="英文正文" name="content_en">
              <Input.TextArea rows={8} placeholder="English body content for the English article page" />
            </Form.Item>
            <Form.Item label="SEO 标题" name="seo_title">
              <Input />
            </Form.Item>
            <Form.Item label="英文 SEO 标题" name="seo_title_en">
              <Input placeholder="English SEO title" />
            </Form.Item>
            <Form.Item label="SEO 描述" name="seo_description">
              <Input.TextArea rows={3} />
            </Form.Item>
            <Form.Item label="英文 SEO 描述" name="seo_description_en">
              <Input.TextArea rows={3} placeholder="English SEO description" />
            </Form.Item>
            <Form.Item label="SEO 关键词" name="seo_keywords">
              <Input />
            </Form.Item>
            <Form.Item label="英文 SEO 关键词" name="seo_keywords_en">
              <Input placeholder="yingge, chaoshan culture, fengyun yingge" />
            </Form.Item>
            <Form.Item label="发布状态" name="status">
              <Select options={articleStatusOptions} />
            </Form.Item>
            <Form.Item label="设为精选" name="is_featured">
              <Select
                options={[
                  { label: "否", value: false },
                  { label: "是", value: true },
                ]}
              />
            </Form.Item>
            <Button block htmlType="submit" loading={updatingArticleId === selectedArticle.id} type="primary">
              保存文章
            </Button>
          </Form>
        </Card>
      ) : null}

      <Drawer
        destroyOnClose
        footer={
          <Space>
            <Button onClick={closeWechatDrawer}>取消</Button>
            <Button
              disabled={!wechatPreview}
              loading={creatingWechatDraft}
              onClick={() => void confirmWechatImport()}
              type="primary"
            >
              确认导入为草稿
            </Button>
          </Space>
        }
        onClose={closeWechatDrawer}
        open={wechatDrawerOpen}
        title="公众号单篇导入"
        width={560}
      >
        <Typography.Paragraph type="secondary">
          粘贴公众号单篇链接后，先确认即将入库的标题、摘要和草稿说明，再决定是否导入。
        </Typography.Paragraph>
        <Form form={wechatDraftForm} layout="vertical" onFinish={(values) => void handleWechatPreview(values)}>
          <Form.Item
            label="公众号文章链接"
            name="source_url"
            rules={[{ required: true, message: "请输入公众号文章链接" }]}
          >
            <Input placeholder="https://mp.weixin.qq.com/s/..." />
          </Form.Item>
          <Form.Item label="草稿标题（可选）" name="title">
            <Input placeholder="不填则生成导入草稿标题" />
          </Form.Item>
          <Form.Item label="分类（可选）" name="category_id">
            <Select allowClear options={categoryOptions} placeholder="例如：新闻动态 / 文化内容" />
          </Form.Item>
          <Form.Item label="摘要（可选）" name="summary">
            <Input.TextArea rows={3} placeholder="可先写一段摘要，预览后仍可继续调整。" />
          </Form.Item>
          <Form.Item label="作者署名（可选）" name="author_name">
            <Input placeholder="默认会标记为微信公众号导入" />
          </Form.Item>
          <Button htmlType="submit" loading={previewingWechatImport} type="primary">
            解析预览
          </Button>
        </Form>

        {wechatPreview ? (
          <Card className="wechat-preview-card" style={{ marginTop: 16 }} title="导入预览">
            <div className="workspace-summary-grid workspace-summary-grid--three">
              <div className="workspace-summary-item">
                <span>建议标题</span>
                <Typography.Text>{wechatPreview.title}</Typography.Text>
              </div>
              <div className="workspace-summary-item">
                <span>建议 Slug</span>
                <Typography.Text>{wechatPreview.slug_suggestion}</Typography.Text>
              </div>
              <div className="workspace-summary-item">
                <span>默认作者</span>
                <Typography.Text>{wechatPreview.author_name ?? "未填写"}</Typography.Text>
              </div>
            </div>
            <div className="workspace-summary-item" style={{ marginTop: 14 }}>
              <span>摘要预览</span>
              <Typography.Paragraph>{wechatPreview.summary ?? "暂无摘要"}</Typography.Paragraph>
            </div>
            <div className="workspace-summary-item" style={{ marginTop: 14 }}>
              <span>导入说明</span>
              <Typography.Paragraph>{wechatPreview.import_note}</Typography.Paragraph>
            </div>
          </Card>
        ) : null}
      </Drawer>
    </div>
  );
}

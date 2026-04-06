import { Button, Card, Divider, Input, Select, Space, Tag, Typography } from "antd";

import { pageStatusOptions, SITE_BASE_URL } from "../lib/constants";
import { createPageDraft, createSectionDraft } from "../lib/helpers";
import type { PageDraft, PageItem, SectionDraft } from "../lib/types";

type PagesTabProps = {
  pages: PageItem[];
  pageDrafts: Record<string, PageDraft>;
  sectionDrafts: Record<number, SectionDraft>;
  savingPageKey: string | null;
  savingSectionId: number | null;
  updatePageDraft: (pageKey: string, patch: Partial<PageDraft>) => void;
  updateSectionDraft: (sectionId: number, patch: Partial<SectionDraft>) => void;
  savePage: (pageKey: string) => void | Promise<void>;
  saveSection: (pageKey: string, sectionId: number) => void | Promise<void>;
};

export function PagesTab({
  pages,
  pageDrafts,
  sectionDrafts,
  savingPageKey,
  savingSectionId,
  updatePageDraft,
  updateSectionDraft,
  savePage,
  saveSection,
}: PagesTabProps) {
  return (
    <div className="management-grid">
      {pages.map((page) => {
        const draft = pageDrafts[page.page_key] ?? createPageDraft(page);

        return (
          <Card
            key={page.page_key}
            title={
              <Space wrap>
                <span>{page.title}</span>
                <Tag color="blue">{page.page_key}</Tag>
                <Tag>{page.status}</Tag>
              </Space>
            }
          >
            <div className="editor-grid">
              <label className="editor-field">
                <span>页面标题</span>
                <Input
                  onChange={(event) =>
                    updatePageDraft(page.page_key, { title: event.target.value })
                  }
                  value={draft.title}
                />
              </label>
              <label className="editor-field">
                <span>页面副标题</span>
                <Input
                  onChange={(event) =>
                    updatePageDraft(page.page_key, { subtitle: event.target.value })
                  }
                  value={draft.subtitle}
                />
              </label>
              <label className="editor-field editor-field--full">
                <span>页面摘要</span>
                <Input.TextArea
                  onChange={(event) =>
                    updatePageDraft(page.page_key, { summary: event.target.value })
                  }
                  rows={3}
                  value={draft.summary}
                />
              </label>
              <label className="editor-field">
                <span>SEO 标题</span>
                <Input
                  onChange={(event) =>
                    updatePageDraft(page.page_key, { seo_title: event.target.value })
                  }
                  value={draft.seo_title}
                />
              </label>
              <label className="editor-field">
                <span>状态</span>
                <Select
                  onChange={(value) => updatePageDraft(page.page_key, { status: value })}
                  options={pageStatusOptions}
                  value={draft.status}
                />
              </label>
              <label className="editor-field editor-field--full">
                <span>SEO 描述</span>
                <Input.TextArea
                  onChange={(event) =>
                    updatePageDraft(page.page_key, {
                      seo_description: event.target.value,
                    })
                  }
                  rows={3}
                  value={draft.seo_description}
                />
              </label>
              <label className="editor-field editor-field--full">
                <span>SEO 关键词</span>
                <Input
                  onChange={(event) =>
                    updatePageDraft(page.page_key, { seo_keywords: event.target.value })
                  }
                  value={draft.seo_keywords}
                />
              </label>
            </div>
            <Divider />
            <div className="section-editor-list">
              {page.sections.map((section) => {
                const sectionDraft = sectionDrafts[section.id] ?? createSectionDraft(section);

                return (
                  <div className="section-editor-item" key={section.id}>
                    <div className="section-editor-grid">
                      <label className="editor-field">
                        <span>模块名称</span>
                        <Input
                          onChange={(event) =>
                            updateSectionDraft(section.id, {
                              section_name: event.target.value,
                            })
                          }
                          value={sectionDraft.section_name}
                        />
                      </label>
                      <label className="editor-field">
                        <span>排序</span>
                        <Input
                          onChange={(event) =>
                            updateSectionDraft(section.id, {
                              sort_order: Number(event.target.value) || 0,
                            })
                          }
                          type="number"
                          value={sectionDraft.sort_order}
                        />
                      </label>
                      <label className="editor-field">
                        <span>启用状态</span>
                        <Select
                          onChange={(value) =>
                            updateSectionDraft(section.id, {
                              is_enabled: value,
                            })
                          }
                          options={[
                            { label: "启用", value: true },
                            { label: "停用", value: false },
                          ]}
                          value={sectionDraft.is_enabled}
                        />
                      </label>
                      <label className="editor-field editor-field--full">
                        <span>Props JSON</span>
                        <Input.TextArea
                          onChange={(event) =>
                            updateSectionDraft(section.id, {
                              props_json_text: event.target.value,
                            })
                          }
                          placeholder='{"headline":"可运营内容","items":["A","B"]}'
                          rows={8}
                          value={sectionDraft.props_json_text}
                        />
                      </label>
                    </div>
                    <div className="section-editor-footer">
                      <Space wrap>
                        <Tag color="blue">{section.section_key}</Tag>
                        <Tag>{section.section_type}</Tag>
                      </Space>
                      <Button
                        loading={savingSectionId === section.id}
                        onClick={() => void saveSection(page.page_key, section.id)}
                      >
                        保存模块
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="card-footer">
              <Typography.Text type="secondary">{page.path}</Typography.Text>
              <Space wrap className="list-actions">
                <Button href={`${SITE_BASE_URL}${page.path}`} target="_blank">
                  预览页面
                </Button>
                <Button
                  loading={savingPageKey === page.page_key}
                  onClick={() => void savePage(page.page_key)}
                  type="primary"
                >
                  保存页面
                </Button>
              </Space>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

import { Button, Card, Space, Tag, Typography } from "antd";

import type { PageItem } from "../lib/types";

type SeoSettingsTabProps = {
  pages: PageItem[];
  openWorkspace?: (workspaceKey: string) => void;
};

type SeoAuditItem = {
  pageKey: string;
  title: string;
  missingDefault: string[];
  missingEnglish: string[];
  path: string;
};

function createSeoAudit(pages: PageItem[]): SeoAuditItem[] {
  return pages.map((page) => ({
    pageKey: page.page_key,
    title: page.title,
    path: page.path,
    missingDefault: [
      page.seo_title ? null : "SEO 标题",
      page.seo_description ? null : "SEO 描述",
      page.seo_keywords ? null : "SEO 关键词",
    ].filter(Boolean) as string[],
    missingEnglish: [
      page.seo_title_en ? null : "英文 SEO 标题",
      page.seo_description_en ? null : "英文 SEO 描述",
      page.seo_keywords_en ? null : "英文 SEO 关键词",
    ].filter(Boolean) as string[],
  }));
}

export function SeoSettingsTab({ pages, openWorkspace }: SeoSettingsTabProps) {
  const seoAudit = createSeoAudit(
    pages.filter((page) => ["home", "about", "culture", "contact", "news", "gallery"].includes(page.page_key)),
  );
  const missingDefaultCount = seoAudit.filter((item) => item.missingDefault.length > 0).length;
  const missingEnglishCount = seoAudit.filter((item) => item.missingEnglish.length > 0).length;
  const completeCount = seoAudit.filter(
    (item) => item.missingDefault.length === 0 && item.missingEnglish.length === 0,
  ).length;

  return (
    <Space className="stack-panel" direction="vertical" size={16}>
      <Card className="workspace-panel-card" title="SEO 基础工作台">
        <div className="workspace-summary-grid workspace-summary-grid--three">
          <div className="workspace-summary-item">
            <span>默认 SEO 待补齐</span>
            <strong>{missingDefaultCount}</strong>
            <Typography.Text type="secondary">
              这里优先检查标题、描述和关键词是否完整，避免页面上线后只靠正文内容兜底。
            </Typography.Text>
          </div>
          <div className="workspace-summary-item">
            <span>需要补齐英文 SEO</span>
            <strong>{missingEnglishCount}</strong>
            <Typography.Text type="secondary">
              国际访客入口要看英文 SEO 是否完整，尤其是首页、关于风云和英歌文化。
            </Typography.Text>
          </div>
          <div className="workspace-summary-item">
            <span>已完整页面</span>
            <strong>{completeCount}</strong>
            <Typography.Text type="secondary">
              这些页面的默认与英文 SEO 已齐备，更适合继续做内容质量优化。
            </Typography.Text>
          </div>
        </div>
      </Card>

      <Card className="workspace-panel-card" title="SEO 巡检建议">
        <div className="overview-action-grid overview-action-grid--stacked">
          <div className="overview-action">
            <Typography.Title level={4}>先补首页和品牌页</Typography.Title>
            <Typography.Paragraph>
              首页、关于风云和英歌文化通常承担最多品牌搜索流量，建议优先补齐这三页的标题、描述和英文字段。
            </Typography.Paragraph>
          </div>
          <div className="overview-action">
            <Typography.Title level={4}>页面改动回到对应工作区</Typography.Title>
            <Typography.Paragraph>
              SEO 真正的编辑入口仍在各个门户页面工作台里，这里负责统一巡检和提醒，不重复造一套保存流程。
            </Typography.Paragraph>
          </div>
        </div>
      </Card>

      <div className="page-map-grid">
        {seoAudit.map((item) => {
          const isComplete = item.missingDefault.length === 0 && item.missingEnglish.length === 0;

          return (
            <div className="page-map-card" key={item.pageKey}>
              <div className="page-map-card__meta">
                <Tag color={isComplete ? "green" : "gold"}>{isComplete ? "SEO 完整" : "待补齐"}</Tag>
                <Tag>{item.path}</Tag>
              </div>
              <Typography.Text strong>{item.title}</Typography.Text>
              <Typography.Paragraph type="secondary">
                {item.missingDefault.length > 0
                  ? `默认字段缺少：${item.missingDefault.join("、")}`
                  : "默认 SEO 字段已完整。"}
              </Typography.Paragraph>
              <Typography.Paragraph type="secondary">
                {item.missingEnglish.length > 0
                  ? `英文字段缺少：${item.missingEnglish.join("、")}`
                  : "英文 SEO 字段已完整。"}
              </Typography.Paragraph>
              <Space wrap>
                <Button onClick={() => openWorkspace?.(`portal:${item.pageKey}`)} type="primary">
                  前往页面编辑
                </Button>
              </Space>
            </div>
          );
        })}
      </div>
    </Space>
  );
}

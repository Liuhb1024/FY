import { Button, Card, List, Space, Tag, Typography } from "antd";

import type {
  DashboardOverviewMetrics,
  DashboardPriorityItem,
  DashboardQuickAction,
} from "../lib/dashboard";
import type {
  ArticleItem,
  MilestoneItem,
  PageItem,
  MediaItem,
  VisitOverview,
} from "../lib/types";

type DashboardCommandCenterProps = {
  stats: {
    pages: number;
    leads: number;
    media: number;
    articles: number;
    visits: number;
  };
  metrics: DashboardOverviewMetrics;
  priorities: DashboardPriorityItem[];
  quickActions: DashboardQuickAction[];
  pages: PageItem[];
  articles: ArticleItem[];
  media: MediaItem[];
  milestones: MilestoneItem[];
  visitOverview: VisitOverview;
  leadStatusSummary: Array<{ label: string; value: string; count: number }>;
  onSelectWorkspace: (workspace: string) => void;
};

function toneColor(tone: DashboardPriorityItem["tone"]) {
  if (tone === "critical") {
    return "red";
  }
  if (tone === "warning") {
    return "gold";
  }
  if (tone === "success") {
    return "green";
  }
  return "blue";
}

export function DashboardCommandCenter({
  stats,
  metrics,
  priorities,
  quickActions,
  pages,
  articles,
  media,
  milestones,
  visitOverview,
  leadStatusSummary,
  onSelectWorkspace,
}: DashboardCommandCenterProps) {
  const latestArticles = articles.slice(0, 4);
  const latestMedia = media.slice(0, 4);
  const latestMilestones = milestones.slice(0, 4);
  const publishedArticles = articles.filter((item) => item.status === "published").length;
  const publishedMilestones = milestones.filter((item) => item.status === "published").length;
  const maxTopPageVisits = Math.max(...visitOverview.top_pages.map((item) => item.visits), 1);
  const maxLeadSummaryCount = Math.max(...leadStatusSummary.map((item) => item.count), 1);

  return (
    <div className="command-center-stack">
      <div className="command-kpi-grid">
        <Card className="command-kpi-card command-kpi-card--accent">
          <span className="command-kpi-card__label">待跟进线索</span>
          <strong>{metrics.pendingLeads}</strong>
          <Typography.Text>优先处理尚未完成首次响应的合作需求。</Typography.Text>
        </Card>
        <Card className="command-kpi-card">
          <span className="command-kpi-card__label">草稿内容</span>
          <strong>{metrics.draftArticles + metrics.draftMilestones}</strong>
          <Typography.Text>
            文章 {metrics.draftArticles} / 里程碑 {metrics.draftMilestones}
          </Typography.Text>
        </Card>
        <Card className="command-kpi-card">
          <span className="command-kpi-card__label">站点访问</span>
          <strong>{stats.visits}</strong>
          <Typography.Text>
            {metrics.topVisitedPath ? `当前最常访问页面：${metrics.topVisitedPath}` : "访问数据仍在积累"}
          </Typography.Text>
        </Card>
        <Card className="command-kpi-card">
          <span className="command-kpi-card__label">英文待补齐</span>
          <strong>{metrics.translationBacklog}</strong>
          <Typography.Text>需要继续补英文或人工复核的内容数量。</Typography.Text>
        </Card>
      </div>

      <div className="command-main-grid">
        <Card className="overview-card" title="今日重点">
          <div className="command-panel-list">
            {priorities.map((item) => (
              <div className="command-panel-button" key={item.key}>
                <div className="command-panel-button__body">
                  <Space wrap>
                    <Typography.Title level={5}>{item.title}</Typography.Title>
                    <Tag color={toneColor(item.tone)}>{item.tone}</Tag>
                  </Space>
                  <Typography.Paragraph>{item.description}</Typography.Paragraph>
                </div>
                <Button onClick={() => onSelectWorkspace(item.workspace)}>
                  查看{item.title}
                </Button>
              </div>
            ))}
          </div>
        </Card>

        <Card className="overview-card" title="快捷操作">
          <div className="command-panel-list">
            {quickActions.map((item) => (
              <div className="command-panel-button" key={item.key}>
                <div className="command-panel-button__body">
                  <Typography.Title level={5}>{item.title}</Typography.Title>
                  <Typography.Paragraph>{item.description}</Typography.Paragraph>
                </div>
                <Button onClick={() => onSelectWorkspace(item.workspace)}>打开{item.title}</Button>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="command-health-grid">
        <Card className="overview-card" title="内容运营">
          <div className="command-health-list">
            <div className="command-health-row">
              <span>门户页面</span>
              <strong>{pages.length}</strong>
            </div>
            <div className="command-health-row">
              <span>文章草稿 / 已发布</span>
              <strong>
                {metrics.draftArticles} / {publishedArticles}
              </strong>
            </div>
            <div className="command-health-row">
              <span>里程碑草稿 / 已发布</span>
              <strong>
                {metrics.draftMilestones} / {publishedMilestones}
              </strong>
            </div>
            <div className="command-health-row">
              <span>可直接使用素材</span>
              <strong>{metrics.readyMedia}</strong>
            </div>
          </div>
        </Card>

        <Card className="overview-card" title="合作线索">
          <div className="command-traffic-grid">
            <div className="command-lead-summary">
              {leadStatusSummary.map((item) => (
                <div className="command-lead-summary__item" key={item.value}>
                  <div className="command-metric-row">
                    <span>{item.label}</span>
                    <strong>{item.count}</strong>
                  </div>
                  <div className="command-metric-bar">
                    <span
                      style={{
                        width: `${Math.max(18, Math.round((item.count / maxLeadSummaryCount) * 100))}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="command-health-list">
              <div className="command-health-row">
                <span>待首次响应</span>
                <strong>{metrics.pendingLeads}</strong>
              </div>
              <div className="command-health-row">
                <span>线索总量</span>
                <strong>{stats.leads}</strong>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="command-activity-grid">
        <Card className="overview-card" title="最近更新">
          <div className="command-activity-columns">
            <div className="command-activity-section">
              <div className="command-activity-section__header">
                <Typography.Title level={5}>最近文章</Typography.Title>
                <Button size="small" onClick={() => onSelectWorkspace("articles")}>
                  查看全部文章
                </Button>
              </div>
              <List
                dataSource={latestArticles}
                locale={{ emptyText: "暂无文章活动" }}
                renderItem={(item) => (
                  <List.Item>
                    <List.Item.Meta
                      title={item.title}
                      description={<span>{item.status}</span>}
                    />
                  </List.Item>
                )}
              />
            </div>
            <div className="command-activity-section">
              <div className="command-activity-section__header">
                <Typography.Title level={5}>最近素材</Typography.Title>
                <Button size="small" onClick={() => onSelectWorkspace("assets:images")}>
                  查看全部素材
                </Button>
              </div>
              <List
                dataSource={latestMedia}
                locale={{ emptyText: "暂无素材活动" }}
                renderItem={(item) => (
                  <List.Item>
                    <List.Item.Meta
                      title={item.original_name}
                      description={<span>{item.status}</span>}
                    />
                  </List.Item>
                )}
              />
            </div>
            <div className="command-activity-section">
              <div className="command-activity-section__header">
                <Typography.Title level={5}>最近里程碑</Typography.Title>
                <Button size="small" onClick={() => onSelectWorkspace("milestones")}>
                  查看全部里程碑
                </Button>
              </div>
              <List
                dataSource={latestMilestones}
                locale={{ emptyText: "暂无里程碑活动" }}
                renderItem={(item) => (
                  <List.Item>
                    <List.Item.Meta
                      title={item.title}
                      description={<span>{item.status}</span>}
                    />
                  </List.Item>
                )}
              />
            </div>
          </div>
        </Card>

        <Card className="overview-card" title="站点观察">
          <div className="command-traffic-grid">
            <div className="command-top-pages">
              {visitOverview.top_pages.length > 0 ? (
                visitOverview.top_pages.map((item) => (
                  <div className="command-top-pages__item" key={item.page_path}>
                    <div className="command-metric-row">
                      <span>{item.page_path}</span>
                      <strong>{item.visits}</strong>
                    </div>
                    <div className="command-metric-bar">
                      <span
                        style={{
                          width: `${Math.max(18, Math.round((item.visits / maxTopPageVisits) * 100))}%`,
                        }}
                      />
                    </div>
                  </div>
                ))
              ) : (
                <Typography.Text type="secondary">访问数据还在积累中。</Typography.Text>
              )}
            </div>
            <div className="command-health-list">
              <div className="command-health-row">
                <span>累计访问</span>
                <strong>{stats.visits}</strong>
              </div>
              <div className="command-health-row">
                <span>高访问页面</span>
                <strong>{metrics.topVisitedPath ?? "暂无"}</strong>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

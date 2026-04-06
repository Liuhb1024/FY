import { Card, Col, List, Row, Space, Statistic, Tag, Typography } from "antd";

import { formatDate } from "../lib/helpers";
import type { VisitOverview } from "../lib/types";

type AnalyticsTabProps = {
  visitOverview: VisitOverview;
};

export function AnalyticsTab({ visitOverview }: AnalyticsTabProps) {
  return (
    <div className="management-grid">
      <Row gutter={[16, 16]}>
        <Col xs={24} md={12} xl={8}>
          <Card>
            <Statistic title="总访问事件" value={visitOverview.total_visits} />
          </Card>
        </Col>
        <Col xs={24} md={12} xl={8}>
          <Card>
            <Statistic title="唯一会话" value={visitOverview.unique_sessions} />
          </Card>
        </Col>
        <Col xs={24} md={24} xl={8}>
          <Card title="Top Pages">
            <div className="analytics-top-pages">
              {visitOverview.top_pages.length > 0 ? (
                visitOverview.top_pages.map((item) => (
                  <div className="analytics-top-pages__item" key={item.page_path}>
                    <span>{item.page_path}</span>
                    <strong>{item.visits}</strong>
                  </div>
                ))
              ) : (
                <Typography.Text type="secondary">访问数据还在积累中。</Typography.Text>
              )}
            </div>
          </Card>
        </Col>
      </Row>

      <Card title="最近访问事件">
        <List
          dataSource={visitOverview.recent_events}
          locale={{ emptyText: "当前还没有访问事件" }}
          renderItem={(event) => (
            <List.Item>
              <List.Item.Meta
                title={
                  <Space wrap>
                    <span>{event.page_path}</span>
                    {event.device_type ? <Tag>{event.device_type}</Tag> : null}
                    {event.browser ? <Tag color="blue">{event.browser}</Tag> : null}
                    {event.os ? <Tag color="gold">{event.os}</Tag> : null}
                  </Space>
                }
                description={
                  <div className="meta-stack">
                    <span>{event.referer ?? "无来源页"}</span>
                    <span>
                      Session: {event.session_id ?? "无"} / UTM: {event.utm_source ?? "-"} /{" "}
                      {event.utm_medium ?? "-"} / {event.utm_campaign ?? "-"}
                    </span>
                    <span>IP: {event.ip_address ?? "未知"} / {formatDate(event.created_at)}</span>
                  </div>
                }
              />
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
}

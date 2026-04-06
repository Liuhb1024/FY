import { useMemo, useState } from "react";
import { Button, Card, Drawer, Input, Select, Space, Tag, Typography } from "antd";
import { ProTable, type ProColumns } from "@ant-design/pro-components";

import { leadStatusOptions } from "../lib/constants";
import { formatDate } from "../lib/helpers";
import type { LeadDraft, LeadItem } from "../lib/types";

type LeadsTabProps = {
  filteredLeads: LeadItem[];
  leadDrafts: Record<number, LeadDraft>;
  leadSearch: string;
  leadStatusFilter: string;
  leadStatusSummary: Array<{ label: string; value: string; count: number }>;
  savingLeadId: number | null;
  setLeadSearch: (value: string) => void;
  setLeadStatusFilter: (value: string) => void;
  updateLeadDraft: (leadId: number, patch: Partial<LeadDraft>) => void;
  saveLead: (leadId: number) => void | Promise<void>;
};

function getLeadTypeLabel(value: string) {
  const labelMap: Record<string, string> = {
    commercial: "商业合作",
    business: "商务合作",
    brand: "品牌活动",
    media: "媒体合作",
    campus: "校园活动",
  };

  return labelMap[value] ?? value;
}

export function LeadsTab({
  filteredLeads,
  leadDrafts,
  leadSearch,
  leadStatusFilter,
  leadStatusSummary,
  savingLeadId,
  setLeadSearch,
  setLeadStatusFilter,
  updateLeadDraft,
  saveLead,
}: LeadsTabProps) {
  const [viewMode, setViewMode] = useState<"table" | "card">("table");
  const [selectedLeadId, setSelectedLeadId] = useState<number | null>(null);

  const pendingCount =
    leadStatusSummary.find((item) => item.value === "pending")?.count ?? 0;
  const activeCount = filteredLeads.length;
  const leadTypeSummary = useMemo(() => {
    const counts = new Map<string, number>();
    filteredLeads.forEach((lead) => {
      counts.set(lead.lead_type, (counts.get(lead.lead_type) ?? 0) + 1);
    });
    return Array.from(counts.entries())
      .map(([leadType, count]) => ({
        leadType,
        count,
        label: getLeadTypeLabel(leadType),
      }))
      .sort((left, right) => right.count - left.count)
      .slice(0, 4);
  }, [filteredLeads]);

  const selectedLead = filteredLeads.find((item) => item.id === selectedLeadId) ?? null;

  const columns: ProColumns<LeadItem>[] = [
    {
      title: "线索",
      key: "lead",
      width: 280,
      render: (_, lead) => (
        <div className="meta-stack">
          <Space wrap>
            <strong>{lead.name}</strong>
            <Tag>{lead.status}</Tag>
            <Tag color="blue">{getLeadTypeLabel(lead.lead_type)}</Tag>
          </Space>
          <span>{lead.organization ?? "未填写单位"}</span>
          <span>{lead.phone ?? lead.email ?? "未填写联系方式"}</span>
          <span>{formatDate(lead.created_at)}</span>
        </div>
      ),
    },
    {
      title: "活动信息",
      key: "event",
      width: 240,
      render: (_, lead) => (
        <div className="meta-stack">
          <span>{lead.event_date ?? "未填写活动时间"}</span>
          <span>{lead.event_location ?? "未填写活动地点"}</span>
          <span>{lead.budget_range ?? "未填写预算范围"}</span>
        </div>
      ),
    },
    {
      title: "需求说明",
      dataIndex: "message",
      width: 280,
      render: (_, lead) => <span>{lead.message ?? "未填写需求说明"}</span>,
    },
    {
      title: "处理",
      key: "actions",
      width: 150,
      render: (_, lead) => (
        <Button onClick={() => setSelectedLeadId(lead.id)} type="primary">
          查看详情
        </Button>
      ),
    },
  ];

  function renderLeadCard(lead: LeadItem) {
    return (
      <div className="page-map-card" key={lead.id}>
        <div className="page-map-card__meta">
          <Tag>{lead.status}</Tag>
          <Tag color="blue">{getLeadTypeLabel(lead.lead_type)}</Tag>
        </div>
        <Typography.Text strong>{lead.name}</Typography.Text>
        <Typography.Paragraph type="secondary">
          {lead.organization ?? "未填写单位"}
        </Typography.Paragraph>
        <div className="meta-stack">
          <span>{lead.phone ?? lead.email ?? "未填写联系方式"}</span>
          <span>{lead.event_date ?? "未填写活动时间"}</span>
          <span>{lead.event_location ?? "未填写活动地点"}</span>
          <span>{lead.budget_range ?? "未填写预算范围"}</span>
        </div>
        <Typography.Paragraph>{lead.message ?? "未填写需求说明"}</Typography.Paragraph>
        <Space wrap>
          <Button onClick={() => setSelectedLeadId(lead.id)} type="primary">
            查看详情
          </Button>
        </Space>
      </div>
    );
  }

  return (
    <div className="portal-editor-shell">
      <Card title="合作线索工作台">
        <div className="workspace-summary-grid workspace-summary-grid--three">
          <div className="workspace-summary-item">
            <span>待处理线索</span>
            <strong>{pendingCount}</strong>
            <Typography.Text>优先处理首次响应，避免线索在后台积压。</Typography.Text>
          </div>
          <div className="workspace-summary-item">
            <span>当前筛选结果</span>
            <strong>{activeCount}</strong>
            <Typography.Text>这里展示当前搜索和状态筛选后的合作需求。</Typography.Text>
          </div>
          <div className="workspace-summary-item">
            <span>主要合作类型</span>
            <strong>{leadTypeSummary[0]?.label ?? "暂无"}</strong>
            <Typography.Text>辅助判断当前线索更偏向哪类合作场景。</Typography.Text>
          </div>
        </div>

        <div className="newsroom-workspace-actions">
          <div className="newsroom-workspace-actions__copy">
            <Typography.Title level={4}>线索处理节奏</Typography.Title>
            <Typography.Paragraph>
              先用状态筛选锁定待处理项，再进入详情抽屉补充备注、更新状态。卡片视图适合快速浏览上下文，表格视图适合批量处理。
            </Typography.Paragraph>
          </div>
          <Space wrap>
            <Button onClick={() => setViewMode("table")} type={viewMode === "table" ? "primary" : "default"}>
              表格视图
            </Button>
            <Button onClick={() => setViewMode("card")} type={viewMode === "card" ? "primary" : "default"}>
              卡片视图
            </Button>
          </Space>
        </div>
      </Card>

      <div className="workspace-guide">
        <div className="workspace-guide__block">
          <Typography.Text className="workspace-guide__label">状态主筛选</Typography.Text>
          <div className="list-toolbar" style={{ marginTop: 12 }}>
            <Input
              onChange={(event) => setLeadSearch(event.target.value)}
              placeholder="搜索姓名、单位、联系方式、需求"
              value={leadSearch}
            />
            <Select
              onChange={setLeadStatusFilter}
              options={[{ label: "全部状态", value: "all" }, ...leadStatusOptions]}
              value={leadStatusFilter}
            />
          </div>
        </div>
        <div className="workspace-guide__block">
          <Typography.Text className="workspace-guide__label">合作类型辅助理解</Typography.Text>
          <Space size={[8, 8]} wrap style={{ marginTop: 12 }}>
            {leadTypeSummary.length > 0 ? (
              leadTypeSummary.map((item) => (
                <Tag color="blue" key={item.leadType}>
                  {item.label} {item.count}
                </Tag>
              ))
            ) : (
              <Tag>暂无线索</Tag>
            )}
          </Space>
        </div>
      </div>

      {viewMode === "table" ? (
        <ProTable<LeadItem>
          className="pro-table-compact"
          columns={columns}
          dataSource={filteredLeads}
          options={false}
          pagination={false}
          rowKey="id"
          search={false}
          toolBarRender={false}
        />
      ) : (
        <div className="page-map-grid">
          {filteredLeads.map((lead) => renderLeadCard(lead))}
        </div>
      )}

      <Drawer
        destroyOnClose
        onClose={() => setSelectedLeadId(null)}
        open={Boolean(selectedLead)}
        title={selectedLead ? `线索详情：${selectedLead.name}` : "线索详情"}
        width={460}
      >
        {selectedLead ? (
          <div className="lead-workspace-drawer">
            <div className="meta-stack">
              <Space wrap>
                <Tag>{selectedLead.status}</Tag>
                <Tag color="blue">{getLeadTypeLabel(selectedLead.lead_type)}</Tag>
              </Space>
              <span>{selectedLead.organization ?? "未填写单位"}</span>
              <span>{selectedLead.phone ?? selectedLead.email ?? "未填写联系方式"}</span>
              <span>{formatDate(selectedLead.created_at)}</span>
            </div>

            <Card size="small" title="活动信息">
              <div className="meta-stack">
                <span>{selectedLead.event_date ?? "未填写活动时间"}</span>
                <span>{selectedLead.event_location ?? "未填写活动地点"}</span>
                <span>{selectedLead.budget_range ?? "未填写预算范围"}</span>
              </div>
            </Card>

            <Card size="small" title="需求说明">
              <Typography.Paragraph>
                {selectedLead.message ?? "未填写需求说明"}
              </Typography.Paragraph>
            </Card>

            <Card size="small" title="跟进操作">
              <div className="lead-actions">
                <Select
                  onChange={(value) => updateLeadDraft(selectedLead.id, { status: value })}
                  options={leadStatusOptions}
                  value={leadDrafts[selectedLead.id]?.status ?? selectedLead.status}
                />
                <Input.TextArea
                  onChange={(event) =>
                    updateLeadDraft(selectedLead.id, { admin_remark: event.target.value })
                  }
                  placeholder="填写后台跟进备注"
                  rows={5}
                  value={leadDrafts[selectedLead.id]?.admin_remark ?? ""}
                />
                <Button
                  loading={savingLeadId === selectedLead.id}
                  onClick={() => void saveLead(selectedLead.id)}
                  type="primary"
                >
                  保存跟进
                </Button>
              </div>
            </Card>
          </div>
        ) : null}
      </Drawer>
    </div>
  );
}

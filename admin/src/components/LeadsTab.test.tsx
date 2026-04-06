import { fireEvent, render, screen } from "@testing-library/react";

import { LeadsTab } from "./LeadsTab";
import type { LeadDraft, LeadItem } from "../lib/types";

function createLeadsFixture(): LeadItem[] {
  return [
    {
      id: 1,
      lead_type: "commercial",
      name: "张三",
      phone: "13800000000",
      email: "zhangsan@example.com",
      organization: "文旅集团",
      event_date: "2026-05-01",
      event_location: "广州",
      budget_range: "5-8万",
      status: "pending",
      message: "希望邀请团队参加文旅活动开幕演出。",
      admin_remark: "已收到需求，待回访。",
      created_at: "2026-04-06T10:00:00Z",
    },
    {
      id: 2,
      lead_type: "campus",
      name: "李四",
      phone: "13900000000",
      email: null,
      organization: "某大学",
      event_date: "2026-05-20",
      event_location: "深圳",
      budget_range: "2-3万",
      status: "following",
      message: "校庆活动需要英歌节目。",
      admin_remark: null,
      created_at: "2026-04-06T11:00:00Z",
    },
  ];
}

function renderLeadsTab() {
  const updateLeadDraft = vi.fn();
  const saveLead = vi.fn();
  const leadDrafts: Record<number, LeadDraft> = {
    1: { status: "pending", admin_remark: "已收到需求，待回访。" },
    2: { status: "following", admin_remark: "" },
  };

  render(
    <LeadsTab
      filteredLeads={createLeadsFixture()}
      leadDrafts={leadDrafts}
      leadSearch=""
      leadStatusFilter="all"
      leadStatusSummary={[
        { label: "待处理", value: "pending", count: 1 },
        { label: "跟进中", value: "following", count: 1 },
      ]}
      saveLead={saveLead}
      savingLeadId={null}
      setLeadSearch={() => {}}
      setLeadStatusFilter={() => {}}
      updateLeadDraft={updateLeadDraft}
    />,
  );

  return { saveLead, updateLeadDraft };
}

describe("LeadsTab", () => {
  test("renders the leads workspace shell and view switcher", () => {
    renderLeadsTab();

    expect(screen.getByText("合作线索工作台")).toBeInTheDocument();
    expect(screen.getByText("待处理线索")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "表格视图" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "卡片视图" })).toBeInTheDocument();
  });

  test("switches to card view and opens the lead detail drawer", () => {
    renderLeadsTab();

    fireEvent.click(screen.getByRole("button", { name: "卡片视图" }));
    fireEvent.click(screen.getAllByRole("button", { name: "查看详情" })[0]);

    expect(screen.getByText("线索详情：张三")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("填写后台跟进备注")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "保存跟进" })).toBeInTheDocument();
  });
});

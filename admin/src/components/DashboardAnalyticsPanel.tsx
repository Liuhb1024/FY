import { Button, Card, Space, Tag, Typography } from "antd";
import ReactEChartsCore from "echarts-for-react/lib/core";
import { BarChart, LineChart, PieChart } from "echarts/charts";
import {
  GridComponent,
  LegendComponent,
  TitleComponent,
  TooltipComponent,
  type GridComponentOption,
  type LegendComponentOption,
  type TitleComponentOption,
  type TooltipComponentOption,
} from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";
import type { ComposeOption } from "echarts/core";
import type {
  BarSeriesOption,
  LineSeriesOption,
  PieSeriesOption,
} from "echarts/charts";
import * as echarts from "echarts/core";

import {
  createArticleStatusChart,
  createDeviceChart,
  createLeadStatusChart,
  createMediaTypeChart,
  createTopPagesChart,
  createVisitTrendChart,
} from "../lib/dashboard-analytics";
import type { DashboardState } from "../lib/types";

echarts.use([
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  LineChart,
  BarChart,
  PieChart,
  CanvasRenderer,
]);

type ChartOption = ComposeOption<
  | TitleComponentOption
  | TooltipComponentOption
  | LegendComponentOption
  | GridComponentOption
  | LineSeriesOption
  | BarSeriesOption
  | PieSeriesOption
>;

type DashboardAnalyticsPanelProps = {
  dashboard: DashboardState;
  onSelectWorkspace: (workspace: string) => void;
};

const chartPalette = ["#d9ab56", "#f3d7a1", "#7bc6b2", "#5e9cff", "#d9786b", "#8f78ff"];

function createLineOption(
  title: string,
  labels: string[],
  series: Array<{ name: string; data: number[]; color: string }>,
): ChartOption {
  return {
    title: { text: title, textStyle: { color: "#f3ede3", fontSize: 14, fontWeight: 600 } },
    color: series.map((item) => item.color),
    tooltip: { trigger: "axis" },
    grid: { left: 18, right: 18, top: 48, bottom: 28, containLabel: true },
    legend: {
      top: 18,
      right: 8,
      textStyle: { color: "rgba(243, 237, 227, 0.72)" },
    },
    xAxis: {
      type: "category",
      data: labels,
      boundaryGap: false,
      axisLine: { lineStyle: { color: "rgba(243, 237, 227, 0.12)" } },
      axisLabel: { color: "rgba(243, 237, 227, 0.6)" },
    },
    yAxis: {
      type: "value",
      splitLine: { lineStyle: { color: "rgba(243, 237, 227, 0.08)" } },
      axisLabel: { color: "rgba(243, 237, 227, 0.6)" },
    },
    series: series.map((item) => ({
      name: item.name,
      type: "line",
      smooth: true,
      symbol: "circle",
      symbolSize: 8,
      areaStyle: { opacity: 0.12 },
      lineStyle: { width: 3 },
      data: item.data,
    })),
  };
}

function createBarOption(
  title: string,
  labels: string[],
  values: number[],
  color: string,
): ChartOption {
  return {
    title: { text: title, textStyle: { color: "#f3ede3", fontSize: 14, fontWeight: 600 } },
    color: [color],
    tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
    grid: { left: 18, right: 18, top: 48, bottom: 20, containLabel: true },
    xAxis: {
      type: "value",
      splitLine: { lineStyle: { color: "rgba(243, 237, 227, 0.08)" } },
      axisLabel: { color: "rgba(243, 237, 227, 0.6)" },
    },
    yAxis: {
      type: "category",
      data: labels,
      axisTick: { show: false },
      axisLine: { show: false },
      axisLabel: { color: "rgba(243, 237, 227, 0.72)" },
    },
    series: [
      {
        type: "bar",
        data: values,
        barWidth: 14,
        showBackground: true,
        backgroundStyle: { color: "rgba(255, 255, 255, 0.04)" },
        itemStyle: { borderRadius: [0, 10, 10, 0] },
      },
    ],
  };
}

function createDonutOption(title: string, labels: string[], values: number[]): ChartOption {
  return {
    title: { text: title, textStyle: { color: "#f3ede3", fontSize: 14, fontWeight: 600 } },
    color: chartPalette,
    tooltip: { trigger: "item" },
    legend: {
      bottom: 0,
      icon: "circle",
      textStyle: { color: "rgba(243, 237, 227, 0.68)" },
    },
    series: [
      {
        type: "pie",
        radius: ["52%", "74%"],
        center: ["50%", "42%"],
        label: { color: "rgba(243, 237, 227, 0.78)" },
        labelLine: { lineStyle: { color: "rgba(243, 237, 227, 0.18)" } },
        data: labels.map((label, index) => ({ name: label, value: values[index] })),
      },
    ],
  };
}

function hasValues(values: number[]) {
  return values.some((value) => value > 0);
}

function AnalyticsChart({
  title,
  description,
  option,
}: {
  title: string;
  description: string;
  option: ChartOption;
}) {
  return (
    <div className="analytics-chart-card">
      <div className="analytics-chart-card__header">
        <Typography.Title level={5}>{title}</Typography.Title>
        <Typography.Paragraph>{description}</Typography.Paragraph>
      </div>
      <ReactEChartsCore className="analytics-chart" echarts={echarts} option={option} />
    </div>
  );
}

export function DashboardAnalyticsPanel({
  dashboard,
  onSelectWorkspace,
}: DashboardAnalyticsPanelProps) {
  const visitTrend = createVisitTrendChart(dashboard);
  const topPages = createTopPagesChart(dashboard);
  const devices = createDeviceChart(dashboard);
  const leadStatus = createLeadStatusChart(dashboard);
  const articleStatus = createArticleStatusChart(dashboard);
  const mediaType = createMediaTypeChart(dashboard);

  const totalRecentVisits = visitTrend.visits.reduce((sum, value) => sum + value, 0);
  const topDevice = dashboard.visitAnalytics.devices[0];
  const topPage = dashboard.visitOverview.top_pages[0];

  return (
    <Card
      className="overview-card analytics-command-card"
      title="数据分析区"
      extra={
        <Space wrap>
          <Tag>访问</Tag>
          <Tag>线索</Tag>
          <Tag>文章</Tag>
          <Tag>素材</Tag>
        </Space>
      }
    >
      <div className="analytics-command-intro">
        <div>
          <Typography.Title level={4}>把运营节奏和内容状态放到一张图里看</Typography.Title>
          <Typography.Paragraph>
            这里聚合了最近 30 天访问、当前线索状态、文章与素材结构，适合先做判断，再进入具体工作区执行。
          </Typography.Paragraph>
        </div>
        <div className="analytics-insight-strip">
          <div className="analytics-insight-pill">
            <span>近 30 天访问</span>
            <strong>{totalRecentVisits}</strong>
          </div>
          <div className="analytics-insight-pill">
            <span>最高频设备</span>
            <strong>{topDevice ? `${topDevice.label} · ${topDevice.value}` : "数据累积中"}</strong>
          </div>
          <div className="analytics-insight-pill">
            <span>当前 Top 页面</span>
            <strong>{topPage ? `${topPage.page_path} · ${topPage.visits}` : "暂无"}</strong>
          </div>
        </div>
      </div>

      <div className="analytics-action-row">
        <Button onClick={() => onSelectWorkspace("leads")}>查看线索列表</Button>
        <Button onClick={() => onSelectWorkspace("articles")}>打开文章管理</Button>
        <Button onClick={() => onSelectWorkspace("assets:images")}>前往素材中心</Button>
        <Button onClick={() => onSelectWorkspace("analytics")}>查看运营明细</Button>
      </div>

      <div className="analytics-chart-grid">
        <AnalyticsChart
          title="近 30 天访问趋势"
          description="同时观察访问量与去重会话，快速判断波峰是否来自真实活跃。"
          option={createLineOption("近 30 天访问趋势", visitTrend.labels, [
            { name: "访问量", data: visitTrend.visits, color: chartPalette[0] },
            { name: "会话数", data: visitTrend.sessions, color: chartPalette[2] },
          ])}
        />

        <AnalyticsChart
          title="高频页面分布"
          description="判断哪些页面更容易被访问，为首页和导航调整提供依据。"
          option={createBarOption(
            "高频页面分布",
            topPages.labels,
            topPages.values,
            chartPalette[1],
          )}
        />

        <AnalyticsChart
          title="访问设备结构"
          description="用来确认目前流量更偏桌面还是移动端，便于决定优先优化方向。"
          option={createDonutOption("访问设备结构", devices.labels, devices.values)}
        />

        <AnalyticsChart
          title="线索状态分布"
          description="直观看出待处理与跟进中的占比，帮助你判断当天先盯哪一类。"
          option={createBarOption(
            "线索状态分布",
            leadStatus.labels,
            leadStatus.values,
            chartPalette[3],
          )}
        />

        <AnalyticsChart
          title="文章状态分布"
          description="判断草稿和已发布内容的结构，避免内容堆在待发布阶段。"
          option={createDonutOption("文章状态分布", articleStatus.labels, articleStatus.values)}
        />

        <AnalyticsChart
          title="素材类型分布"
          description="帮助确认素材库当前的结构是否均衡，是否需要补视频或文件类素材。"
          option={createDonutOption("素材类型分布", mediaType.labels, mediaType.values)}
        />
      </div>

      {!hasValues(visitTrend.visits) && !hasValues(leadStatus.values) ? (
        <div className="analytics-empty-state">
          <Typography.Text type="secondary">
            当前分析区数据还不够完整，继续积累访问和内容记录后会更有参考价值。
          </Typography.Text>
        </div>
      ) : null}
    </Card>
  );
}

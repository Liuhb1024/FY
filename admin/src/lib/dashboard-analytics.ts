import {
  articleStatusOptions,
  leadStatusOptions,
  mediaStatusOptions,
  mediaTypeOptions,
} from "./constants";
import type { DashboardState } from "./types";

type SimpleChart = {
  labels: string[];
  values: number[];
};

type TrendChart = {
  labels: string[];
  values: number[];
};

type VisitTrendChart = {
  labels: string[];
  visits: number[];
  sessions: number[];
};

function formatShortDate(value: string) {
  const date = new Date(value);
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${month}-${day}`;
}

function createCountChart(values: string[]): SimpleChart {
  const counts = new Map<string, number>();

  values.forEach((value) => {
    counts.set(value, (counts.get(value) ?? 0) + 1);
  });

  return {
    labels: [...counts.keys()],
    values: [...counts.values()],
  };
}

function createOptionCountChart(
  values: string[],
  options: Array<{ label: string; value: string }>,
): SimpleChart {
  return {
    labels: options.map((item) => item.label),
    values: options.map((item) => values.filter((value) => value === item.value).length),
  };
}

export function createLeadStatusChart(dashboard: DashboardState): SimpleChart {
  return {
    labels: leadStatusOptions.map((item) => item.label),
    values: leadStatusOptions.map(
      (item) => dashboard.leads.filter((lead) => lead.status === item.value).length,
    ),
  };
}

export function createLeadDailyTrendChart(dashboard: DashboardState): TrendChart {
  const counts = new Map<string, number>();

  dashboard.leads.forEach((lead) => {
    const key = lead.created_at.slice(0, 10);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  });

  const entries = [...counts.entries()].sort(([left], [right]) => left.localeCompare(right));

  return {
    labels: entries.map(([date]) => formatShortDate(date)),
    values: entries.map(([, value]) => value),
  };
}

export function createArticleStatusChart(dashboard: DashboardState): SimpleChart {
  return createOptionCountChart(
    dashboard.articles.map((item) => item.status),
    articleStatusOptions,
  );
}

export function createArticleCategoryChart(dashboard: DashboardState): SimpleChart {
  return createCountChart(dashboard.articles.map((item) => item.category?.name ?? "未分类"));
}

export function createMediaTypeChart(dashboard: DashboardState): SimpleChart {
  return createOptionCountChart(
    dashboard.media.map((item) => item.media_type),
    mediaTypeOptions,
  );
}

export function createMediaStatusChart(dashboard: DashboardState): SimpleChart {
  return createOptionCountChart(
    dashboard.media.map((item) => item.status),
    mediaStatusOptions,
  );
}

export function createVisitTrendChart(dashboard: DashboardState): VisitTrendChart {
  return {
    labels: dashboard.visitAnalytics.daily.map((item) => formatShortDate(item.date)),
    visits: dashboard.visitAnalytics.daily.map((item) => item.visits),
    sessions: dashboard.visitAnalytics.daily.map((item) => item.unique_sessions),
  };
}

export function createTopPagesChart(dashboard: DashboardState): SimpleChart {
  return {
    labels: dashboard.visitOverview.top_pages.map((item) => item.page_path),
    values: dashboard.visitOverview.top_pages.map((item) => item.visits),
  };
}

export function createDeviceChart(dashboard: DashboardState): SimpleChart {
  return {
    labels: dashboard.visitAnalytics.devices.map((item) => item.label),
    values: dashboard.visitAnalytics.devices.map((item) => item.value),
  };
}

import { fireEvent, render, screen } from "@testing-library/react";

import { DashboardHeader } from "./DashboardHeader";

describe("DashboardHeader", () => {
  test("renders compact command-center copy and last sync hint", () => {
    render(
      <DashboardHeader
        currentUserName="超级管理员"
        lastSyncLabel="刚刚同步"
        onLogout={() => {}}
        onRefresh={() => {}}
      />,
    );

    expect(screen.getByText("后台指挥台")).toBeInTheDocument();
    expect(screen.getByText("刚刚同步")).toBeInTheDocument();
    expect(screen.queryByText("页面数量")).not.toBeInTheDocument();
  });

  test("exposes refresh and logout actions", () => {
    const onRefresh = vi.fn();
    const onLogout = vi.fn();

    render(
      <DashboardHeader
        currentUserName="超级管理员"
        onLogout={onLogout}
        onRefresh={onRefresh}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /刷新数据/i }));
    fireEvent.click(screen.getByRole("button", { name: /退出登录/i }));

    expect(onRefresh).toHaveBeenCalledTimes(1);
    expect(onLogout).toHaveBeenCalledTimes(1);
  });
});

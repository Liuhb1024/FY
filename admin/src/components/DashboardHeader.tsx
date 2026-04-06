import { LogoutOutlined, SyncOutlined } from "@ant-design/icons";
import { Button, Tag, Typography } from "antd";

type DashboardHeaderProps = {
  currentUserName: string;
  lastSyncLabel?: string;
  onRefresh: () => void;
  onLogout: () => void;
};

export function DashboardHeader({
  currentUserName,
  lastSyncLabel,
  onRefresh,
  onLogout,
}: DashboardHeaderProps) {
  return (
    <div className="dashboard-hero dashboard-hero--compact">
      <div className="dashboard-hero__copy">
        <Typography.Text className="tag">FENGYUN ADMIN</Typography.Text>
        <Typography.Title level={1}>后台指挥台</Typography.Title>
        <Typography.Paragraph>
          先看待处理事项、内容健康度和访问转化，再一键进入最合适的工作区继续处理。
        </Typography.Paragraph>
      </div>
      <div className="dashboard-toolbar">
        <div className="dashboard-toolbar__meta">
          <div>
            <Typography.Text className="dashboard-toolbar__eyebrow">当前操作人</Typography.Text>
            <Typography.Text className="dashboard-toolbar__hint">
              {lastSyncLabel ? (
                <>
                  数据状态：
                  <span className="dashboard-toolbar__status">{lastSyncLabel}</span>
                </>
              ) : (
                "高频操作已经集中到指挥台。"
              )}
            </Typography.Text>
          </div>
          <Tag className="dashboard-user-tag">{currentUserName}</Tag>
        </div>
        <div className="dashboard-toolbar__actions">
          <Button className="dashboard-toolbar__button" icon={<SyncOutlined />} onClick={onRefresh}>
            刷新数据
          </Button>
          <Button
            className="dashboard-toolbar__button dashboard-toolbar__button--ghost"
            icon={<LogoutOutlined />}
            onClick={onLogout}
          >
            退出登录
          </Button>
        </div>
      </div>
    </div>
  );
}

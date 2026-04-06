import { Button, Card, Input, List, Select, Space, Tag, Typography } from "antd";

import { navigationTypeOptions } from "../lib/constants";
import { createNavigationDraft } from "../lib/helpers";
import type { NavigationDraft, NavigationItem } from "../lib/types";

type NavigationTabProps = {
  navigationItems: NavigationItem[];
  navigationDrafts: Record<number, NavigationDraft>;
  openWorkspace?: (workspaceKey: string) => void;
  savingNavigationId: number | null;
  updateNavigationDraft: (itemId: number, patch: Partial<NavigationDraft>) => void;
  saveNavigationItem: (itemId: number) => void | Promise<void>;
};

export function NavigationTab({
  navigationItems,
  navigationDrafts,
  openWorkspace,
  savingNavigationId,
  updateNavigationDraft,
  saveNavigationItem,
}: NavigationTabProps) {
  const primaryItems = navigationItems
    .filter((item) => item.parent_id === null)
    .sort((left, right) => left.sort_order - right.sort_order);
  const supportItems = navigationItems
    .filter((item) => item.parent_id !== null)
    .sort((left, right) => left.sort_order - right.sort_order);
  const hiddenCount = navigationItems.filter((item) => !item.is_visible).length;
  const newTabCount = navigationItems.filter((item) => item.open_in_new_tab).length;

  function getNavigationPlacement(item: NavigationItem) {
    if (item.parent_id) {
      return "辅助入口";
    }
    return "主导航";
  }

  function getNavigationTarget(item: NavigationItem, draft: NavigationDraft) {
    if (draft.nav_type === "page") {
      return draft.path || "未设置页面路径";
    }
    if (draft.nav_type === "external") {
      return draft.external_url || "未设置外链";
    }
    return draft.anchor_target || "未设置锚点";
  }

  function renderNavigationList(title: string, description: string, items: NavigationItem[]) {
    return (
      <Card className="workspace-panel-card" title={title}>
        <Typography.Paragraph type="secondary">{description}</Typography.Paragraph>
        <List
          dataSource={items}
          locale={{ emptyText: "当前这一组还没有导航配置" }}
          renderItem={(item) => {
            const draft = navigationDrafts[item.id] ?? createNavigationDraft(item);
            const placement = getNavigationPlacement(item);
            const target = getNavigationTarget(item, draft);

            return (
              <List.Item>
                <div className="nav-editor-item">
                  <div className="nav-editor-header">
                    <div>
                      <Typography.Title level={5}>{draft.title || item.title || "未命名导航"}</Typography.Title>
                      <Typography.Text type="secondary">
                        会影响：{placement === "主导航" ? "站点顶部导航与主要浏览路径" : "页脚或二级辅助入口"}
                      </Typography.Text>
                    </div>
                    <Space wrap>
                      <Tag color="gold">{placement}</Tag>
                      <Tag>{draft.nav_type === "page" ? "页面跳转" : draft.nav_type === "external" ? "外链跳转" : "锚点跳转"}</Tag>
                      <Tag color={draft.is_visible ? "green" : "default"}>{draft.is_visible ? "显示中" : "已隐藏"}</Tag>
                    </Space>
                  </div>
                  <div className="nav-editor-preview">
                    <div className="nav-editor-preview__item">
                      <span>当前目标</span>
                      <strong>{target}</strong>
                    </div>
                    <div className="nav-editor-preview__item">
                      <span>排序位置</span>
                      <strong>{draft.sort_order}</strong>
                    </div>
                    <div className="nav-editor-preview__item">
                      <span>打开方式</span>
                      <strong>{draft.open_in_new_tab ? "新窗口" : "当前窗口"}</strong>
                    </div>
                  </div>
                  <div className="nav-editor-grid">
                    <label className="editor-field editor-field--localized editor-field--full">
                      <span>导航标题</span>
                      <div className="editor-field__localized-grid">
                        <div className="editor-field__localized-item">
                          <strong>默认 / 中文</strong>
                          <Input
                            onChange={(event) =>
                              updateNavigationDraft(item.id, { title: event.target.value })
                            }
                            value={draft.title}
                          />
                        </div>
                        <div className="editor-field__localized-item">
                          <strong>English</strong>
                          <Input
                            onChange={(event) =>
                              updateNavigationDraft(item.id, { title_en: event.target.value })
                            }
                            value={draft.title_en}
                          />
                        </div>
                      </div>
                    </label>
                    <label className="editor-field">
                      <span>导航类型</span>
                      <Select
                        onChange={(value) =>
                          updateNavigationDraft(item.id, { nav_type: value })
                        }
                        options={navigationTypeOptions}
                        value={draft.nav_type}
                      />
                    </label>
                    <label className="editor-field">
                      <span>排序</span>
                      <Input
                        onChange={(event) =>
                          updateNavigationDraft(item.id, {
                            sort_order: Number(event.target.value) || 0,
                          })
                        }
                        type="number"
                        value={draft.sort_order}
                      />
                    </label>
                    <label className="editor-field">
                      <span>页面路径</span>
                      <Input
                        onChange={(event) =>
                          updateNavigationDraft(item.id, { path: event.target.value })
                        }
                        value={draft.path}
                      />
                    </label>
                    <label className="editor-field">
                      <span>外链地址</span>
                      <Input
                        onChange={(event) =>
                          updateNavigationDraft(item.id, {
                            external_url: event.target.value,
                          })
                        }
                        value={draft.external_url}
                      />
                    </label>
                    <label className="editor-field">
                      <span>锚点目标</span>
                      <Input
                        onChange={(event) =>
                          updateNavigationDraft(item.id, {
                            anchor_target: event.target.value,
                          })
                        }
                        value={draft.anchor_target}
                      />
                    </label>
                    <label className="editor-field">
                      <span>图标名</span>
                      <Input
                        onChange={(event) =>
                          updateNavigationDraft(item.id, { icon_name: event.target.value })
                        }
                        value={draft.icon_name}
                      />
                    </label>
                    <label className="editor-field">
                      <span>显示状态</span>
                      <Select
                        onChange={(value) =>
                          updateNavigationDraft(item.id, { is_visible: value })
                        }
                        options={[
                          { label: "显示", value: true },
                          { label: "隐藏", value: false },
                        ]}
                        value={draft.is_visible}
                      />
                    </label>
                    <label className="editor-field">
                      <span>打开方式</span>
                      <Select
                        onChange={(value) =>
                          updateNavigationDraft(item.id, { open_in_new_tab: value })
                        }
                        options={[
                          { label: "当前窗口", value: false },
                          { label: "新窗口", value: true },
                        ]}
                        value={draft.open_in_new_tab}
                      />
                    </label>
                  </div>
                  <div className="nav-editor-footer">
                    <Space wrap>
                      {item.page_id ? <Tag color="blue">page:{item.page_id}</Tag> : null}
                      {item.parent_id ? <Tag>parent:{item.parent_id}</Tag> : <Tag>top-level</Tag>}
                    </Space>
                    <Button
                      loading={savingNavigationId === item.id}
                      onClick={() => void saveNavigationItem(item.id)}
                      type="primary"
                    >
                      保存导航
                    </Button>
                  </div>
                </div>
              </List.Item>
            );
          }}
        />
      </Card>
    );
  }

  return (
    <Space className="stack-panel" direction="vertical" size={16}>
      <Card className="workspace-panel-card" title="导航与页脚工作区">
        <div className="workspace-summary-grid">
          <div className="workspace-summary-item">
            <span>主导航入口</span>
            <strong>{primaryItems.length}</strong>
            <Typography.Text type="secondary">会出现在站点顶部，影响用户主浏览路径。</Typography.Text>
          </div>
          <div className="workspace-summary-item">
            <span>辅助入口</span>
            <strong>{supportItems.length}</strong>
            <Typography.Text type="secondary">适合页脚、子入口或不需要高频曝光的链接。</Typography.Text>
          </div>
          <div className="workspace-summary-item">
            <span>隐藏项 / 新窗口</span>
            <strong>
              {hiddenCount} / {newTabCount}
            </strong>
            <Typography.Text type="secondary">这里能快速检查当前哪些入口未公开、哪些会跳新窗口。</Typography.Text>
          </div>
        </div>
      </Card>

      <Card className="workspace-panel-card" title="保存导航后建议回这些地方确认">
        <div className="overview-action-grid overview-action-grid--stacked">
          <div className="overview-action">
            <Typography.Title level={4}>首页与全站头部</Typography.Title>
            <Typography.Paragraph>
              主导航会直接影响首页和所有门户页的顶部浏览路径。改完顺序或标题后，先去首页确认一眼最直观。
            </Typography.Paragraph>
            <Button onClick={() => openWorkspace?.("portal:home")}>去看首页编辑</Button>
          </div>
          <div className="overview-action">
            <Typography.Title level={4}>联系合作与页脚入口</Typography.Title>
            <Typography.Paragraph>
              辅助导航、页脚入口和特殊跳转通常会在联系合作页和页脚更容易暴露出来，建议一起检查。
            </Typography.Paragraph>
            <Space wrap>
              <Button onClick={() => openWorkspace?.("portal:contact")}>联系合作页</Button>
              <Button onClick={() => openWorkspace?.("settings")}>联系与社媒</Button>
            </Space>
          </div>
          <div className="overview-action">
            <Typography.Title level={4}>内容入口是否顺</Typography.Title>
            <Typography.Paragraph>
              动态中心和风采展示通常是最容易被点击的内容入口。导航调整后，建议确认它们的命名和顺序是否仍然清楚。
            </Typography.Paragraph>
            <Space wrap>
              <Button onClick={() => openWorkspace?.("portal:news")}>动态中心</Button>
              <Button onClick={() => openWorkspace?.("portal:gallery")}>风采展示</Button>
            </Space>
          </div>
        </div>
      </Card>

      {renderNavigationList(
        "主导航入口",
        "这一组会直接出现在门户顶部导航。建议只保留最重要的一级页面，避免把顶部做得太满。",
        primaryItems,
      )}
      {renderNavigationList(
        "辅助入口与特殊跳转",
        "这一组更适合做页脚补充入口、子入口或特殊跳转，不建议和主导航混在一起。",
        supportItems,
      )}
    </Space>
  );
}

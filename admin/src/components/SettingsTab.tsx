import { Button, Card, Col, Input, Row, Space, Typography } from "antd";

import { contactSettingLabels, socialSettingLabels } from "../lib/constants";
import { createSettingDraft } from "../lib/helpers";
import type { SiteSettingDraft, SiteSettingItem } from "../lib/types";

type QrCodeEntry = {
  platform: string;
  label: string;
  imageUrl: string;
  note: string;
};

const socialLinkOrder = ["wechat_channel_url", "douyin_url", "xiaohongshu_url"];

function parseQrCodeMatrix(rawValue: string): QrCodeEntry[] {
  if (!rawValue.trim()) {
    return [];
  }

  try {
    const parsed = JSON.parse(rawValue) as unknown;
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed
      .map((item) => {
        if (!item || typeof item !== "object") {
          return null;
        }
        const platform = "platform" in item && typeof item.platform === "string" ? item.platform : "";
        const label = "label" in item && typeof item.label === "string" ? item.label : "";
        const imageUrl = "imageUrl" in item && typeof item.imageUrl === "string" ? item.imageUrl : "";
        const note = "note" in item && typeof item.note === "string" ? item.note : "";
        return { platform, label, imageUrl, note };
      })
      .filter((item): item is QrCodeEntry => Boolean(item));
  } catch {
    return [];
  }
}

function stringifyQrCodeMatrix(items: QrCodeEntry[]) {
  return JSON.stringify(items, null, 2);
}

type SettingsTabProps = {
  contactSettings: SiteSettingItem[];
  socialSettings: SiteSettingItem[];
  openWorkspace?: (workspaceKey: string) => void;
  settingsDrafts: Record<string, Record<string, SiteSettingDraft>>;
  savingSettingsGroup: string | null;
  updateSettingDraft: (
    settingGroup: "contact" | "social",
    settingKey: string,
    patch: Partial<SiteSettingDraft>,
  ) => void;
  saveSettingsGroup: (settingGroup: "contact" | "social") => void | Promise<void>;
};

export function SettingsTab({
  contactSettings,
  openWorkspace,
  socialSettings,
  settingsDrafts,
  savingSettingsGroup,
  updateSettingDraft,
  saveSettingsGroup,
}: SettingsTabProps) {
  const qrMatrixSetting = socialSettings.find((item) => item.setting_key === "qr_code_matrix");
  const qrMatrixDraft =
    settingsDrafts.social?.qr_code_matrix ??
    (qrMatrixSetting
      ? createSettingDraft(qrMatrixSetting)
      : {
          value_json: "[]",
          description: "用于联系合作页和页脚的二维码矩阵。",
        });
  const qrCodeEntries = parseQrCodeMatrix(qrMatrixDraft.value_json);
  const socialLinkItems = socialSettings.filter((item) => socialLinkOrder.includes(item.setting_key));

  function updateQrCodeEntries(nextEntries: QrCodeEntry[]) {
    updateSettingDraft("social", "qr_code_matrix", {
      value_json: stringifyQrCodeMatrix(nextEntries),
      description: qrMatrixDraft.description || "用于联系合作页和页脚的二维码矩阵。",
    });
  }

  return (
    <Space className="stack-panel" direction="vertical" size={16}>
      <Card className="workspace-panel-card" title="联系与社媒工作区">
        <div className="workspace-summary-grid workspace-summary-grid--three">
          <div className="workspace-summary-item">
            <span>联系方式</span>
            <strong>{contactSettings.length}</strong>
            <Typography.Text type="secondary">会影响联系合作页、页脚公共信息和全站联系入口。</Typography.Text>
          </div>
          <div className="workspace-summary-item">
            <span>社媒链接</span>
            <strong>{socialLinkItems.length}</strong>
            <Typography.Text type="secondary">用于对外跳转视频号、抖音、小红书等平台主页。</Typography.Text>
          </div>
          <div className="workspace-summary-item">
            <span>二维码矩阵</span>
            <strong>{qrCodeEntries.length}</strong>
            <Typography.Text type="secondary">支持多张二维码并排展示，方便联系页和后续页脚扩展。</Typography.Text>
          </div>
        </div>
      </Card>

      <Card className="workspace-panel-card" title="这些设置会显示在哪里">
        <div className="overview-action-grid overview-action-grid--stacked">
          <div className="overview-action">
            <Typography.Title level={4}>联系合作页</Typography.Title>
            <Typography.Paragraph>
              电话、邮箱、微信、社媒链接和二维码矩阵都会直接出现在联系合作页，是最先需要检查的地方。
            </Typography.Paragraph>
            <Button onClick={() => openWorkspace?.("portal:contact")}>去看联系合作页</Button>
          </div>
          <div className="overview-action">
            <Typography.Title level={4}>首页联系转化区</Typography.Title>
            <Typography.Paragraph>
              首页的联系转化模块通常会引用这组公共联系信息，所以修改后也建议回首页看一眼整体语气和按钮引导。
            </Typography.Paragraph>
            <Button onClick={() => openWorkspace?.("portal:home")}>去看首页编辑</Button>
          </div>
          <div className="overview-action">
            <Typography.Title level={4}>页脚公共信息</Typography.Title>
            <Typography.Paragraph>
              页脚是全站每一页都会出现的公共区域。这里的联系方式、社媒入口和二维码策略，都会影响整体品牌一致性。
            </Typography.Paragraph>
            <Button onClick={() => openWorkspace?.("navigation")}>去看导航与页脚</Button>
          </div>
        </div>
      </Card>

      <Row gutter={[16, 16]}>
      <Col xs={24} xl={12}>
        <Card className="workspace-panel-card" title="联系方式">
          <Typography.Paragraph type="secondary">
            这组信息会同步给联系合作页和页脚。建议这里只放真正稳定、对外公开的联系方式。
          </Typography.Paragraph>
          <div className="settings-grid">
            {contactSettings.map((item) => {
              const draft = settingsDrafts.contact?.[item.setting_key] ?? createSettingDraft(item);

              return (
                <div className="setting-item" key={item.id}>
                  <label className="editor-field">
                    <span>{contactSettingLabels[item.setting_key] ?? item.setting_key}</span>
                    <Input
                      onChange={(event) =>
                        updateSettingDraft("contact", item.setting_key, {
                          value_json: event.target.value,
                        })
                      }
                      value={draft.value_json}
                    />
                  </label>
                  <label className="editor-field">
                    <span>说明</span>
                    <Input
                      onChange={(event) =>
                        updateSettingDraft("contact", item.setting_key, {
                          description: event.target.value,
                        })
                      }
                      value={draft.description}
                    />
                  </label>
                </div>
              );
            })}
          </div>
          <div className="card-footer">
            <Typography.Text type="secondary">用于官网 footer 和联系合作页展示</Typography.Text>
            <Button
              loading={savingSettingsGroup === "contact"}
              onClick={() => void saveSettingsGroup("contact")}
              type="primary"
            >
              保存联系设置
            </Button>
          </div>
        </Card>
      </Col>

      <Col xs={24} xl={12}>
        <Space className="stack-panel" direction="vertical" size={16}>
        <Card className="workspace-panel-card" title="社媒入口">
          <Typography.Paragraph type="secondary">
            这里维护对外社媒主页链接。适合放平台主页，不适合放单篇文章或一次性活动链接。
          </Typography.Paragraph>
          <div className="settings-grid">
            {socialLinkItems.map((item) => {
              const draft = settingsDrafts.social?.[item.setting_key] ?? createSettingDraft(item);

              return (
                <div className="setting-item" key={item.id}>
                  <label className="editor-field">
                    <span>{socialSettingLabels[item.setting_key] ?? item.setting_key}</span>
                    <Input
                      onChange={(event) =>
                        updateSettingDraft("social", item.setting_key, {
                          value_json: event.target.value,
                        })
                      }
                      value={draft.value_json}
                    />
                  </label>
                  <label className="editor-field">
                    <span>说明</span>
                    <Input
                      onChange={(event) =>
                        updateSettingDraft("social", item.setting_key, {
                          description: event.target.value,
                        })
                      }
                      value={draft.description}
                    />
                  </label>
                </div>
              );
            })}
          </div>
          <div className="card-footer">
            <Typography.Text type="secondary">用于官网页脚和联系合作页的社媒链接展示</Typography.Text>
            <Button
              loading={savingSettingsGroup === "social"}
              onClick={() => void saveSettingsGroup("social")}
              type="primary"
            >
              保存社媒设置
            </Button>
          </div>
        </Card>

        <Card className="workspace-panel-card" title="二维码矩阵">
          <Typography.Paragraph type="secondary">
            这里维护联系合作页要展示的多平台二维码。可以同时放公众号、视频号、抖音、小红书等，不限制只有一张。
          </Typography.Paragraph>
          <div className="structured-list">
            {qrCodeEntries.map((item, index) => (
              <div className="structured-card structured-card--compact" key={`${item.platform}-${index}`}>
                {item.imageUrl ? (
                  <div className="qr-preview-card">
                    <img alt={item.label || item.platform || "二维码预览"} src={item.imageUrl} />
                    <div>
                      <Typography.Text strong>{item.label || "未命名二维码"}</Typography.Text>
                      <Typography.Text type="secondary">
                        前台会以矩阵形式展示，可继续扩展到页脚或社媒弹层。
                      </Typography.Text>
                    </div>
                  </div>
                ) : null}
                <label className="editor-field">
                  <span>平台类型</span>
                  <Input
                    onChange={(event) => {
                      const nextEntries = [...qrCodeEntries];
                      nextEntries[index] = { ...item, platform: event.target.value };
                      updateQrCodeEntries(nextEntries);
                    }}
                    placeholder="wechat_official / xiaohongshu / douyin"
                    value={item.platform}
                  />
                </label>
                <label className="editor-field">
                  <span>展示名称</span>
                  <Input
                    onChange={(event) => {
                      const nextEntries = [...qrCodeEntries];
                      nextEntries[index] = { ...item, label: event.target.value };
                      updateQrCodeEntries(nextEntries);
                    }}
                    placeholder="微信公众号"
                    value={item.label}
                  />
                </label>
                <label className="editor-field editor-field--full">
                  <span>二维码图片地址</span>
                  <Input
                    onChange={(event) => {
                      const nextEntries = [...qrCodeEntries];
                      nextEntries[index] = { ...item, imageUrl: event.target.value };
                      updateQrCodeEntries(nextEntries);
                    }}
                    placeholder="https://..."
                    value={item.imageUrl}
                  />
                </label>
                <label className="editor-field editor-field--full">
                  <span>补充说明</span>
                  <Input.TextArea
                    onChange={(event) => {
                      const nextEntries = [...qrCodeEntries];
                      nextEntries[index] = { ...item, note: event.target.value };
                      updateQrCodeEntries(nextEntries);
                    }}
                    rows={2}
                    value={item.note}
                  />
                </label>
                <div className="structured-card__footer">
                  <Button
                    danger
                    onClick={() => {
                      const nextEntries = qrCodeEntries.filter((_, entryIndex) => entryIndex !== index);
                      updateQrCodeEntries(nextEntries);
                    }}
                  >
                    删除二维码
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <div className="card-footer">
            <Typography.Text type="secondary">
              这些二维码会优先展示在联系合作页，后续也可以复用到页脚或社媒弹层。
            </Typography.Text>
            <Space wrap>
              <Button
                onClick={() =>
                  updateQrCodeEntries([
                    ...qrCodeEntries,
                    { platform: "", label: "", imageUrl: "", note: "" },
                  ])
                }
              >
                新增二维码
              </Button>
              <Button
                loading={savingSettingsGroup === "social"}
                onClick={() => void saveSettingsGroup("social")}
                type="primary"
              >
                保存二维码矩阵
              </Button>
            </Space>
          </div>
        </Card>
        </Space>
      </Col>
      </Row>
    </Space>
  );
}

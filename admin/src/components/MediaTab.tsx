import { useState } from "react";
import { Alert, Button, Card, Form, Input, List, Select, Space, Tag, Typography } from "antd";
import type { FormInstance } from "antd";

import { mediaStatusOptions, mediaTypeOptions, storageProviderOptions } from "../lib/constants";
import { formatDate } from "../lib/helpers";
import type { MediaFileUploadResult, MediaItem, MediaUploadPlan } from "../lib/types";

type MediaFormValues = {
  media_type: string;
  storage_provider: string;
  original_name: string;
  storage_key: string;
  public_url?: string;
  mime_type: string;
  ext?: string;
  size_bytes?: number;
  status: string;
};

type MediaTabProps = {
  hideTypeFilter?: boolean;
  listTitle?: string;
  creatingMedia: boolean;
  creatingUploadPlan: false | "create" | "edit";
  deletingMediaId: number | null;
  filteredMedia: MediaItem[];
  lastUploadResult: MediaFileUploadResult | null;
  mediaEditForm: FormInstance<MediaFormValues>;
  mediaForm: FormInstance<MediaFormValues>;
  mediaSearch: string;
  mediaTypeFilter: string;
  mediaUploadPlan: MediaUploadPlan | null;
  openWorkspace?: (workspace: string) => void;
  selectedMedia: MediaItem | null;
  updatingMediaId: number | null;
  uploadingAndCreatingMedia: boolean;
  uploadingMediaFile: boolean;
  createMedia: (values: MediaFormValues) => void | Promise<void>;
  updateMedia: (values: MediaFormValues) => void | Promise<void>;
  openMediaEditor: (item: MediaItem) => void;
  closeMediaEditor: () => void;
  deleteMedia: (item: MediaItem) => void | Promise<void>;
  handleLocalFileChange: (file: File | null) => void;
  generateMediaUploadPlan: (mode: "create" | "edit") => void | Promise<void>;
  uploadMediaFileToCos: () => void | Promise<void>;
  uploadAndCreateMedia: () => void | Promise<void>;
  setMediaSearch: (value: string) => void;
  setMediaTypeFilter: (value: string) => void;
};

export function MediaTab({
  hideTypeFilter = false,
  listTitle = "媒体资源总表",
  creatingMedia,
  creatingUploadPlan,
  deletingMediaId,
  filteredMedia,
  lastUploadResult,
  mediaEditForm,
  mediaForm,
  mediaSearch,
  mediaTypeFilter,
  mediaUploadPlan,
  openWorkspace,
  selectedMedia,
  updatingMediaId,
  uploadingAndCreatingMedia,
  uploadingMediaFile,
  createMedia,
  updateMedia,
  openMediaEditor,
  closeMediaEditor,
  deleteMedia,
  handleLocalFileChange,
  generateMediaUploadPlan,
  uploadMediaFileToCos,
  uploadAndCreateMedia,
  setMediaSearch,
  setMediaTypeFilter,
}: MediaTabProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const currentWorkspaceLabel = hideTypeFilter
    ? mediaTypeFilter === "image"
      ? "图片素材工作区"
      : mediaTypeFilter === "video"
        ? "视频素材工作区"
        : mediaTypeFilter === "document"
          ? "文档资料工作区"
          : "风采媒体工作台"
    : "风采媒体工作台";
  const readyMediaCount = filteredMedia.filter((item) => item.status === "ready").length;
  const cosMediaCount = filteredMedia.filter((item) => item.storage_provider === "cos").length;

  function renderMediaCard(item: MediaItem) {
    return (
      <div className="page-map-card" key={item.id}>
        {item.public_url && item.media_type === "image" ? (
          <div className="media-thumb">
            <img alt={item.original_name} src={item.public_url} />
          </div>
        ) : (
          <div className="media-thumb media-thumb--placeholder">{item.media_type.toUpperCase()}</div>
        )}
        <div className="page-map-card__meta">
          <Tag>{item.media_type}</Tag>
          <Tag color="cyan">{item.storage_provider}</Tag>
          <Tag color={item.status === "ready" ? "green" : "gold"}>{item.status}</Tag>
        </div>
        <Typography.Text strong>{item.original_name}</Typography.Text>
        <Typography.Paragraph type="secondary">{item.storage_key}</Typography.Paragraph>
        <Space wrap>
          <Button onClick={() => openMediaEditor(item)}>编辑</Button>
          {item.public_url ? (
            <Button href={item.public_url} target="_blank">
              预览
            </Button>
          ) : null}
          <Button danger loading={deletingMediaId === item.id} onClick={() => void deleteMedia(item)}>
            删除
          </Button>
        </Space>
      </div>
    );
  }

  return (
    <div className="portal-editor-shell">
      <Card title={currentWorkspaceLabel}>
        <div className="workspace-summary-grid workspace-summary-grid--three">
          <div className="workspace-summary-item">
            <span>当前列表数量</span>
            <strong>{filteredMedia.length}</strong>
            <Typography.Text>这是当前工作区能直接看到的素材数量。</Typography.Text>
          </div>
          <div className="workspace-summary-item">
            <span>可用素材</span>
            <strong>{readyMediaCount}</strong>
            <Typography.Text>状态为 ready 的素材更适合直接在门户中展示。</Typography.Text>
          </div>
          <div className="workspace-summary-item">
            <span>COS 资源</span>
            <strong>{cosMediaCount}</strong>
            <Typography.Text>这些素材已经走对象存储链路，更适合前台直接引用。</Typography.Text>
          </div>
        </div>

        <div className="newsroom-workspace-actions">
          <div className="newsroom-workspace-actions__copy">
            <Typography.Title level={4}>上传与编排</Typography.Title>
            <Typography.Paragraph>
              左边负责上传、登记和补全素材，右边负责确定哪些内容进入风采媒体页的开场拼贴和后续展示。
            </Typography.Paragraph>
          </div>
          <Space wrap>
            <Button type="primary">上传素材</Button>
            <Button onClick={() => openWorkspace?.("portal:gallery")}>前台展示编排</Button>
          </Space>
        </div>
      </Card>

      <div className="workspace-guide">
        <div className="workspace-guide__block">
          <Typography.Text className="workspace-guide__label">上传入口</Typography.Text>
          <Alert
            message="当前媒体流是“先上传到 COS，再登记资源”。你可以先生成推荐路径，后面接正式 COS 直传时会沿用这套 key 规则。"
            showIcon
            style={{ marginBottom: 16 }}
            type="info"
          />
          <Form
            form={mediaForm}
            initialValues={{
              media_type: "image",
              storage_provider: "cos",
              status: "ready",
              mime_type: "image/jpeg",
            }}
            layout="vertical"
            onFinish={(values) => void createMedia(values)}
          >
            <div className="upload-local-file">
              <span>本地文件</span>
              <input
                accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.zip"
                onChange={(event) => handleLocalFileChange(event.target.files?.[0] ?? null)}
                type="file"
              />
            </div>
            <Form.Item label="资源名称" name="original_name" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
            <Form.Item label="资源类型" name="media_type" rules={[{ required: true }]}>
              <Select options={mediaTypeOptions} />
            </Form.Item>
            <Form.Item label="存储方式" name="storage_provider" rules={[{ required: true }]}>
              <Select options={storageProviderOptions} />
            </Form.Item>
            <Form.Item label="Storage Key" name="storage_key" rules={[{ required: true }]}>
              <Input placeholder="media/hero/cover.jpg" />
            </Form.Item>
            <Form.Item label="Public URL" name="public_url">
              <Input />
            </Form.Item>
            <Form.Item label="MIME Type" name="mime_type" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
            <Form.Item label="扩展名" name="ext">
              <Input placeholder="jpg / mp4 / pdf" />
            </Form.Item>
            <Form.Item label="大小（字节）" name="size_bytes">
              <Input type="number" />
            </Form.Item>
            <Form.Item label="状态" name="status" rules={[{ required: true }]}>
              <Select options={mediaStatusOptions} />
            </Form.Item>
            <Button block loading={uploadingMediaFile} onClick={() => void uploadMediaFileToCos()} style={{ marginBottom: 12 }} type="dashed">
              上传本地文件到 COS 并回填
            </Button>
            <Button block loading={uploadingAndCreatingMedia} onClick={() => void uploadAndCreateMedia()} style={{ marginBottom: 12 }} type="primary">
              上传并直接创建媒体记录
            </Button>
            <Button block loading={creatingUploadPlan === "create"} onClick={() => void generateMediaUploadPlan("create")} style={{ marginBottom: 12 }}>
              生成 COS 推荐路径
            </Button>
            <Button block htmlType="submit" loading={creatingMedia}>
              创建媒体记录
            </Button>
          </Form>
        </div>

        <div className="workspace-guide__block">
          <Typography.Text className="workspace-guide__label">前台展示编排</Typography.Text>
          <Typography.Paragraph>
            风采媒体页会优先消化高质量图片、视频和资料下载入口。编排时建议优先确认首页拼贴、风采页主视觉和资料下载区的素材准备情况。
          </Typography.Paragraph>
          <ul className="workspace-guide__list">
            <li>开场拼贴优先使用 ready 状态的高质量图片与视频。</li>
            <li>列表区可以混排图片、视频和活动现场，但入口要尽量克制。</li>
            <li>资料文件更适合作为下载补充，不要混进主视觉区域。</li>
          </ul>
          <Space wrap style={{ marginTop: 12 }}>
            <Button onClick={() => openWorkspace?.("portal:gallery")} type="primary">
              前往风采媒体页编排
            </Button>
            <Button onClick={() => openWorkspace?.("portal:home")}>回首页检查引用</Button>
          </Space>
        </div>
      </div>

      {lastUploadResult ? (
        <Card title="最近一次上传">
          <div className="upload-plan">
            <div className="upload-plan-meta">
              <Tag color="green">上传成功</Tag>
              {lastUploadResult.bucket ? <Tag>{lastUploadResult.bucket}</Tag> : null}
              {lastUploadResult.region ? <Tag>{lastUploadResult.region}</Tag> : null}
            </div>
            <div className="meta-stack">
              <span>对象 Key：{lastUploadResult.storage_key}</span>
              <span>公开地址：{lastUploadResult.public_url ?? "当前桶不是公开可读，前台将无法直接显示"}</span>
              <span>文件大小：{lastUploadResult.size_bytes} bytes</span>
            </div>
          </div>
        </Card>
      ) : null}

      {mediaUploadPlan ? (
        <Card title="上传计划">
          <div className="upload-plan">
            <div className="upload-plan-meta">
              <Tag color={mediaUploadPlan.configured ? "green" : "gold"}>
                {mediaUploadPlan.configured ? "COS 已配置" : "COS 待配置"}
              </Tag>
              <Tag color="blue">{mediaUploadPlan.storage_provider}</Tag>
              {mediaUploadPlan.bucket ? <Tag>{mediaUploadPlan.bucket}</Tag> : null}
              {mediaUploadPlan.region ? <Tag>{mediaUploadPlan.region}</Tag> : null}
            </div>
            <div className="meta-stack">
              <span>推荐目录：{mediaUploadPlan.key_prefix}</span>
              <span>推荐 Key：{mediaUploadPlan.suggested_key}</span>
              <span>推荐 URL：{mediaUploadPlan.public_url ?? "等待 COS 域名配置"}</span>
            </div>
            <div className="upload-plan-list">
              {mediaUploadPlan.instructions.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </Card>
      ) : null}

      <Card title={listTitle}>
        <div className="list-toolbar">
          <Input
            onChange={(event) => setMediaSearch(event.target.value)}
            placeholder="搜索资源名称、Key、MIME、URL"
            value={mediaSearch}
          />
          {hideTypeFilter ? null : (
            <Select
              onChange={(value) => setMediaTypeFilter(value)}
              options={[{ label: "全部类型", value: "all" }, ...mediaTypeOptions]}
              value={mediaTypeFilter}
            />
          )}
          <Space>
            <Button onClick={() => setViewMode("grid")} type={viewMode === "grid" ? "primary" : "default"}>
              网格视图
            </Button>
            <Button onClick={() => setViewMode("list")} type={viewMode === "list" ? "primary" : "default"}>
              列表视图
            </Button>
          </Space>
        </div>

        {viewMode === "grid" ? (
          <div className="page-map-grid" style={{ marginTop: 16 }}>
            {filteredMedia.map((item) => renderMediaCard(item))}
          </div>
        ) : (
          <List
            dataSource={filteredMedia}
            locale={{ emptyText: "当前还没有媒体资源" }}
            renderItem={(item) => (
              <List.Item>
                {item.public_url && item.media_type === "image" ? (
                  <div className="media-thumb">
                    <img alt={item.original_name} src={item.public_url} />
                  </div>
                ) : (
                  <div className="media-thumb media-thumb--placeholder">{item.media_type.toUpperCase()}</div>
                )}
                <List.Item.Meta
                  title={
                    <Space wrap>
                      <span>{item.original_name}</span>
                      <Tag>{item.media_type}</Tag>
                      <Tag color="cyan">{item.storage_provider}</Tag>
                      <Tag color="green">{item.status}</Tag>
                    </Space>
                  }
                  description={
                    <div className="meta-stack">
                      <span>{item.storage_key}</span>
                      <span>{item.mime_type}</span>
                      <span>{item.public_url ?? "暂无公开地址"}</span>
                      <span>{formatDate(item.created_at)}</span>
                    </div>
                  }
                />
                <Space wrap className="list-actions">
                  <Button onClick={() => openMediaEditor(item)}>编辑</Button>
                  {item.public_url ? (
                    <Button href={item.public_url} target="_blank">
                      预览
                    </Button>
                  ) : null}
                  <Button danger loading={deletingMediaId === item.id} onClick={() => void deleteMedia(item)}>
                    删除
                  </Button>
                </Space>
              </List.Item>
            )}
          />
        )}
      </Card>

      {selectedMedia ? (
        <Card extra={<Button onClick={closeMediaEditor}>关闭编辑</Button>} title={`编辑媒体：${selectedMedia.original_name}`}>
          <Form form={mediaEditForm} layout="vertical" onFinish={(values) => void updateMedia(values)}>
            <Form.Item label="资源名称" name="original_name" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
            <Form.Item label="资源类型" name="media_type" rules={[{ required: true }]}>
              <Select options={mediaTypeOptions} />
            </Form.Item>
            <Form.Item label="存储方式" name="storage_provider" rules={[{ required: true }]}>
              <Select options={storageProviderOptions} />
            </Form.Item>
            <Form.Item label="Storage Key" name="storage_key" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
            <Form.Item label="Public URL" name="public_url">
              <Input />
            </Form.Item>
            <Form.Item label="MIME Type" name="mime_type" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
            <Form.Item label="扩展名" name="ext">
              <Input />
            </Form.Item>
            <Form.Item label="大小（字节）" name="size_bytes">
              <Input type="number" />
            </Form.Item>
            <Form.Item label="状态" name="status" rules={[{ required: true }]}>
              <Select options={mediaStatusOptions} />
            </Form.Item>
            <Button block loading={creatingUploadPlan === "edit"} onClick={() => void generateMediaUploadPlan("edit")} style={{ marginBottom: 12 }}>
              重新生成 COS 路径
            </Button>
            <Button block htmlType="submit" loading={updatingMediaId === selectedMedia.id} type="primary">
              保存媒体
            </Button>
          </Form>
        </Card>
      ) : null}
    </div>
  );
}

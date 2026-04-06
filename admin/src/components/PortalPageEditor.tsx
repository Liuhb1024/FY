import { useState } from "react";
import { Button, Card, Input, Select, Space, Tag, Typography } from "antd";

import { SITE_BASE_URL, contactSettingLabels, pageStatusOptions } from "../lib/constants";
import {
  createEmptyHeroTrustSignal,
  createEmptyHeroVisualItem,
  normalizeHeroVisualStageProps,
  serializeHeroVisualStageProps,
  type HeroTrustSignalItem,
  type HeroVisualStageItem,
} from "../lib/hero-visual-stage";
import {
  createPageDraft,
  createSectionDraft,
  createSettingDraft,
  parseJsonObject,
  stringifyJsonObject,
} from "../lib/helpers";
import type {
  ArticleItem,
  MediaFileUploadResult,
  MediaItem,
  MilestoneItem,
  PageDraft,
  PageItem,
  PageSection,
  SectionDraft,
  SiteSettingDraft,
  SiteSettingItem,
} from "../lib/types";
import type {
  PortalFieldBlueprint,
  PortalModuleBlueprint,
  PortalPageBlueprint,
} from "../lib/portal-blueprints";

type PortalPageEditorProps = {
  blueprint: PortalPageBlueprint;
  page: PageItem | null;
  pageDrafts: Record<string, PageDraft>;
  sectionDrafts: Record<number, SectionDraft>;
  savingPageKey: string | null;
  savingSectionId: number | null;
  updatePageDraft: (pageKey: string, patch: Partial<PageDraft>) => void;
  updateSectionDraft: (sectionId: number, patch: Partial<SectionDraft>) => void;
  savePage: (pageKey: string) => void | Promise<void>;
  saveSection: (pageKey: string, sectionId: number) => void | Promise<void>;
  translatePage?: (pageKey: string, mode: "generate" | "regenerate") => void | Promise<void>;
  translateSection?: (
    pageKey: string,
    sectionId: number,
    mode: "generate" | "regenerate",
  ) => void | Promise<void>;
  openWorkspace?: (workspaceKey: string) => void;
  articles?: ArticleItem[];
  mediaItems?: MediaItem[];
  milestones?: MilestoneItem[];
  contactSettings?: SiteSettingItem[];
  socialSettings?: SiteSettingItem[];
  settingsDrafts?: Record<string, Record<string, SiteSettingDraft>>;
  updateSettingDraft?: (
    settingGroup: "contact" | "social",
    settingKey: string,
    patch: Partial<SiteSettingDraft>,
  ) => void;
  saveSettingsGroup?: (settingGroup: "contact" | "social") => void | Promise<void>;
  savingSettingsGroup?: string | null;
  translatingPageKey?: string | null;
  translatingSectionId?: number | null;
  uploadHeroVisualAsset?: (file: File) => Promise<MediaFileUploadResult>;
};

type StoryBlock = {
  title: string;
  body: string;
  title_en?: string;
  body_en?: string;
};

type KeyValueBlock = {
  label: string;
  value: string;
  label_en?: string;
  value_en?: string;
};

type QrCodeEntry = {
  platform: string;
  label: string;
  imageUrl: string;
  note: string;
};

type PreviewGroup = {
  title: string;
  items: Array<{
    title: string;
    meta: string;
  }>;
};

type SuggestedAction = {
  key: string;
  label: string;
  reason: string;
};

function getSectionByKey(page: PageItem | null, sectionKey: string) {
  return page?.sections.find((section) => section.section_key === sectionKey) ?? null;
}

function getStringList(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is string => typeof item === "string");
}

function getStoryBlocks(value: unknown): StoryBlock[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.reduce<StoryBlock[]>((items, item) => {
    if (!item || typeof item !== "object") {
      return items;
    }

    const title = "title" in item && typeof item.title === "string" ? item.title : "";
    const body = "body" in item && typeof item.body === "string" ? item.body : "";
    const titleEn = "title_en" in item && typeof item.title_en === "string" ? item.title_en : "";
    const bodyEn = "body_en" in item && typeof item.body_en === "string" ? item.body_en : "";
    items.push({ title, body, title_en: titleEn, body_en: bodyEn });
    return items;
  }, []);
}

function getKeyValueBlocks(value: unknown): KeyValueBlock[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.reduce<KeyValueBlock[]>((items, item) => {
    if (!item || typeof item !== "object") {
      return items;
    }

    const label = "label" in item && typeof item.label === "string" ? item.label : "";
    const itemValue = "value" in item && typeof item.value === "string" ? item.value : "";
    const labelEn = "label_en" in item && typeof item.label_en === "string" ? item.label_en : "";
    const valueEn = "value_en" in item && typeof item.value_en === "string" ? item.value_en : "";
    items.push({ label, value: itemValue, label_en: labelEn, value_en: valueEn });
    return items;
  }, []);
}

function getSettingDraftValue(
  settingGroup: "contact" | "social",
  settingKey: string,
  items: SiteSettingItem[],
  drafts: Record<string, Record<string, SiteSettingDraft>>,
) {
  const draft = drafts[settingGroup]?.[settingKey];
  if (draft) {
    return draft.value_json;
  }
  const item = items.find((entry) => entry.setting_key === settingKey);
  return typeof item?.value_json === "string" ? item.value_json : JSON.stringify(item?.value_json ?? "");
}

function localizedFieldKey(key: string) {
  return `${key}_en`;
}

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

function fieldValue(field: PortalFieldBlueprint, props: Record<string, unknown>, section: PageSection) {
  const value = props[field.key];
  if (value === undefined) {
    if (field.kind === "number") {
      return section.sort_order;
    }
    if (field.kind === "boolean") {
      return false;
    }
    if (field.kind === "stringList") {
      return [];
    }
    if (field.kind === "storyBlocks") {
      return [];
    }
    if (field.kind === "keyValueList") {
      return [];
    }
    return "";
  }
  return value;
}

function getLocalizedStringEntries(value: unknown) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.map((item) => (typeof item === "string" ? item : ""));
}

function hasEnglishDraftValue(value: unknown): boolean {
  if (typeof value === "string") {
    return value.trim().length > 0;
  }

  if (Array.isArray(value)) {
    return value.some((item) => hasEnglishDraftValue(item));
  }

  if (!value || typeof value !== "object") {
    return false;
  }

  return Object.entries(value).some(([key, nestedValue]) => {
    if (key.endsWith("_en")) {
      return hasEnglishDraftValue(nestedValue);
    }
    return hasEnglishDraftValue(nestedValue);
  });
}

function groupModuleFields(fields: PortalFieldBlueprint[]) {
  const groups: Array<{ name: string | null; fields: PortalFieldBlueprint[] }> = [];

  fields.forEach((field) => {
    const groupName = field.group ?? null;
    const existingGroup = groups.find((item) => item.name === groupName);

    if (existingGroup) {
      existingGroup.fields.push(field);
      return;
    }

    groups.push({ name: groupName, fields: [field] });
  });

  return groups;
}

export function PortalPageEditor({
  blueprint,
  page,
  pageDrafts,
  sectionDrafts,
  savingPageKey,
  savingSectionId,
  updatePageDraft,
  updateSectionDraft,
  savePage,
  saveSection,
  translatePage,
  translateSection,
  openWorkspace,
  articles = [],
  mediaItems = [],
  milestones = [],
  contactSettings = [],
  socialSettings = [],
  settingsDrafts = {},
  updateSettingDraft,
  saveSettingsGroup,
  savingSettingsGroup,
  translatingPageKey,
  translatingSectionId,
  uploadHeroVisualAsset,
}: PortalPageEditorProps) {
  const [uploadingVisualItemId, setUploadingVisualItemId] = useState<string | null>(null);

  if (!page) {
    return (
      <Card>
        <Typography.Title level={4}>页面尚未初始化</Typography.Title>
        <Typography.Paragraph type="secondary">
          当前页面还没有从接口返回，请先刷新后台数据或检查页面配置。
        </Typography.Paragraph>
      </Card>
    );
  }

  const currentPage = page;
  const pageDraft = pageDrafts[currentPage.page_key] ?? createPageDraft(currentPage);
  const pageHasEnglishDraft = Boolean(
    currentPage.title_en ||
      currentPage.subtitle_en ||
      currentPage.summary_en ||
      currentPage.seo_title_en ||
      currentPage.seo_description_en ||
      currentPage.seo_keywords_en,
  );
  const socialLinkKeys = ["wechat_channel_url", "douyin_url", "xiaohongshu_url"];
  const pageDependencies = Array.from(
    new Set([
      ...(blueprint.commonAssets ?? []),
      ...blueprint.modules.flatMap((module) => module.dependsOn ?? []),
    ]),
  );
  const socialLinks = socialLinkKeys.map((key) => ({
    key,
    value: getSettingDraftValue("social", key, socialSettings, settingsDrafts),
  }));
  const qrMatrixValue = getSettingDraftValue("social", "qr_code_matrix", socialSettings, settingsDrafts);
  const qrMatrix = parseQrCodeMatrix(qrMatrixValue);
  const publishedArticles = articles.filter((item) => item.status === "published");
  const featuredArticles = articles.filter((item) => item.is_featured && item.status === "published");
  const readyImages = mediaItems.filter((item) => item.media_type === "image" && item.status === "ready");
  const readyVideos = mediaItems.filter((item) => item.media_type === "video" && item.status === "ready");
  const readyDocuments = mediaItems.filter((item) => item.media_type === "document" && item.status === "ready");
  const publishedMilestones = milestones.filter((item) => item.status === "published");
  const enabledModuleCount = currentPage.sections.filter((section) => section.is_enabled).length;
  const contactSettingCount = contactSettings.filter((item) => {
    const value = getSettingDraftValue("contact", item.setting_key, contactSettings, settingsDrafts);
    return value.trim().length > 0;
  }).length;
  const socialLinkCount = socialLinks.filter((item) => item.value.trim().length > 0).length;

  const contentStatusCards: Array<{ label: string; value: string; description: string }> = [
    {
      label: "页面模块",
      value: `${enabledModuleCount}/${currentPage.sections.length}`,
      description: "当前已启用模块数 / 本页总模块数。",
    },
  ];

  if (pageDependencies.includes("动态内容库")) {
    contentStatusCards.push({
      label: "已发布动态",
      value: `${publishedArticles.length}`,
      description: "这页会引用动态内容库里的已发布文章。",
    });
  }

  if (pageDependencies.includes("精选文章")) {
    contentStatusCards.push({
      label: "精选文章",
      value: `${featuredArticles.length}`,
      description: "首页和动态中心更依赖这组文章。",
    });
  }

  if (pageDependencies.includes("里程碑")) {
    contentStatusCards.push({
      label: "已发布里程碑",
      value: `${publishedMilestones.length}`,
      description: "可直接被首页和关于页引用的成长节点。",
    });
  }

  if (pageDependencies.includes("图片素材")) {
    contentStatusCards.push({
      label: "可用图片",
      value: `${readyImages.length}`,
      description: "状态为 ready 的图片素材。",
    });
  }

  if (pageDependencies.includes("视频素材")) {
    contentStatusCards.push({
      label: "可用视频",
      value: `${readyVideos.length}`,
      description: "状态为 ready 的视频素材。",
    });
  }

  if (pageDependencies.includes("文档资料")) {
    contentStatusCards.push({
      label: "可下载文档",
      value: `${readyDocuments.length}`,
      description: "状态为 ready 的资料文件。",
    });
  }

  if (pageDependencies.includes("联系方式")) {
    contentStatusCards.push({
      label: "联系方式",
      value: `${contactSettingCount}`,
      description: "当前已填写的公共联系方式数量。",
    });
  }

  if (pageDependencies.includes("社媒链接")) {
    contentStatusCards.push({
      label: "社媒链接",
      value: `${socialLinkCount}`,
      description: "当前已填写的社媒入口数量。",
    });
  }

  if (pageDependencies.includes("二维码矩阵")) {
    contentStatusCards.push({
      label: "二维码矩阵",
      value: `${qrMatrix.length}`,
      description: "联系页或页脚可直接展示的二维码数量。",
    });
  }

  const previewGroups: PreviewGroup[] = [];

  if (blueprint.pageKey === "home") {
    const highlightMilestones = publishedMilestones
      .filter((item) => item.is_highlight)
      .slice(0, 3)
      .map((item) => ({
        title: item.title,
        meta: item.event_date,
      }));

    previewGroups.push({
      title: "首页精选动态",
      items: featuredArticles.slice(0, 3).map((item) => ({
        title: item.title,
        meta: item.category?.name ?? "未分类",
      })),
    });

    previewGroups.push({
      title: "首页里程碑",
      items: highlightMilestones,
    });
  }

  if (blueprint.pageKey === "about") {
    previewGroups.push({
      title: "关于页里程碑",
      items: publishedMilestones.slice(0, 4).map((item) => ({
        title: item.title,
        meta: item.event_date,
      })),
    });
  }

  if (blueprint.pageKey === "culture") {
    const categorySlug =
      typeof getSectionByKey(currentPage, "culture-articles")?.props_json?.categorySlug === "string"
        ? getSectionByKey(currentPage, "culture-articles")?.props_json?.categorySlug
        : null;
    const cultureArticles = publishedArticles
      .filter((item) => (categorySlug ? item.category?.slug === categorySlug : true))
      .slice(0, 4);

    previewGroups.push({
      title: "文化页延伸阅读",
      items: cultureArticles.map((item) => ({
        title: item.title,
        meta: item.category?.name ?? "未分类",
      })),
    });
  }

  if (blueprint.pageKey === "news") {
    previewGroups.push({
      title: "动态中心精选",
      items: featuredArticles.slice(0, 4).map((item) => ({
        title: item.title,
        meta: item.status,
      })),
    });
  }

  if (blueprint.pageKey === "gallery") {
    previewGroups.push(
      {
        title: "图片素材预览",
        items: readyImages.slice(0, 3).map((item) => ({
          title: item.original_name,
          meta: item.mime_type,
        })),
      },
      {
        title: "视频素材预览",
        items: readyVideos.slice(0, 3).map((item) => ({
          title: item.original_name,
          meta: item.mime_type,
        })),
      },
      {
        title: "文档资料预览",
        items: readyDocuments.slice(0, 3).map((item) => ({
          title: item.original_name,
          meta: item.ext ?? item.mime_type,
        })),
      },
    );
  }

  if (blueprint.pageKey === "contact") {
    previewGroups.push({
      title: "二维码矩阵预览",
      items: qrMatrix.slice(0, 4).map((item) => ({
        title: item.label || item.platform || "未命名二维码",
        meta: item.note || "暂无说明",
      })),
    });
  }

  const suggestedActions: SuggestedAction[] = [];

  function pushSuggestedAction(action: SuggestedAction) {
    if (suggestedActions.some((item) => item.key === action.key && item.reason === action.reason)) {
      return;
    }
    suggestedActions.push(action);
  }

  if (pageDependencies.includes("动态内容库") && publishedArticles.length === 0) {
    pushSuggestedAction({
      key: "articles",
      label: "去补动态内容",
      reason: "这页会引用已发布文章，但当前还没有可直接上门户的内容。",
    });
  }

  if (pageDependencies.includes("精选文章") && featuredArticles.length === 0) {
    pushSuggestedAction({
      key: "articles",
      label: "去设精选文章",
      reason: "首页或动态中心需要精选内容做高光引用，但目前还没有精选文章。",
    });
  }

  if (pageDependencies.includes("里程碑") && publishedMilestones.length === 0) {
    pushSuggestedAction({
      key: "milestones",
      label: "去补里程碑",
      reason: "这页依赖里程碑建立可信度，但目前没有已发布节点。",
    });
  }

  if (pageDependencies.includes("图片素材") && readyImages.length === 0) {
    pushSuggestedAction({
      key: "assets:images",
      label: "去补图片素材",
      reason: "这页会用到图片作为主视觉或内容证明，但当前没有 ready 状态图片。",
    });
  }

  if (pageDependencies.includes("视频素材") && readyVideos.length === 0) {
    pushSuggestedAction({
      key: "assets:videos",
      label: "去补视频素材",
      reason: "这页适合用视频增强沉浸感，但当前没有 ready 状态视频。",
    });
  }

  if (pageDependencies.includes("文档资料") && readyDocuments.length === 0) {
    pushSuggestedAction({
      key: "assets:documents",
      label: "去补文档资料",
      reason: "这页的资料下载区需要文档支撑，但当前还没有可下载文件。",
    });
  }

  if (pageDependencies.includes("联系方式") && contactSettingCount === 0) {
    pushSuggestedAction({
      key: "settings",
      label: "去补联系方式",
      reason: "这页依赖电话、邮箱或微信等公共联系信息，但当前基本为空。",
    });
  }

  if (pageDependencies.includes("社媒链接") && socialLinkCount === 0) {
    pushSuggestedAction({
      key: "settings",
      label: "去补社媒链接",
      reason: "这页适合展示对外社媒入口，但当前还没有可展示的链接。",
    });
  }

  if (pageDependencies.includes("二维码矩阵") && qrMatrix.length === 0) {
    pushSuggestedAction({
      key: "settings",
      label: "去补二维码矩阵",
      reason: "联系合作页和公共区域都可能展示二维码矩阵，但当前还没有内容。",
    });
  }

  if (blueprint.pageKey === "culture" && previewGroups.every((group) => group.items.length === 0)) {
    pushSuggestedAction({
      key: "articles",
      label: "去补文化文章",
      reason: "文化页的延伸阅读区目前没有内容，建议先准备文化解读文章。",
    });
  }

  function renderModuleGuidance(module: PortalModuleBlueprint) {
    if (!module.affects && (!module.dependsOn || module.dependsOn.length === 0)) {
      return null;
    }

    return (
      <div className="module-guidance">
        {module.affects ? (
          <div className="module-guidance__item">
            <span>前台位置</span>
            <strong>{module.affects}</strong>
          </div>
        ) : null}
        {module.dependsOn && module.dependsOn.length > 0 ? (
          <div className="module-guidance__item">
            <span>依赖内容</span>
            <div className="module-guidance__tags">
              {module.dependsOn.map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    );
  }

  function writeSectionProps(sectionId: number, transform: (current: Record<string, unknown>) => Record<string, unknown>) {
    const currentDraft =
      sectionDrafts[sectionId] ??
      createSectionDraft(currentPage.sections.find((item) => item.id === sectionId)!);
    const currentProps = parseJsonObject(currentDraft.props_json_text);
    const nextProps = transform(currentProps);
    updateSectionDraft(sectionId, { props_json_text: stringifyJsonObject(nextProps) });
  }

  function writeHeroVisualStage(
    sectionId: number,
    transform: (current: {
      autoplay: boolean;
      transitionMs: number;
      items: HeroVisualStageItem[];
      trustSignals: HeroTrustSignalItem[];
    }) => {
      autoplay: boolean;
      transitionMs: number;
      items: HeroVisualStageItem[];
      trustSignals: HeroTrustSignalItem[];
    },
  ) {
    writeSectionProps(sectionId, (current) => serializeHeroVisualStageProps(transform(normalizeHeroVisualStageProps(current))));
  }

  function renderField(section: PageSection, field: PortalFieldBlueprint) {
    const draft = sectionDrafts[section.id] ?? createSectionDraft(section);
    const props = parseJsonObject(draft.props_json_text);
    const value = fieldValue(field, props, section);
    const englishKey = localizedFieldKey(field.key);

    if (field.kind === "visualStage") {
      const stage = normalizeHeroVisualStageProps(props);

      async function handleVisualAssetUpload(itemId: string, file: File | null) {
        if (!file || !uploadHeroVisualAsset) {
          return;
        }

        setUploadingVisualItemId(itemId);

        try {
          const result = await uploadHeroVisualAsset(file);
          writeHeroVisualStage(section.id, (current) => ({
            ...current,
            items: current.items.map((item) =>
              item.id === itemId
                ? {
                    ...item,
                    assetUrl: result.public_url ?? "",
                    assetAlt: item.assetAlt || result.original_name,
                    mediaKind: result.mime_type.startsWith("video/") ? "video" : "image",
                  }
                : item,
            ),
          }));
        } finally {
          setUploadingVisualItemId(null);
        }
      }

      return (
        <div className="editor-field editor-field--full" key={field.key}>
          <span>{field.label}</span>
          <div className="hero-visual-stage-editor">
            <div className="hero-visual-stage-editor__settings">
              <label className="editor-field">
                <span>自动轮播</span>
                <Select
                  onChange={(nextValue) =>
                    writeHeroVisualStage(section.id, (current) => ({ ...current, autoplay: nextValue }))
                  }
                  options={[
                    { label: "关闭", value: false },
                    { label: "开启", value: true },
                  ]}
                  value={stage.autoplay}
                />
              </label>
              <label className="editor-field">
                <span>切换时长（毫秒）</span>
                <Input
                  onChange={(event) =>
                    writeHeroVisualStage(section.id, (current) => ({
                      ...current,
                      transitionMs: Number(event.target.value) || 4800,
                    }))
                  }
                  type="number"
                  value={String(stage.transitionMs)}
                />
              </label>
            </div>

            <div className="hero-visual-stage-editor__section">
              <div className="hero-visual-stage-editor__header">
                <div>
                  <strong>视觉条目</strong>
                  <Typography.Text type="secondary">
                    每一条都对应首页右侧可以切换的一张主视觉和一套双语说明。
                  </Typography.Text>
                </div>
                <Button
                  onClick={() =>
                    writeHeroVisualStage(section.id, (current) => ({
                      ...current,
                      items: [...current.items, createEmptyHeroVisualItem(current.items.length)],
                    }))
                  }
                  type="dashed"
                >
                  新增视觉条目
                </Button>
              </div>

              <div className="hero-visual-stage-editor__items">
                {stage.items.map((item, index) => (
                  <div className="hero-visual-item-card" key={item.id}>
                    <div className="hero-visual-item-card__header">
                      <strong>视觉条目 {index + 1}</strong>
                      <Space wrap>
                        <Button
                          disabled={index === 0}
                          onClick={() =>
                            writeHeroVisualStage(section.id, (current) => {
                              const items = [...current.items];
                              [items[index - 1], items[index]] = [items[index], items[index - 1]];
                              return {
                                ...current,
                                items: items.map((entry, itemIndex) => ({
                                  ...entry,
                                  sortOrder: itemIndex + 1,
                                })),
                              };
                            })
                          }
                        >
                          上移
                        </Button>
                        <Button
                          disabled={index === stage.items.length - 1}
                          onClick={() =>
                            writeHeroVisualStage(section.id, (current) => {
                              const items = [...current.items];
                              [items[index], items[index + 1]] = [items[index + 1], items[index]];
                              return {
                                ...current,
                                items: items.map((entry, itemIndex) => ({
                                  ...entry,
                                  sortOrder: itemIndex + 1,
                                })),
                              };
                            })
                          }
                        >
                          下移
                        </Button>
                        <Button
                          onClick={() =>
                            writeHeroVisualStage(section.id, (current) => ({
                              ...current,
                              items: current.items.filter((entry) => entry.id !== item.id),
                            }))
                          }
                        >
                          删除
                        </Button>
                      </Space>
                    </div>

                    <div className="hero-visual-item-card__asset">
                      <div className="hero-visual-item-card__preview">
                        {item.assetUrl ? (
                          item.mediaKind === "video" ? (
                            <video muted playsInline preload="metadata" src={item.assetUrl} />
                          ) : (
                            <img alt={item.assetAlt || item.title || `视觉条目 ${index + 1}`} src={item.assetUrl} />
                          )
                        ) : (
                          <div className="hero-visual-item-card__placeholder">等待上传首页主视觉</div>
                        )}
                      </div>
                      <label className="hero-visual-item-card__upload">
                        <span>上传图片或视频</span>
                        <input
                          accept="image/*,video/*"
                          disabled={uploadingVisualItemId === item.id}
                          onChange={(event) => void handleVisualAssetUpload(item.id, event.target.files?.[0] ?? null)}
                          type="file"
                        />
                      </label>
                    </div>

                    <div className="hero-visual-item-card__meta">
                      <label className="editor-field">
                        <span>显示状态</span>
                        <Select
                          onChange={(nextValue) =>
                            writeHeroVisualStage(section.id, (current) => ({
                              ...current,
                              items: current.items.map((entry) =>
                                entry.id === item.id ? { ...entry, enabled: nextValue } : entry,
                              ),
                            }))
                          }
                          options={[
                            { label: "启用", value: true },
                            { label: "停用", value: false },
                          ]}
                          value={item.enabled}
                        />
                      </label>
                      <label className="editor-field">
                        <span>媒体类型</span>
                        <Select
                          onChange={(nextValue) =>
                            writeHeroVisualStage(section.id, (current) => ({
                              ...current,
                              items: current.items.map((entry) =>
                                entry.id === item.id ? { ...entry, mediaKind: nextValue } : entry,
                              ),
                            }))
                          }
                          options={[
                            { label: "图片", value: "image" },
                            { label: "视频", value: "video" },
                          ]}
                          value={item.mediaKind}
                        />
                      </label>
                      <label className="editor-field">
                        <span>跳转链接</span>
                        <Input
                          onChange={(event) =>
                            writeHeroVisualStage(section.id, (current) => ({
                              ...current,
                              items: current.items.map((entry) =>
                                entry.id === item.id ? { ...entry, ctaHref: event.target.value } : entry,
                              ),
                            }))
                          }
                          placeholder="/gallery"
                          value={item.ctaHref}
                        />
                      </label>
                    </div>

                    <div className="editor-field__localized-grid">
                      <label className="editor-field__localized-item">
                        <strong>中文标签</strong>
                        <Input
                          onChange={(event) =>
                            writeHeroVisualStage(section.id, (current) => ({
                              ...current,
                              items: current.items.map((entry) =>
                                entry.id === item.id ? { ...entry, eyebrow: event.target.value } : entry,
                              ),
                            }))
                          }
                          placeholder="中文标签"
                          value={item.eyebrow}
                        />
                      </label>
                      <label className="editor-field__localized-item">
                        <strong>English label</strong>
                        <Input
                          onChange={(event) =>
                            writeHeroVisualStage(section.id, (current) => ({
                              ...current,
                              items: current.items.map((entry) =>
                                entry.id === item.id ? { ...entry, eyebrowEn: event.target.value } : entry,
                              ),
                            }))
                          }
                          placeholder="English label"
                          value={item.eyebrowEn}
                        />
                      </label>
                      <label className="editor-field__localized-item">
                        <strong>中文标题</strong>
                        <Input
                          onChange={(event) =>
                            writeHeroVisualStage(section.id, (current) => ({
                              ...current,
                              items: current.items.map((entry) =>
                                entry.id === item.id ? { ...entry, title: event.target.value } : entry,
                              ),
                            }))
                          }
                          placeholder="中文标题"
                          value={item.title}
                        />
                      </label>
                      <label className="editor-field__localized-item">
                        <strong>English title</strong>
                        <Input
                          onChange={(event) =>
                            writeHeroVisualStage(section.id, (current) => ({
                              ...current,
                              items: current.items.map((entry) =>
                                entry.id === item.id ? { ...entry, titleEn: event.target.value } : entry,
                              ),
                            }))
                          }
                          placeholder="English title"
                          value={item.titleEn}
                        />
                      </label>
                      <label className="editor-field__localized-item">
                        <strong>中文说明</strong>
                        <Input.TextArea
                          onChange={(event) =>
                            writeHeroVisualStage(section.id, (current) => ({
                              ...current,
                              items: current.items.map((entry) =>
                                entry.id === item.id ? { ...entry, body: event.target.value } : entry,
                              ),
                            }))
                          }
                          placeholder="中文说明"
                          rows={3}
                          value={item.body}
                        />
                      </label>
                      <label className="editor-field__localized-item">
                        <strong>English body</strong>
                        <Input.TextArea
                          onChange={(event) =>
                            writeHeroVisualStage(section.id, (current) => ({
                              ...current,
                              items: current.items.map((entry) =>
                                entry.id === item.id ? { ...entry, bodyEn: event.target.value } : entry,
                              ),
                            }))
                          }
                          placeholder="English body"
                          rows={3}
                          value={item.bodyEn}
                        />
                      </label>
                      <label className="editor-field__localized-item">
                        <strong>中文按钮</strong>
                        <Input
                          onChange={(event) =>
                            writeHeroVisualStage(section.id, (current) => ({
                              ...current,
                              items: current.items.map((entry) =>
                                entry.id === item.id ? { ...entry, ctaLabel: event.target.value } : entry,
                              ),
                            }))
                          }
                          placeholder="中文按钮"
                          value={item.ctaLabel}
                        />
                      </label>
                      <label className="editor-field__localized-item">
                        <strong>English button</strong>
                        <Input
                          onChange={(event) =>
                            writeHeroVisualStage(section.id, (current) => ({
                              ...current,
                              items: current.items.map((entry) =>
                                entry.id === item.id ? { ...entry, ctaLabelEn: event.target.value } : entry,
                              ),
                            }))
                          }
                          placeholder="English button"
                          value={item.ctaLabelEn}
                        />
                      </label>
                      <label className="editor-field__localized-item">
                        <strong>中文 ALT</strong>
                        <Input
                          onChange={(event) =>
                            writeHeroVisualStage(section.id, (current) => ({
                              ...current,
                              items: current.items.map((entry) =>
                                entry.id === item.id ? { ...entry, assetAlt: event.target.value } : entry,
                              ),
                            }))
                          }
                          placeholder="中文 ALT"
                          value={item.assetAlt}
                        />
                      </label>
                      <label className="editor-field__localized-item">
                        <strong>English ALT</strong>
                        <Input
                          onChange={(event) =>
                            writeHeroVisualStage(section.id, (current) => ({
                              ...current,
                              items: current.items.map((entry) =>
                                entry.id === item.id ? { ...entry, assetAltEn: event.target.value } : entry,
                              ),
                            }))
                          }
                          placeholder="English ALT"
                          value={item.assetAltEn}
                        />
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-visual-stage-editor__section">
              <div className="hero-visual-stage-editor__header">
                <div>
                  <strong>信任信号</strong>
                  <Typography.Text type="secondary">
                    这组内容会替换前台原来的后台统计卡，应该面向访客建立信任。
                  </Typography.Text>
                </div>
                <Button
                  onClick={() =>
                    writeHeroVisualStage(section.id, (current) => ({
                      ...current,
                      trustSignals: [...current.trustSignals, createEmptyHeroTrustSignal()],
                    }))
                  }
                  type="dashed"
                >
                  新增信任信号
                </Button>
              </div>

              <div className="hero-trust-signal-grid">
                {stage.trustSignals.map((signal, index) => (
                  <div className="structured-card structured-card--compact" key={`${signal.label}-${index}`}>
                    <div className="structured-card__header">
                      <strong>信任信号 {index + 1}</strong>
                      <Button
                        onClick={() =>
                          writeHeroVisualStage(section.id, (current) => ({
                            ...current,
                            trustSignals: current.trustSignals.filter((_, itemIndex) => itemIndex !== index),
                          }))
                        }
                      >
                        删除
                      </Button>
                    </div>
                    <Input
                      onChange={(event) =>
                        writeHeroVisualStage(section.id, (current) => ({
                          ...current,
                          trustSignals: current.trustSignals.map((entry, itemIndex) =>
                            itemIndex === index ? { ...entry, label: event.target.value } : entry,
                          ),
                        }))
                      }
                      placeholder="中文标签"
                      value={signal.label}
                    />
                    <Input
                      onChange={(event) =>
                        writeHeroVisualStage(section.id, (current) => ({
                          ...current,
                          trustSignals: current.trustSignals.map((entry, itemIndex) =>
                            itemIndex === index ? { ...entry, labelEn: event.target.value } : entry,
                          ),
                        }))
                      }
                      placeholder="English label"
                      value={signal.labelEn}
                    />
                    <Input
                      onChange={(event) =>
                        writeHeroVisualStage(section.id, (current) => ({
                          ...current,
                          trustSignals: current.trustSignals.map((entry, itemIndex) =>
                            itemIndex === index ? { ...entry, value: event.target.value } : entry,
                          ),
                        }))
                      }
                      placeholder="中文内容"
                      value={signal.value}
                    />
                    <Input
                      onChange={(event) =>
                        writeHeroVisualStage(section.id, (current) => ({
                          ...current,
                          trustSignals: current.trustSignals.map((entry, itemIndex) =>
                            itemIndex === index ? { ...entry, valueEn: event.target.value } : entry,
                          ),
                        }))
                      }
                      placeholder="English content"
                      value={signal.valueEn}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (field.kind === "text") {
      return (
        <div className="editor-field editor-field--localized" key={field.key}>
          <span>{field.label}</span>
          <div className="editor-field__localized-grid">
            <label className="editor-field__localized-item">
              <strong>默认 / 中文</strong>
              <Input
                onChange={(event) =>
                  writeSectionProps(section.id, (current) => ({ ...current, [field.key]: event.target.value }))
                }
                placeholder={field.placeholder}
                value={String(value ?? "")}
              />
            </label>
            <label className="editor-field__localized-item">
              <strong>英文</strong>
              <Input
                onChange={(event) =>
                  writeSectionProps(section.id, (current) => ({
                    ...current,
                    [englishKey]: event.target.value,
                  }))
                }
                placeholder={field.placeholder ? `${field.placeholder} (EN)` : "English copy"}
                value={typeof props[englishKey] === "string" ? String(props[englishKey]) : ""}
              />
            </label>
          </div>
        </div>
      );
    }

    if (field.kind === "textarea") {
      return (
        <div className="editor-field editor-field--full editor-field--localized" key={field.key}>
          <span>{field.label}</span>
          <div className="editor-field__localized-grid">
            <label className="editor-field__localized-item">
              <strong>默认 / 中文</strong>
              <Input.TextArea
                onChange={(event) =>
                  writeSectionProps(section.id, (current) => ({ ...current, [field.key]: event.target.value }))
                }
                placeholder={field.placeholder}
                rows={field.rows ?? 4}
                value={String(value ?? "")}
              />
            </label>
            <label className="editor-field__localized-item">
              <strong>英文</strong>
              <Input.TextArea
                onChange={(event) =>
                  writeSectionProps(section.id, (current) => ({
                    ...current,
                    [englishKey]: event.target.value,
                  }))
                }
                placeholder={field.placeholder ? `${field.placeholder} (EN)` : "English copy"}
                rows={field.rows ?? 4}
                value={typeof props[englishKey] === "string" ? String(props[englishKey]) : ""}
              />
            </label>
          </div>
        </div>
      );
    }

    if (field.kind === "number") {
      return (
        <label className="editor-field" key={field.key}>
          <span>{field.label}</span>
          <Input
            onChange={(event) =>
              writeSectionProps(section.id, (current) => ({
                ...current,
                [field.key]: Number(event.target.value) || 0,
              }))
            }
            type="number"
            value={String(value ?? 0)}
          />
        </label>
      );
    }

    if (field.kind === "boolean") {
      return (
        <label className="editor-field" key={field.key}>
          <span>{field.label}</span>
          <Select
            onChange={(nextValue) =>
              writeSectionProps(section.id, (current) => ({ ...current, [field.key]: nextValue }))
            }
            options={[
              { label: "否", value: false },
              { label: "是", value: true },
            ]}
            value={Boolean(value)}
          />
        </label>
      );
    }

    if (field.kind === "stringList") {
      const items = getLocalizedStringEntries(value);
      const englishItems = getLocalizedStringEntries(props[englishKey]);
      const itemCount = Math.max(items.length, englishItems.length);
      return (
        <div className="editor-field editor-field--full" key={field.key}>
          <span>{field.label}</span>
          <div className="structured-list">
            {Array.from({ length: itemCount }).map((_, index) => (
              <div className="structured-list__row" key={`${field.key}-${index}`}>
                <div className="structured-list__dual">
                  <Input
                    onChange={(event) =>
                      writeSectionProps(section.id, (current) => {
                        const nextItems = getLocalizedStringEntries(current[field.key]);
                        nextItems[index] = event.target.value;
                        return { ...current, [field.key]: nextItems };
                      })
                    }
                    placeholder="默认 / 中文"
                    value={items[index] ?? ""}
                  />
                  <Input
                    onChange={(event) =>
                      writeSectionProps(section.id, (current) => {
                        const nextItems = getLocalizedStringEntries(current[englishKey]);
                        nextItems[index] = event.target.value;
                        return { ...current, [englishKey]: nextItems };
                      })
                    }
                    placeholder="英文"
                    value={englishItems[index] ?? ""}
                  />
                </div>
                <Button
                  onClick={() =>
                    writeSectionProps(section.id, (current) => {
                      const nextItems = getLocalizedStringEntries(current[field.key]).filter(
                        (_, itemIndex) => itemIndex !== index,
                      );
                      const nextEnglishItems = getLocalizedStringEntries(current[englishKey]).filter(
                        (_, itemIndex) => itemIndex !== index,
                      );
                      return {
                        ...current,
                        [field.key]: nextItems,
                        [englishKey]: nextEnglishItems,
                      };
                    })
                  }
                >
                  删除
                </Button>
              </div>
            ))}
            <Button
              onClick={() =>
                writeSectionProps(section.id, (current) => ({
                  ...current,
                  [field.key]: [...getLocalizedStringEntries(current[field.key]), ""],
                  [englishKey]: [...getLocalizedStringEntries(current[englishKey]), ""],
                }))
              }
              type="dashed"
            >
              新增一项
            </Button>
          </div>
        </div>
      );
    }

    if (field.kind === "storyBlocks") {
      const items = getStoryBlocks(value);
      return (
        <div className="editor-field editor-field--full" key={field.key}>
          <span>{field.label}</span>
          <div className="structured-list">
            {items.map((item, index) => (
              <div className="structured-card" key={`${field.key}-${index}`}>
                <div className="structured-card__header">
                  <strong>卡片 {index + 1}</strong>
                  <Button
                    onClick={() =>
                      writeSectionProps(section.id, (current) => ({
                        ...current,
                        [field.key]: getStoryBlocks(current[field.key]).filter((_, itemIndex) => itemIndex !== index),
                      }))
                    }
                  >
                    删除
                  </Button>
                </div>
                <Input
                  onChange={(event) =>
                    writeSectionProps(section.id, (current) => {
                      const nextItems = getStoryBlocks(current[field.key]);
                      nextItems[index] = { ...nextItems[index], title: event.target.value };
                      return { ...current, [field.key]: nextItems };
                    })
                  }
                  placeholder="卡片标题"
                  value={item.title}
                />
                <Input
                  onChange={(event) =>
                    writeSectionProps(section.id, (current) => {
                      const nextItems = getStoryBlocks(current[field.key]);
                      nextItems[index] = { ...nextItems[index], title_en: event.target.value };
                      return { ...current, [field.key]: nextItems };
                    })
                  }
                  placeholder="English title"
                  value={item.title_en ?? ""}
                />
                <Input.TextArea
                  onChange={(event) =>
                    writeSectionProps(section.id, (current) => {
                      const nextItems = getStoryBlocks(current[field.key]);
                      nextItems[index] = { ...nextItems[index], body: event.target.value };
                      return { ...current, [field.key]: nextItems };
                    })
                  }
                  placeholder="卡片正文"
                  rows={3}
                  value={item.body}
                />
                <Input.TextArea
                  onChange={(event) =>
                    writeSectionProps(section.id, (current) => {
                      const nextItems = getStoryBlocks(current[field.key]);
                      nextItems[index] = { ...nextItems[index], body_en: event.target.value };
                      return { ...current, [field.key]: nextItems };
                    })
                  }
                  placeholder="English body"
                  rows={3}
                  value={item.body_en ?? ""}
                />
              </div>
            ))}
            <Button
              onClick={() =>
                writeSectionProps(section.id, (current) => ({
                  ...current,
                  [field.key]: [...getStoryBlocks(current[field.key]), { title: "", body: "" }],
                }))
              }
              type="dashed"
            >
              新增卡片
            </Button>
          </div>
        </div>
      );
    }

    const items = getKeyValueBlocks(value);
    return (
      <div className="editor-field editor-field--full" key={field.key}>
        <span>{field.label}</span>
        <div className="structured-list">
          {items.map((item, index) => (
            <div className="structured-card structured-card--compact" key={`${field.key}-${index}`}>
              <div className="structured-card__header">
                <strong>信号 {index + 1}</strong>
                <Button
                  onClick={() =>
                    writeSectionProps(section.id, (current) => ({
                      ...current,
                      [field.key]: getKeyValueBlocks(current[field.key]).filter((_, itemIndex) => itemIndex !== index),
                    }))
                  }
                >
                  删除
                </Button>
              </div>
              <Input
                onChange={(event) =>
                  writeSectionProps(section.id, (current) => {
                    const nextItems = getKeyValueBlocks(current[field.key]);
                    nextItems[index] = { ...nextItems[index], label: event.target.value };
                    return { ...current, [field.key]: nextItems };
                  })
                }
                placeholder="标签"
                value={item.label}
              />
              <Input
                onChange={(event) =>
                  writeSectionProps(section.id, (current) => {
                    const nextItems = getKeyValueBlocks(current[field.key]);
                    nextItems[index] = { ...nextItems[index], label_en: event.target.value };
                    return { ...current, [field.key]: nextItems };
                  })
                }
                placeholder="English label"
                value={item.label_en ?? ""}
              />
              <Input
                onChange={(event) =>
                  writeSectionProps(section.id, (current) => {
                    const nextItems = getKeyValueBlocks(current[field.key]);
                    nextItems[index] = { ...nextItems[index], value: event.target.value };
                    return { ...current, [field.key]: nextItems };
                  })
                }
                placeholder="值"
                value={item.value}
              />
              <Input
                onChange={(event) =>
                  writeSectionProps(section.id, (current) => {
                    const nextItems = getKeyValueBlocks(current[field.key]);
                    nextItems[index] = { ...nextItems[index], value_en: event.target.value };
                    return { ...current, [field.key]: nextItems };
                  })
                }
                placeholder="English value"
                value={item.value_en ?? ""}
              />
            </div>
          ))}
          <Button
            onClick={() =>
              writeSectionProps(section.id, (current) => ({
                ...current,
                [field.key]: [...getKeyValueBlocks(current[field.key]), { label: "", value: "" }],
              }))
            }
            type="dashed"
          >
            新增信号
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="portal-editor-shell">
      <Card className="portal-page-card">
        <div className="portal-page-card__header">
          <div>
            <Typography.Text className="tag">{blueprint.eyebrow}</Typography.Text>
            <Typography.Title level={2}>{blueprint.label}</Typography.Title>
            <Typography.Paragraph>{blueprint.description}</Typography.Paragraph>
          </div>
          <Space wrap>
            <Tag color="blue">{page.page_key}</Tag>
            <Tag>{page.status}</Tag>
            <Button href={`${SITE_BASE_URL}${blueprint.previewPath}`} target="_blank">
              预览页面
            </Button>
                <Button
                  onClick={() =>
                    void translatePage?.(
                      currentPage.page_key,
                      pageHasEnglishDraft ? "regenerate" : "generate",
                    )
                  }
                  loading={translatingPageKey === currentPage.page_key}
                >
                  {pageHasEnglishDraft ? "重新翻译英文" : "生成英文草稿"}
                </Button>
                <Button
                  loading={savingPageKey === currentPage.page_key}
                  onClick={() => void savePage(currentPage.page_key)}
                  type="primary"
                >
              保存页面信息
            </Button>
          </Space>
        </div>

        <div className="portal-page-card__meta">
          <label className="editor-field editor-field--localized editor-field--full">
            <span>页面标题</span>
            <div className="editor-field__localized-grid">
              <div className="editor-field__localized-item">
                <strong>默认 / 中文</strong>
                <Input
                  onChange={(event) =>
                    updatePageDraft(currentPage.page_key, { title: event.target.value })
                  }
                  value={pageDraft.title}
                />
              </div>
              <div className="editor-field__localized-item">
                <strong>English</strong>
                <Input
                  onChange={(event) =>
                    updatePageDraft(currentPage.page_key, { title_en: event.target.value })
                  }
                  value={pageDraft.title_en}
                />
              </div>
            </div>
          </label>
          <label className="editor-field editor-field--localized editor-field--full">
            <span>页面副标题</span>
            <div className="editor-field__localized-grid">
              <div className="editor-field__localized-item">
                <strong>默认 / 中文</strong>
                <Input
                  onChange={(event) =>
                    updatePageDraft(currentPage.page_key, { subtitle: event.target.value })
                  }
                  value={pageDraft.subtitle}
                />
              </div>
              <div className="editor-field__localized-item">
                <strong>English</strong>
                <Input
                  onChange={(event) =>
                    updatePageDraft(currentPage.page_key, { subtitle_en: event.target.value })
                  }
                  value={pageDraft.subtitle_en}
                />
              </div>
            </div>
          </label>
          <label className="editor-field">
            <span>页面状态</span>
            <Select
              onChange={(value) => updatePageDraft(currentPage.page_key, { status: value })}
              options={pageStatusOptions}
              value={pageDraft.status}
            />
          </label>
          <label className="editor-field editor-field--localized editor-field--full">
            <span>页面摘要</span>
            <div className="editor-field__localized-grid">
              <div className="editor-field__localized-item">
                <strong>默认 / 中文</strong>
                <Input.TextArea
                  onChange={(event) =>
                    updatePageDraft(currentPage.page_key, { summary: event.target.value })
                  }
                  rows={3}
                  value={pageDraft.summary}
                />
              </div>
              <div className="editor-field__localized-item">
                <strong>English</strong>
                <Input.TextArea
                  onChange={(event) =>
                    updatePageDraft(currentPage.page_key, { summary_en: event.target.value })
                  }
                  rows={3}
                  value={pageDraft.summary_en}
                />
              </div>
            </div>
          </label>
          <label className="editor-field editor-field--localized editor-field--full">
            <span>SEO 标题</span>
            <div className="editor-field__localized-grid">
              <div className="editor-field__localized-item">
                <strong>默认 / 中文</strong>
                <Input
                  onChange={(event) =>
                    updatePageDraft(currentPage.page_key, { seo_title: event.target.value })
                  }
                  value={pageDraft.seo_title}
                />
              </div>
              <div className="editor-field__localized-item">
                <strong>English</strong>
                <Input
                  onChange={(event) =>
                    updatePageDraft(currentPage.page_key, { seo_title_en: event.target.value })
                  }
                  value={pageDraft.seo_title_en}
                />
              </div>
            </div>
          </label>
          <label className="editor-field editor-field--localized editor-field--full">
            <span>SEO 描述</span>
            <div className="editor-field__localized-grid">
              <div className="editor-field__localized-item">
                <strong>默认 / 中文</strong>
                <Input.TextArea
                  onChange={(event) =>
                    updatePageDraft(currentPage.page_key, { seo_description: event.target.value })
                  }
                  rows={3}
                  value={pageDraft.seo_description}
                />
              </div>
              <div className="editor-field__localized-item">
                <strong>English</strong>
                <Input.TextArea
                  onChange={(event) =>
                    updatePageDraft(currentPage.page_key, {
                      seo_description_en: event.target.value,
                    })
                  }
                  rows={3}
                  value={pageDraft.seo_description_en}
                />
              </div>
            </div>
          </label>
          <label className="editor-field editor-field--localized editor-field--full">
            <span>SEO 关键词</span>
            <div className="editor-field__localized-grid">
              <div className="editor-field__localized-item">
                <strong>默认 / 中文</strong>
                <Input
                  onChange={(event) =>
                    updatePageDraft(currentPage.page_key, { seo_keywords: event.target.value })
                  }
                  value={pageDraft.seo_keywords}
                />
              </div>
              <div className="editor-field__localized-item">
                <strong>English</strong>
                <Input
                  onChange={(event) =>
                    updatePageDraft(currentPage.page_key, { seo_keywords_en: event.target.value })
                  }
                  value={pageDraft.seo_keywords_en}
                />
              </div>
            </div>
          </label>
        </div>
      </Card>

      {blueprint.goal || blueprint.visitorOutcome || pageDependencies.length > 0 || blueprint.editingTips?.length ? (
        <Card className="portal-page-workbench">
          <div className="portal-page-workbench__header">
            <div>
              <Typography.Text className="tag">Page Workbench</Typography.Text>
              <Typography.Title level={4}>这页在门户中的角色</Typography.Title>
            </div>
            <Typography.Paragraph type="secondary">
              先看清这页要完成什么，再去改字段和模块，会更接近真正的网站控制台。
            </Typography.Paragraph>
          </div>

          <div className="portal-page-workbench__grid">
            {blueprint.goal ? (
              <div className="portal-page-workbench__block">
                <span>页面目标</span>
                <Typography.Paragraph>{blueprint.goal}</Typography.Paragraph>
              </div>
            ) : null}

            {blueprint.visitorOutcome ? (
              <div className="portal-page-workbench__block">
                <span>访客看完后应该获得什么</span>
                <Typography.Paragraph>{blueprint.visitorOutcome}</Typography.Paragraph>
              </div>
            ) : null}

            {pageDependencies.length > 0 ? (
              <div className="portal-page-workbench__block">
                <span>常用内容资产</span>
                <div className="portal-page-workbench__tags">
                  {pageDependencies.map((item) => (
                    <Tag key={item}>{item}</Tag>
                  ))}
                </div>
              </div>
            ) : null}

            {blueprint.editingTips?.length ? (
              <div className="portal-page-workbench__block">
                <span>修改建议</span>
                <ul className="portal-page-workbench__list">
                  {blueprint.editingTips.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            {blueprint.relatedWorkspaces?.length ? (
              <div className="portal-page-workbench__block">
                <span>相关工作区</span>
                <div className="portal-page-workbench__workspace-list">
                  {blueprint.relatedWorkspaces.map((item) => (
                    <div className="portal-page-workbench__workspace-item" key={item.key}>
                      <div>
                        <Typography.Text strong>{item.label}</Typography.Text>
                        <Typography.Paragraph>{item.description}</Typography.Paragraph>
                      </div>
                      <Button onClick={() => openWorkspace?.(item.key)}>前往这里</Button>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="portal-page-workbench__block portal-page-workbench__block--full">
              <span>模块概览</span>
              <div className="portal-page-workbench__modules">
                {blueprint.modules.map((module, index) => (
                  <div className="portal-page-workbench__module" key={module.sectionKey}>
                    <div className="portal-page-workbench__module-index">{index + 1}</div>
                    <div>
                      <Typography.Text strong>{module.label}</Typography.Text>
                      <Typography.Paragraph>{module.description}</Typography.Paragraph>
                      {module.affects ? (
                        <Typography.Paragraph type="secondary">
                          前台位置：{module.affects}
                        </Typography.Paragraph>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      ) : null}

      {contentStatusCards.length > 0 ? (
        <Card className="portal-status-board">
          <div className="portal-status-board__header">
            <div>
              <Typography.Text className="tag">Content Status</Typography.Text>
              <Typography.Title level={4}>这页当前能用的内容状态</Typography.Title>
            </div>
            <Typography.Text type="secondary">
              这里显示的是这页最常引用的内容和公共资产准备情况，方便你决定先去哪里补内容。
            </Typography.Text>
          </div>
          <div className="portal-status-board__grid">
            {contentStatusCards.map((item) => (
              <div className="portal-status-board__item" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
                <Typography.Paragraph>{item.description}</Typography.Paragraph>
              </div>
            ))}
          </div>
        </Card>
      ) : null}

      {previewGroups.some((group) => group.items.length > 0) ? (
        <Card className="portal-preview-board">
          <div className="portal-preview-board__header">
            <div>
              <Typography.Text className="tag">Linked Content</Typography.Text>
              <Typography.Title level={4}>这页当前会引用到的内容预览</Typography.Title>
            </div>
            <Typography.Text type="secondary">
              这里不是前台最终样子，而是帮你快速确认“当前有哪些内容可被这页拿来展示”。
            </Typography.Text>
          </div>
          <div className="portal-preview-board__grid">
            {previewGroups
              .filter((group) => group.items.length > 0)
              .map((group) => (
                <div className="portal-preview-board__group" key={group.title}>
                  <span>{group.title}</span>
                  <div className="portal-preview-board__items">
                    {group.items.map((item) => (
                      <div className="portal-preview-board__item" key={`${group.title}-${item.title}`}>
                        <strong>{item.title}</strong>
                        <Typography.Text type="secondary">{item.meta}</Typography.Text>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </Card>
      ) : null}

      {suggestedActions.length > 0 ? (
        <Card className="portal-next-step-board">
          <div className="portal-next-step-board__header">
            <div>
              <Typography.Text className="tag">Next Steps</Typography.Text>
              <Typography.Title level={4}>建议你下一步先处理这些</Typography.Title>
            </div>
            <Typography.Text type="secondary">
              这些建议会根据当前页面依赖和已准备好的内容自动变化，帮助你少走回头路。
            </Typography.Text>
          </div>
          <div className="portal-next-step-board__list">
            {suggestedActions.map((item) => (
              <div className="portal-next-step-board__item" key={`${item.key}-${item.reason}`}>
                <div>
                  <Typography.Text strong>{item.label}</Typography.Text>
                  <Typography.Paragraph>{item.reason}</Typography.Paragraph>
                </div>
                <Button onClick={() => openWorkspace?.(item.key)}>现在前往</Button>
              </div>
            ))}
          </div>
        </Card>
      ) : null}

      <Card className="portal-module-nav">
        <div className="portal-module-nav__header">
          <div>
            <Typography.Text className="tag">Module Navigator</Typography.Text>
            <Typography.Title level={4}>快速跳到本页模块</Typography.Title>
          </div>
          <Typography.Text type="secondary">从这里直接跳到前台对应区块，不用从头往下滚。</Typography.Text>
        </div>
        <div className="portal-module-nav__items">
          {blueprint.modules.map((module, index) => (
            <Button
              key={module.sectionKey}
              onClick={() => {
                const target = document.getElementById(`portal-module-${module.sectionKey}`);
                target?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
            >
              {index + 1}. {module.label}
            </Button>
          ))}
        </div>
      </Card>

      <div className="portal-module-grid">
        {blueprint.modules.map((module) => {
          const section = getSectionByKey(currentPage, module.sectionKey);
          if (!section) {
            return (
              <Card className="portal-module-card" id={`portal-module-${module.sectionKey}`} key={module.sectionKey}>
                <div className="portal-module-card__title">
                  <div>
                    <Typography.Title level={4}>{module.label}</Typography.Title>
                    <Typography.Paragraph>{module.description}</Typography.Paragraph>
                  </div>
                  <Tag color="red">缺少 section</Tag>
                </div>
                <Typography.Text type="secondary">
                  当前数据库中还没有 {module.sectionKey}，需要先补 section 配置。
                </Typography.Text>
              </Card>
            );
          }

          const sectionDraft = sectionDrafts[section.id] ?? createSectionDraft(section);
          const sectionHasEnglishDraft = hasEnglishDraftValue(parseJsonObject(sectionDraft.props_json_text));
          return (
            <Card className="portal-module-card" id={`portal-module-${module.sectionKey}`} key={module.sectionKey}>
              <div className="portal-module-card__title">
                <div>
                  <Typography.Title level={4}>{module.label}</Typography.Title>
                  <Typography.Paragraph>{module.description}</Typography.Paragraph>
                </div>
                <Space wrap>
                  <Tag color="blue">{section.section_key}</Tag>
                  <Tag>{section.section_type}</Tag>
                  <Tag color={sectionDraft.is_enabled ? "green" : "default"}>
                    {sectionDraft.is_enabled ? "已启用" : "已停用"}
                  </Tag>
                </Space>
              </div>

              {renderModuleGuidance(module)}

              <div className="portal-module-card__meta">
                <label className="editor-field">
                  <span>模块名称</span>
                  <Input
                    onChange={(event) =>
                      updateSectionDraft(section.id, { section_name: event.target.value })
                    }
                    value={sectionDraft.section_name}
                  />
                </label>
                <label className="editor-field">
                  <span>排序</span>
                  <Input
                    onChange={(event) =>
                      updateSectionDraft(section.id, {
                        sort_order: Number(event.target.value) || 0,
                      })
                    }
                    type="number"
                    value={sectionDraft.sort_order}
                  />
                </label>
                <label className="editor-field">
                  <span>模块开关</span>
                  <Select
                    onChange={(value) => updateSectionDraft(section.id, { is_enabled: value })}
                    options={[
                      { label: "启用", value: true },
                      { label: "停用", value: false },
                    ]}
                    value={sectionDraft.is_enabled}
                  />
                </label>
              </div>

              <div className="portal-field-grid">
                {groupModuleFields(module.fields).map((group) => (
                  <div className="portal-field-group" key={group.name ?? "default"}>
                    {group.name ? <div className="portal-field-group__title">{group.name}</div> : null}
                    <div className="portal-field-group__grid">
                      {group.fields.map((field) => renderField(section, field))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="portal-module-card__footer">
                <Typography.Text type="secondary">
                  保存后会直接影响门户中的 {module.label}。
                </Typography.Text>
                <Space>
                  <Button
                    loading={translatingSectionId === section.id}
                    onClick={() =>
                      void translateSection?.(
                        currentPage.page_key,
                        section.id,
                        sectionHasEnglishDraft ? "regenerate" : "generate",
                      )
                    }
                  >
                    {sectionHasEnglishDraft ? "重新翻译英文" : "生成英文草稿"}
                  </Button>
                <Button
                  loading={savingSectionId === section.id}
                  onClick={() => void saveSection(currentPage.page_key, section.id)}
                  type="primary"
                >
                  保存模块
                </Button>
                </Space>
              </div>
            </Card>
          );
        })}

        {blueprint.includesContactSettings && updateSettingDraft && saveSettingsGroup ? (
          <Card className="portal-module-card">
            <div className="portal-module-card__title">
              <div>
                <Typography.Title level={4}>联系信息模块</Typography.Title>
                <Typography.Paragraph>这里直接对应联系页与页脚中的联系信息展示。</Typography.Paragraph>
              </div>
              <Tag color="gold">站点设置</Tag>
            </div>
            <div className="portal-field-grid">
              {contactSettings.map((item) => {
                const draft = settingsDrafts.contact?.[item.setting_key] ?? createSettingDraft(item);
                return (
                  <label className="editor-field" key={item.id}>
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
                );
              })}
            </div>
            <div className="portal-module-card__footer">
              <Typography.Text type="secondary">
                联系信息属于跨页面公共资产，但在这里和联系页模块一起维护更符合运营习惯。
              </Typography.Text>
              <Button
                loading={savingSettingsGroup === "contact"}
                onClick={() => void saveSettingsGroup("contact")}
                type="primary"
              >
                保存联系信息
              </Button>
            </div>
          </Card>
        ) : null}

        {blueprint.pageKey === "contact" && updateSettingDraft && saveSettingsGroup ? (
          <Card className="portal-module-card">
            <div className="portal-module-card__title">
              <div>
                <Typography.Title level={4}>社媒与二维码模块</Typography.Title>
                <Typography.Paragraph>
                  这组内容会直接影响联系合作页底部的社媒矩阵，是联系页转化之外的持续关注入口。
                </Typography.Paragraph>
              </div>
              <Tag color="gold">公共内容</Tag>
            </div>

            <div className="module-guidance">
              <div className="module-guidance__item">
                <span>前台位置</span>
                <strong>联系合作页下方的二维码矩阵与社媒引导区，后续也可以复用到页脚。</strong>
              </div>
              <div className="module-guidance__item">
                <span>当前状态</span>
                <div className="module-guidance__tags">
                  <Tag color="blue">社媒链接 {socialLinks.filter((item) => item.value).length} 条</Tag>
                  <Tag color="purple">二维码 {qrMatrix.length} 张</Tag>
                </div>
              </div>
            </div>

            <div className="portal-field-grid">
              {socialLinkKeys.map((settingKey) => (
                <label className="editor-field" key={settingKey}>
                  <span>{settingKey === "wechat_channel_url" ? "视频号链接" : settingKey === "douyin_url" ? "抖音链接" : "小红书链接"}</span>
                  <Input
                    onChange={(event) =>
                      updateSettingDraft("social", settingKey, {
                        value_json: event.target.value,
                        description: settingsDrafts.social?.[settingKey]?.description ?? "",
                      })
                    }
                    value={getSettingDraftValue("social", settingKey, socialSettings, settingsDrafts)}
                  />
                </label>
              ))}
            </div>

            {qrMatrix.length > 0 ? (
              <div className="contact-qr-admin-grid">
                {qrMatrix.map((item, index) => (
                  <div className="contact-qr-admin-card" key={`${item.platform || item.label}-${index}`}>
                    <div className="contact-qr-admin-card__visual">
                      {item.imageUrl ? <img alt={item.label || item.platform || "二维码"} src={item.imageUrl} /> : <div>QR</div>}
                    </div>
                    <div>
                      <Typography.Text strong>{item.label || "未命名二维码"}</Typography.Text>
                      <Typography.Paragraph type="secondary">
                        {item.note || item.platform || "这张二维码还没有补充说明。"}
                      </Typography.Paragraph>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <Typography.Text type="secondary">
                当前还没有二维码矩阵。你可以在“全站公共 / 联系与社媒”里新增二维码后，这里会自动同步显示。
              </Typography.Text>
            )}

            <div className="portal-module-card__footer">
              <Typography.Text type="secondary">
                联系页里会显示这组公共内容。新增或删除二维码建议去“联系与社媒”工作区完成，这里更适合做页面内确认和小改动。
              </Typography.Text>
              <Button
                loading={savingSettingsGroup === "social"}
                onClick={() => void saveSettingsGroup("social")}
                type="primary"
              >
                保存社媒内容
              </Button>
            </div>
          </Card>
        ) : null}
      </div>
    </div>
  );
}

import { Suspense, lazy, useMemo, useState, type ReactNode } from "react";
import { Alert, App as AntApp, Button, Form, Space, Spin, Tag, Typography } from "antd";
import { PageContainer, ProCard, ProLayout } from "@ant-design/pro-components";
import { DashboardCommandCenter } from "./components/DashboardCommandCenter";
import { DashboardAnalyticsPanel } from "./components/DashboardAnalyticsPanel";
import { DashboardHeader } from "./components/DashboardHeader";
import { LoginCard } from "./components/LoginCard";
import { PortalPageEditor } from "./components/PortalPageEditor";
import { request } from "./lib/api";
import {
  createDashboardOverviewMetrics,
  createDashboardPriorityItems,
  createDashboardQuickActions,
  filterArticles,
  filterLeads,
  filterMedia,
  summarizeLeadStatuses,
} from "./lib/dashboard";
import { useAdminBootstrap } from "./hooks/useAdminBootstrap";
import { useAdminContentActions } from "./hooks/useAdminContentActions";
import {
  createNavigationDraft,
  createPageDraft,
  createSectionDraft,
  createSettingDraft,
} from "./lib/helpers";
import {
  getPortalPageBlueprint,
  portalPageBlueprints,
  validatePortalSectionProps,
} from "./lib/portal-blueprints";
import { createAdminRouteTree } from "./lib/admin-navigation";
import { getWorkspaceFromPath, getWorkspacePath } from "./lib/workspace-routing";
import type {
  ArticleCategory,
  ArticleTag,
  LeadDraft,
  LeadItem,
  NavigationDraft,
  NavigationItem,
  PageDraft,
  PageItem,
  PageSection,
  SectionDraft,
  SiteSettingDraft,
  SiteSettingGroup,
} from "./lib/types";

const AnalyticsTab = lazy(async () => {
  const module = await import("./components/AnalyticsTab");
  return { default: module.AnalyticsTab };
});

const ArticlesTab = lazy(async () => {
  const module = await import("./components/ArticlesTab");
  return { default: module.ArticlesTab };
});

const LeadsTab = lazy(async () => {
  const module = await import("./components/LeadsTab");
  return { default: module.LeadsTab };
});

const MediaTab = lazy(async () => {
  const module = await import("./components/MediaTab");
  return { default: module.MediaTab };
});

const MilestonesTab = lazy(async () => {
  const module = await import("./components/MilestonesTab");
  return { default: module.MilestonesTab };
});

const NavigationTab = lazy(async () => {
  const module = await import("./components/NavigationTab");
  return { default: module.NavigationTab };
});

const SettingsTab = lazy(async () => {
  const module = await import("./components/SettingsTab");
  return { default: module.SettingsTab };
});

const SeoSettingsTab = lazy(async () => {
  const module = await import("./components/SeoSettingsTab");
  return { default: module.SeoSettingsTab };
});

const routeConfig = createAdminRouteTree();

export default function App() {
  const { message } = AntApp.useApp();
  const [loginForm] = Form.useForm();
  const [articleForm] = Form.useForm();
  const [articleEditForm] = Form.useForm();
  const [mediaForm] = Form.useForm();
  const [mediaEditForm] = Form.useForm();
  const [milestoneForm] = Form.useForm();
  const [milestoneEditForm] = Form.useForm();
  const [savingLeadId, setSavingLeadId] = useState<number | null>(null);
  const [savingPageKey, setSavingPageKey] = useState<string | null>(null);
  const [leadDrafts, setLeadDrafts] = useState<Record<number, LeadDraft>>({});
  const [pageDrafts, setPageDrafts] = useState<Record<string, PageDraft>>({});
  const [sectionDrafts, setSectionDrafts] = useState<Record<number, SectionDraft>>({});
  const [navigationDrafts, setNavigationDrafts] = useState<Record<number, NavigationDraft>>({});
  const [savingSectionId, setSavingSectionId] = useState<number | null>(null);
  const [translatingPageKey, setTranslatingPageKey] = useState<string | null>(null);
  const [translatingSectionId, setTranslatingSectionId] = useState<number | null>(null);
  const [savingNavigationId, setSavingNavigationId] = useState<number | null>(null);
  const [savingCategoryId, setSavingCategoryId] = useState<number | null>(null);
  const [savingTagId, setSavingTagId] = useState<number | null>(null);
  const [savingSettingsGroup, setSavingSettingsGroup] = useState<string | null>(null);
  const [settingsDrafts, setSettingsDrafts] = useState<Record<string, Record<string, SiteSettingDraft>>>({});
  const [leadSearch, setLeadSearch] = useState("");
  const [leadStatusFilter, setLeadStatusFilter] = useState<string>("all");
  const [articleSearch, setArticleSearch] = useState("");
  const [articleStatusFilter, setArticleStatusFilter] = useState<string>("all");
  const [mediaSearch, setMediaSearch] = useState("");
  const [mediaTypeFilter, setMediaTypeFilter] = useState<string>("all");
  const [activeWorkspace, setActiveWorkspace] = useState("overview");
  const [collapsed, setCollapsed] = useState(false);

  function resetForms() {
    loginForm.resetFields();
    articleForm.resetFields();
    articleEditForm.resetFields();
    mediaForm.resetFields();
    mediaEditForm.resetFields();
    milestoneForm.resetFields();
    milestoneEditForm.resetFields();
  }

  const {
    currentUser,
    dashboard,
    errorText,
    handleLogin,
    handleLogout,
    loadDashboard,
    loading,
    loggingIn,
    setDashboard,
    token,
  } = useAdminBootstrap({
    resetForms,
    setLeadDrafts,
    setNavigationDrafts,
    setPageDrafts,
    setSectionDrafts,
    setSettingsDrafts,
  });

  const {
    createArticle,
    createWechatDraft,
    createMedia,
    createMilestone,
    creatingArticle,
    creatingWechatDraft,
    creatingMedia,
    creatingMilestone,
    creatingUploadPlan,
    deleteArticle,
    deleteMedia,
    deleteMilestone,
    deletingArticleId,
    deletingMediaId,
    deletingMilestoneId,
    generateMediaUploadPlan,
    handleLocalFileChange,
    lastUploadResult,
    mediaUploadPlan,
    openArticleEditor,
    previewWechatImport,
    openMediaEditor,
    openMilestoneEditor,
    selectedArticle,
    selectedMedia,
    selectedMilestone,
    setSelectedArticle,
    setSelectedMedia,
    setSelectedMilestone,
    translateArticle,
    translateMilestone,
    translatingArticleId,
    translatingMilestoneId,
    updateArticle,
    updateMedia,
    updateMilestone,
    updatingArticleId,
    updatingMediaId,
    updatingMilestoneId,
    uploadAndCreateMedia,
    uploadPortalHeroVisualAsset,
    uploadMediaFileToCos,
    uploadingAndCreatingMedia,
    uploadingMediaFile,
  } = useAdminContentActions({
    articleEditForm,
    articleForm,
    mediaEditForm,
    mediaForm,
    message,
    milestoneEditForm,
    milestoneForm,
    setDashboard,
    token,
  });

  function renderLazyTab(content: ReactNode) {
    return (
      <Suspense
        fallback={
          <div className="loading-shell">
            <Spin size="large" />
          </div>
        }
      >
        {content}
      </Suspense>
    );
  }

  const stats = useMemo(
    () => ({
      pages: dashboard.pages.length,
      leads: dashboard.leads.length,
      media: dashboard.media.length,
      articles: dashboard.articles.length,
      visits: dashboard.visitOverview.total_visits,
    }),
    [dashboard],
  );

  const filteredLeads = useMemo(() => {
    return filterLeads(dashboard.leads, leadSearch, leadStatusFilter);
  }, [dashboard.leads, leadSearch, leadStatusFilter]);

  const filteredArticles = useMemo(() => {
    return filterArticles(dashboard.articles, articleSearch, articleStatusFilter);
  }, [articleSearch, articleStatusFilter, dashboard.articles]);

  const filteredMedia = useMemo(() => {
    return filterMedia(dashboard.media, mediaSearch, mediaTypeFilter);
  }, [dashboard.media, mediaSearch, mediaTypeFilter]);

  const mediaWorkspaceItems = useMemo(() => {
    if (activeWorkspace === "assets:images") {
      return filteredMedia.filter((item) => item.media_type === "image");
    }
    if (activeWorkspace === "assets:videos") {
      return filteredMedia.filter((item) => item.media_type === "video");
    }
    if (activeWorkspace === "assets:documents") {
      return filteredMedia.filter((item) => item.media_type === "document" || item.media_type === "audio");
    }
    return filteredMedia;
  }, [activeWorkspace, filteredMedia]);

  const leadStatusSummary = useMemo(() => {
    return summarizeLeadStatuses(dashboard.leads);
  }, [dashboard.leads]);

  const overviewMetrics = useMemo(() => createDashboardOverviewMetrics(dashboard), [dashboard]);

  const overviewPriorities = useMemo(
    () => createDashboardPriorityItems(dashboard, overviewMetrics),
    [dashboard, overviewMetrics],
  );

  const overviewQuickActions = useMemo(() => createDashboardQuickActions(), []);

  const activePortalBlueprint = useMemo(() => {
    if (!activeWorkspace.startsWith("portal:")) {
      return null;
    }

    const pageKey = activeWorkspace.replace("portal:", "");
    return getPortalPageBlueprint(pageKey);
  }, [activeWorkspace]);

  const activePortalPage = useMemo(() => {
    if (!activePortalBlueprint) {
      return null;
    }

    return dashboard.pages.find((item) => item.page_key === activePortalBlueprint.pageKey) ?? null;
  }, [activePortalBlueprint, dashboard.pages]);

  const workspaceMeta = useMemo(() => {
    if (activePortalBlueprint) {
      return {
        eyebrow: activePortalBlueprint.eyebrow,
        title: activePortalBlueprint.label,
        description: activePortalBlueprint.description,
        affects: `对应前台页面：${activePortalBlueprint.previewPath}`,
        quickStart: [
          "先改页面标题、摘要和状态。",
          "再按顺序编辑这个页面的模块文案和媒体。",
          "保存后点击预览页面，确认门户效果。",
        ],
      };
    }

    switch (activeWorkspace) {
      case "navigation":
        return {
          eyebrow: "Global / Navigation",
          title: "导航与页脚",
          description: "这里统一维护顶部导航、页脚链接和全站公共跳转，不属于某一个单独页面。",
          affects: "会影响：首页、关于我们、英歌文化、动态中心、风采展示、联系合作等全站公共入口。",
          quickStart: [
            "先维护顶部导航顺序和可见性。",
            "再检查页脚链接是否完整。",
            "保存后回到门户逐页检查跳转是否正确。",
          ],
        };
      case "articles":
        return {
          eyebrow: "Content / News",
          title: "新闻动态",
          description: "这里统一管理演出回顾、新闻动态、媒体报道和文化内容，是门户持续更新的主内容库。",
          affects: "会影响：动态中心、首页精选动态、英歌文化延伸阅读等内容入口。",
          quickStart: [
            "原创内容可直接新建文章。",
            "公众号内容建议走导入后再校对发布。",
            "优先设置封面、分类、精选状态和 SEO。",
          ],
        };
      case "assets:images":
        return {
          eyebrow: "Content / Media",
          title: "风采媒体",
          description: "集中管理官网图片资源，优先服务首页视觉、风采展示、团队页和动态封面。",
          affects: "会影响：首页主视觉、风采展示、团队形象、动态封面等图片区域。",
          quickStart: [
            "优先上传高质量封面图和现场图。",
            "为素材补齐标题、描述和精选状态。",
            "再回到具体页面选择引用。",
          ],
        };
      case "assets:videos":
        return {
          eyebrow: "Assets / Videos",
          title: "视频素材",
          description: "集中管理舞台视频、宣传视频和文化页沉浸式叙事视频，是官网最重要的动态传播资产之一。",
          affects: "会影响：首页高光区、英歌文化页、风采展示页的视频内容。",
          quickStart: [
            "先上传视频封面和基础信息。",
            "需要时生成 COS 推荐路径或真实上传。",
            "再在门户页面模块中选择引用。",
          ],
        };
      case "assets:documents":
        return {
          eyebrow: "Assets / Documents",
          title: "文档资料",
          description: "集中维护对外合作资料、媒体资料包和说明性文件，主要服务风采展示和联系合作页。",
          affects: "会影响：风采展示页资料下载区、联系合作页补充说明材料。",
          quickStart: [
            "上传正式对外文件并补齐名称与说明。",
            "确认文件是否适合公开展示。",
            "再在门户模块中选择引用。",
          ],
        };
      case "milestones":
        return {
          eyebrow: "Assets / Milestones",
          title: "里程碑",
          description: "里程碑会被首页和关于我们页复用，是最直接的品牌可信度资产。",
          affects: "会影响：首页里程碑模块、关于我们发展历程模块。",
          quickStart: [
            "优先维护最具代表性的节点。",
            "每条里程碑都尽量写清时间、地点和意义。",
            "高亮节点可用于首页重点展示。",
          ],
        };
      case "leads":
        return {
          eyebrow: "Operations / Leads",
          title: "合作线索",
          description: "这里承接官网联系合作页提交的需求，并负责状态流转和跟进备注。",
          affects: "来源于：联系合作页表单提交。",
          quickStart: [
            "先看待处理线索。",
            "联系后更新状态和跟进备注。",
            "已完成或无效线索及时关闭。",
          ],
        };
      case "analytics":
        return {
          eyebrow: "Operations / Analytics",
          title: "访问统计",
          description: "这里查看官网访问概览、Top Pages 和最近访问事件，用于判断内容与转化效果。",
          affects: "对应全站访问行为，不直接修改前台内容。",
          quickStart: [
            "先看 Top Pages 判断用户最常访问哪里。",
            "再看最近访问事件和来源渠道。",
            "结合线索判断哪些内容更有效。",
          ],
        };
      case "settings":
        return {
          eyebrow: "Global / Contact & Social",
          title: "联系与社媒",
          description: "维护电话、邮箱、微信、地址和社媒入口，供页脚与联系合作页统一调用。",
          affects: "会影响：联系合作页、页脚公共信息、社交媒体入口。",
          quickStart: [
            "先维护基础联系方式。",
            "再补齐社媒地址和二维码资源。",
            "修改后回到联系合作页检查展示。",
          ],
        };
      case "seo":
        return {
          eyebrow: "Global / SEO Basics",
          title: "SEO 基础",
          description: "集中巡检门户页面的 SEO 完整度，并跳回对应页面工作台补齐标题、描述和关键词。",
          affects: "会影响：首页、关于风云、英歌文化、新闻动态、风采媒体和联系合作等门户页面的搜索展现。",
          quickStart: [
            "优先看首页、关于风云和英歌文化是否缺少默认或英文 SEO。",
            "发现缺口后直接跳回对应页面编辑。",
            "改完后再回这里确认完整度是否恢复。",
          ],
        };
      default:
        return {
          eyebrow: "Overview",
          title: "网站总览",
          description: "后台按门户网站、内容运营、线索管理和系统设置来组织，先决定改哪个前台区域，再进入对应工作区。",
          affects: "总览整个官网控制台，不直接对应前台单独一页。",
          quickStart: [
            "想改首页、关于风云、英歌文化或联系合作，先去门户网站。",
            "想改新闻动态或风采媒体，去内容运营。",
            "想改导航、联系方式或社媒，去系统设置。",
          ],
        };
    }
  }, [activePortalBlueprint, activeWorkspace]);

  function updateLeadDraft(leadId: number, patch: Partial<LeadDraft>) {
    setLeadDrafts((current) => ({
      ...current,
      [leadId]: {
        status: current[leadId]?.status ?? "pending",
        admin_remark: current[leadId]?.admin_remark ?? "",
        ...patch,
      },
    }));
  }

  function updatePageDraft(pageKey: string, patch: Partial<PageDraft>) {
    setPageDrafts((current) => ({
      ...current,
      [pageKey]: {
        title: current[pageKey]?.title ?? "",
        title_en: current[pageKey]?.title_en ?? "",
        subtitle: current[pageKey]?.subtitle ?? "",
        subtitle_en: current[pageKey]?.subtitle_en ?? "",
        summary: current[pageKey]?.summary ?? "",
        summary_en: current[pageKey]?.summary_en ?? "",
        seo_title: current[pageKey]?.seo_title ?? "",
        seo_title_en: current[pageKey]?.seo_title_en ?? "",
        seo_description: current[pageKey]?.seo_description ?? "",
        seo_description_en: current[pageKey]?.seo_description_en ?? "",
        seo_keywords: current[pageKey]?.seo_keywords ?? "",
        seo_keywords_en: current[pageKey]?.seo_keywords_en ?? "",
        status: current[pageKey]?.status ?? "draft",
        ...patch,
      },
    }));
  }

  function updateSectionDraft(sectionId: number, patch: Partial<SectionDraft>) {
    setSectionDrafts((current) => ({
      ...current,
      [sectionId]: {
        section_name: current[sectionId]?.section_name ?? "",
        sort_order: current[sectionId]?.sort_order ?? 0,
        is_enabled: current[sectionId]?.is_enabled ?? true,
        props_json_text: current[sectionId]?.props_json_text ?? "",
        ...patch,
      },
    }));
  }

  function updateNavigationDraft(itemId: number, patch: Partial<NavigationDraft>) {
    setNavigationDrafts((current) => ({
      ...current,
      [itemId]: {
        title: current[itemId]?.title ?? "",
        title_en: current[itemId]?.title_en ?? "",
        nav_type: current[itemId]?.nav_type ?? "page",
        path: current[itemId]?.path ?? "",
        external_url: current[itemId]?.external_url ?? "",
        anchor_target: current[itemId]?.anchor_target ?? "",
        icon_name: current[itemId]?.icon_name ?? "",
        sort_order: current[itemId]?.sort_order ?? 0,
        is_visible: current[itemId]?.is_visible ?? true,
        open_in_new_tab: current[itemId]?.open_in_new_tab ?? false,
        ...patch,
      },
    }));
  }

  function updateSettingDraft(
    settingGroup: "contact" | "social",
    settingKey: string,
    patch: Partial<SiteSettingDraft>,
  ) {
    setSettingsDrafts((current) => ({
      ...current,
      [settingGroup]: {
        ...(current[settingGroup] ?? {}),
        [settingKey]: {
          value_json: current[settingGroup]?.[settingKey]?.value_json ?? "",
          description: current[settingGroup]?.[settingKey]?.description ?? "",
          ...patch,
        },
      },
    }));
  }

  async function saveLead(leadId: number) {
    if (!token) {
      return;
    }

    const draft = leadDrafts[leadId];
    if (!draft) {
      return;
    }

    setSavingLeadId(leadId);

    try {
      const updatedLead = await request<LeadItem>(`/api/admin/leads/${leadId}`, token, {
        method: "PATCH",
        body: JSON.stringify(draft),
      });

      setDashboard((current) => ({
        ...current,
        leads: current.leads.map((lead) => (lead.id === leadId ? updatedLead : lead)),
      }));
      updateLeadDraft(leadId, {
        status: updatedLead.status,
        admin_remark: updatedLead.admin_remark ?? "",
      });
      message.success("线索状态已更新。");
    } catch {
      message.error("线索更新失败，请稍后再试。");
    } finally {
      setSavingLeadId(null);
    }
  }

  async function savePage(pageKey: string) {
    if (!token) {
      return;
    }

    const draft = pageDrafts[pageKey];
    if (!draft) {
      return;
    }

    setSavingPageKey(pageKey);

    try {
      const updatedPage = await request<PageItem>(`/api/admin/pages/${pageKey}`, token, {
        method: "PATCH",
        body: JSON.stringify({
          title: draft.title,
          title_en: draft.title_en || null,
          subtitle: draft.subtitle || null,
          subtitle_en: draft.subtitle_en || null,
          summary: draft.summary || null,
          summary_en: draft.summary_en || null,
          seo_title: draft.seo_title || null,
          seo_title_en: draft.seo_title_en || null,
          seo_description: draft.seo_description || null,
          seo_description_en: draft.seo_description_en || null,
          seo_keywords: draft.seo_keywords || null,
          seo_keywords_en: draft.seo_keywords_en || null,
          status: draft.status,
        }),
      });

      setDashboard((current) => ({
        ...current,
        pages: current.pages.map((page) => (page.page_key === pageKey ? updatedPage : page)),
      }));
      setPageDrafts((current) => ({
        ...current,
        [pageKey]: createPageDraft(updatedPage),
      }));
      message.success(`页面 ${updatedPage.title} 已更新。`);
    } catch {
      message.error("页面保存失败，请稍后再试。");
    } finally {
      setSavingPageKey(null);
    }
  }

  async function saveSection(pageKey: string, sectionId: number) {
    if (!token) {
      return;
    }

    const draft = sectionDrafts[sectionId];
    if (!draft) {
      return;
    }

    let parsedPropsJson: Record<string, unknown> | null = null;
    if (draft.props_json_text.trim()) {
      try {
        parsedPropsJson = JSON.parse(draft.props_json_text) as Record<string, unknown>;
      } catch {
        message.error("模块 Props JSON 格式不正确，请先修正后再保存。");
        return;
      }
    }

    const currentPage = dashboard?.pages.find((page) => page.page_key === pageKey) ?? null;
    const currentSection = currentPage?.sections.find((section) => section.id === sectionId) ?? null;
    if (currentSection && parsedPropsJson) {
      const validationErrors = validatePortalSectionProps(
        pageKey,
        currentSection.section_key,
        parsedPropsJson,
      );

      if (validationErrors.length > 0) {
        message.error(validationErrors[0]);
        return;
      }
    }

    setSavingSectionId(sectionId);

    try {
      const updatedSection = await request<PageSection>(`/api/admin/page-sections/${sectionId}`, token, {
        method: "PATCH",
        body: JSON.stringify({
          section_name: draft.section_name,
          sort_order: draft.sort_order,
          is_enabled: draft.is_enabled,
          props_json: parsedPropsJson,
        }),
      });

      setDashboard((current) => ({
        ...current,
        pages: current.pages.map((page) =>
          page.page_key === pageKey
            ? {
                ...page,
                sections: page.sections.map((section) =>
                  section.id === sectionId ? updatedSection : section,
                ),
              }
            : page,
        ),
      }));
      setSectionDrafts((current) => ({
        ...current,
        [sectionId]: createSectionDraft(updatedSection),
      }));
      message.success("页面模块已更新。");
    } catch {
      message.error("页面模块保存失败。");
    } finally {
      setSavingSectionId(null);
    }
  }

  async function translatePage(pageKey: string, mode: "generate" | "regenerate") {
    if (!token) {
      return;
    }

    setTranslatingPageKey(pageKey);

    try {
      const updatedPage = await request<PageItem>(`/api/admin/ai-translation/pages/${pageKey}`, token, {
        method: "POST",
        body: JSON.stringify({ mode }),
      });

      setDashboard((current) => ({
        ...current,
        pages: current.pages.map((page) => (page.page_key === pageKey ? updatedPage : page)),
      }));
      setPageDrafts((current) => ({
        ...current,
        [pageKey]: createPageDraft(updatedPage),
      }));
      message.success(mode === "generate" ? "页面英文草稿已生成。" : "页面英文草稿已重新翻译。");
    } catch (error) {
      message.error(error instanceof Error ? error.message : "页面英文草稿生成失败。");
    } finally {
      setTranslatingPageKey(null);
    }
  }

  async function translateSection(pageKey: string, sectionId: number, mode: "generate" | "regenerate") {
    if (!token) {
      return;
    }

    setTranslatingSectionId(sectionId);

    try {
      const updatedSection = await request<PageSection>(`/api/admin/ai-translation/page-sections/${sectionId}`, token, {
        method: "POST",
        body: JSON.stringify({ mode }),
      });

      setDashboard((current) => ({
        ...current,
        pages: current.pages.map((page) =>
          page.page_key === pageKey
            ? {
                ...page,
                sections: page.sections.map((section) =>
                  section.id === sectionId ? updatedSection : section,
                ),
              }
            : page,
        ),
      }));
      setSectionDrafts((current) => ({
        ...current,
        [sectionId]: createSectionDraft(updatedSection),
      }));
      message.success(mode === "generate" ? "模块英文草稿已生成。" : "模块英文草稿已重新翻译。");
    } catch (error) {
      message.error(error instanceof Error ? error.message : "模块英文草稿生成失败。");
    } finally {
      setTranslatingSectionId(null);
    }
  }

  async function saveNavigationItem(itemId: number) {
    if (!token) {
      return;
    }

    const draft = navigationDrafts[itemId];
    if (!draft) {
      return;
    }

    setSavingNavigationId(itemId);

    try {
      const updatedItem = await request<NavigationItem>(`/api/admin/navigation-items/${itemId}`, token, {
        method: "PATCH",
        body: JSON.stringify({
          ...draft,
          path: draft.path || null,
          external_url: draft.external_url || null,
          anchor_target: draft.anchor_target || null,
          icon_name: draft.icon_name || null,
        }),
      });

      setDashboard((current) => ({
        ...current,
        navigationItems: current.navigationItems.map((item) =>
          item.id === itemId ? updatedItem : item,
        ),
      }));
      setNavigationDrafts((current) => ({
        ...current,
        [itemId]: createNavigationDraft(updatedItem),
      }));
      message.success("导航项已更新。");
    } catch {
      message.error("导航保存失败。");
    } finally {
      setSavingNavigationId(null);
    }
  }

  async function saveArticleCategoryName(categoryId: number, nameEn: string) {
    if (!token) {
      return;
    }

    setSavingCategoryId(categoryId);

    try {
      const updatedCategory = await request<ArticleCategory>(
        `/api/admin/article-categories/${categoryId}`,
        token,
        {
          method: "PATCH",
          body: JSON.stringify({ name_en: nameEn || null }),
        },
      );

      setDashboard((current) => ({
        ...current,
        categories: current.categories.map((item) => (item.id === categoryId ? updatedCategory : item)),
        articles: current.articles.map((article) =>
          article.category?.id === categoryId
            ? { ...article, category: updatedCategory }
            : article,
        ),
      }));
      message.success("分类英文名已更新。");
    } catch {
      message.error("分类英文名保存失败。");
    } finally {
      setSavingCategoryId(null);
    }
  }

  async function saveArticleTagName(tagId: number, nameEn: string) {
    if (!token) {
      return;
    }

    setSavingTagId(tagId);

    try {
      const updatedTag = await request<ArticleTag>(`/api/admin/article-tags/${tagId}`, token, {
        method: "PATCH",
        body: JSON.stringify({ name_en: nameEn || null }),
      });

      setDashboard((current) => ({
        ...current,
        tags: current.tags.map((item) => (item.id === tagId ? updatedTag : item)),
        articles: current.articles.map((article) => ({
          ...article,
          tags: article.tags.map((tag) => (tag.id === tagId ? updatedTag : tag)),
        })),
      }));
      message.success("标签英文名已更新。");
    } catch {
      message.error("标签英文名保存失败。");
    } finally {
      setSavingTagId(null);
    }
  }

  async function saveSettingsGroup(settingGroup: "contact" | "social") {
    if (!token) {
      return;
    }

    const sourceItems =
      settingGroup === "contact" ? dashboard.contactSettings : dashboard.socialSettings;
    const groupDrafts = settingsDrafts[settingGroup] ?? {};
    const draftEntries = Object.entries(groupDrafts);
    const mergedKeys = Array.from(
      new Set([...sourceItems.map((item) => item.setting_key), ...draftEntries.map(([key]) => key)]),
    );

    setSavingSettingsGroup(settingGroup);

    try {
      const updatedGroup = await request<SiteSettingGroup>(
        `/api/admin/site-settings/${settingGroup}`,
        token,
        {
          method: "PUT",
          body: JSON.stringify({
            items: mergedKeys.map((settingKey) => {
              const existingItem = sourceItems.find((item) => item.setting_key === settingKey);
              return {
                setting_key: settingKey,
                value_json: groupDrafts[settingKey]?.value_json ?? existingItem?.value_json ?? "",
                description: groupDrafts[settingKey]?.description ?? existingItem?.description ?? null,
              };
            }),
          }),
        },
      );

      setDashboard((current) => ({
        ...current,
        contactSettings:
          settingGroup === "contact" ? updatedGroup.items : current.contactSettings,
        socialSettings:
          settingGroup === "social" ? updatedGroup.items : current.socialSettings,
      }));
      setSettingsDrafts((current) => ({
        ...current,
        [settingGroup]: Object.fromEntries(
          updatedGroup.items.map((item) => [item.setting_key, createSettingDraft(item)]),
        ),
      }));
      message.success("站点设置已更新。");
    } catch {
      message.error("站点设置保存失败。");
    } finally {
      setSavingSettingsGroup(null);
    }
  }

  if (!token) {
    return (
      <LoginCard
        errorText={errorText}
        loggingIn={loggingIn}
        loginForm={loginForm}
        onSubmit={(values) =>
          handleLogin(values, () => {
            message.success("登录成功，正在同步后台数据。");
          })
        }
      />
    );
  }

  function handleWorkspaceSelect(key: string) {
    setActiveWorkspace(key);
    if (!key.startsWith("assets:")) {
      setMediaTypeFilter("all");
    }
  }

  function renderOverview() {
    return (
      <PageContainer
        className="pro-page-container"
        ghost
        header={{
          title: "仪表盘",
          subTitle: "先处理重点事项，再从这里直达高频工作区，完成今日运营判断和执行。",
        }}
      >
        <DashboardHeader
          currentUserName={currentUser?.display_name ?? "管理员"}
          lastSyncLabel={loading ? "正在同步..." : "刚刚同步"}
          onLogout={handleLogout}
          onRefresh={() => void loadDashboard(token)}
        />

        <DashboardCommandCenter
          articles={dashboard.articles}
          leadStatusSummary={leadStatusSummary}
          media={dashboard.media}
          metrics={overviewMetrics}
          milestones={dashboard.milestones}
          onSelectWorkspace={handleWorkspaceSelect}
          pages={dashboard.pages}
          priorities={overviewPriorities}
          quickActions={overviewQuickActions}
          stats={stats}
          visitOverview={dashboard.visitOverview}
        />

        <DashboardAnalyticsPanel
          dashboard={dashboard}
          onSelectWorkspace={handleWorkspaceSelect}
        />
      </PageContainer>
    );
  }

  function renderWorkspaceContent() {
    if (activeWorkspace === "overview") {
      return renderOverview();
    }

    if (activePortalBlueprint) {
      return (
        <PageContainer
          className="pro-page-container"
          ghost
          header={{
            title: activePortalBlueprint.label,
            subTitle: activePortalBlueprint.description,
            extra: [
              <Button key="refresh" className="dashboard-action-button" onClick={() => void loadDashboard(token)}>
                刷新数据
              </Button>,
            ],
          }}
        >
          <div className="workspace-guide">
            <div className="workspace-guide__block">
              <Typography.Text className="workspace-guide__label">前台对应位置</Typography.Text>
              <Typography.Paragraph>{workspaceMeta.affects}</Typography.Paragraph>
            </div>
            <div className="workspace-guide__block">
              <Typography.Text className="workspace-guide__label">建议操作顺序</Typography.Text>
              <ul className="workspace-guide__list">
                {workspaceMeta.quickStart?.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <PortalPageEditor
            articles={dashboard.articles}
            blueprint={activePortalBlueprint}
            contactSettings={dashboard.contactSettings}
            mediaItems={dashboard.media}
            milestones={dashboard.milestones}
            openWorkspace={handleWorkspaceSelect}
            page={activePortalPage}
            pageDrafts={pageDrafts}
            savePage={(pageKey) => savePage(pageKey)}
            saveSection={(pageKey, sectionId) => saveSection(pageKey, sectionId)}
            saveSettingsGroup={(settingGroup) => saveSettingsGroup(settingGroup)}
            savingPageKey={savingPageKey}
            savingSectionId={savingSectionId}
            savingSettingsGroup={savingSettingsGroup}
            sectionDrafts={sectionDrafts}
            settingsDrafts={settingsDrafts}
            socialSettings={dashboard.socialSettings}
            translatePage={(pageKey, mode) => translatePage(pageKey, mode)}
            translateSection={(pageKey, sectionId, mode) => translateSection(pageKey, sectionId, mode)}
            translatingPageKey={translatingPageKey}
            translatingSectionId={translatingSectionId}
            uploadHeroVisualAsset={uploadPortalHeroVisualAsset}
            updatePageDraft={updatePageDraft}
            updateSectionDraft={updateSectionDraft}
            updateSettingDraft={updateSettingDraft}
          />
        </PageContainer>
      );
    }

    const renderInPageContainer = (children: ReactNode) => (
      <PageContainer
        className="pro-page-container"
        ghost
        header={{
          title: workspaceMeta.title,
          subTitle: workspaceMeta.description,
          extra: [
            <Button key="refresh" className="dashboard-action-button" onClick={() => void loadDashboard(token)}>
              刷新数据
            </Button>,
          ],
        }}
      >
        <div className="workspace-guide">
          <div className="workspace-guide__block">
            <Typography.Text className="workspace-guide__label">会影响哪里</Typography.Text>
            <Typography.Paragraph>{workspaceMeta.affects}</Typography.Paragraph>
          </div>
          <div className="workspace-guide__block">
            <Typography.Text className="workspace-guide__label">快速上手</Typography.Text>
            <ul className="workspace-guide__list">
              {workspaceMeta.quickStart?.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        {children}
      </PageContainer>
    );

    switch (activeWorkspace) {
      case "navigation":
        return renderInPageContainer(renderLazyTab(
          <NavigationTab
            navigationDrafts={navigationDrafts}
            navigationItems={dashboard.navigationItems}
            openWorkspace={handleWorkspaceSelect}
            saveNavigationItem={(itemId) => saveNavigationItem(itemId)}
            savingNavigationId={savingNavigationId}
            updateNavigationDraft={updateNavigationDraft}
          />,
        ));
      case "settings":
        return renderInPageContainer(renderLazyTab(
          <SettingsTab
            contactSettings={dashboard.contactSettings}
            openWorkspace={handleWorkspaceSelect}
            saveSettingsGroup={(settingGroup) => saveSettingsGroup(settingGroup)}
            savingSettingsGroup={savingSettingsGroup}
            settingsDrafts={settingsDrafts}
            socialSettings={dashboard.socialSettings}
            updateSettingDraft={updateSettingDraft}
          />,
        ));
      case "seo":
        return renderInPageContainer(renderLazyTab(
          <SeoSettingsTab openWorkspace={handleWorkspaceSelect} pages={dashboard.pages} />,
        ));
      case "articles":
        return renderInPageContainer(renderLazyTab(
          <ArticlesTab
            allArticles={dashboard.articles}
            articleEditForm={articleEditForm}
            articleForm={articleForm}
            articleSearch={articleSearch}
            articleStatusFilter={articleStatusFilter}
            categories={dashboard.categories}
            tags={dashboard.tags}
            closeArticleEditor={() => setSelectedArticle(null)}
            createArticle={(values) => createArticle(values)}
            creatingArticle={creatingArticle}
            createWechatDraft={(values) => createWechatDraft(values)}
            creatingWechatDraft={creatingWechatDraft}
            deleteArticle={(article) => deleteArticle(article)}
            deletingArticleId={deletingArticleId}
            filteredArticles={filteredArticles}
            openArticleEditor={openArticleEditor}
            previewWechatImport={(values) => previewWechatImport(values)}
            saveArticleCategoryName={(categoryId, nameEn) => saveArticleCategoryName(categoryId, nameEn)}
            saveArticleTagName={(tagId, nameEn) => saveArticleTagName(tagId, nameEn)}
            savingCategoryId={savingCategoryId}
            savingTagId={savingTagId}
            selectedArticle={selectedArticle}
            setArticleSearch={setArticleSearch}
            setArticleStatusFilter={setArticleStatusFilter}
            translateArticle={(article, mode) => translateArticle(article, mode)}
            translatingArticleId={translatingArticleId}
            updateArticle={(values) => updateArticle(values)}
            updatingArticleId={updatingArticleId}
          />,
        ));
      case "assets:images":
      case "assets:videos":
      case "assets:documents":
        return renderInPageContainer(renderLazyTab(
          <MediaTab
            closeMediaEditor={() => setSelectedMedia(null)}
            createMedia={(values) => createMedia(values)}
            creatingMedia={creatingMedia}
            creatingUploadPlan={creatingUploadPlan}
            deleteMedia={(item) => deleteMedia(item)}
            deletingMediaId={deletingMediaId}
            filteredMedia={mediaWorkspaceItems}
            generateMediaUploadPlan={(mode) => generateMediaUploadPlan(mode)}
            handleLocalFileChange={handleLocalFileChange}
            hideTypeFilter
            lastUploadResult={lastUploadResult}
            listTitle={
              activeWorkspace === "assets:images"
                ? "图片资源列表"
                : activeWorkspace === "assets:videos"
                  ? "视频资源列表"
                  : "文档资料列表"
            }
            mediaEditForm={mediaEditForm}
            mediaForm={mediaForm}
            mediaSearch={mediaSearch}
            mediaTypeFilter={mediaTypeFilter}
            mediaUploadPlan={mediaUploadPlan}
            openMediaEditor={openMediaEditor}
            openWorkspace={handleWorkspaceSelect}
            selectedMedia={selectedMedia}
            setMediaSearch={setMediaSearch}
            setMediaTypeFilter={setMediaTypeFilter}
            updateMedia={(values) => updateMedia(values)}
            updatingMediaId={updatingMediaId}
            uploadAndCreateMedia={() => uploadAndCreateMedia()}
            uploadingAndCreatingMedia={uploadingAndCreatingMedia}
            uploadMediaFileToCos={() => uploadMediaFileToCos()}
            uploadingMediaFile={uploadingMediaFile}
          />,
        ));
      case "milestones":
        return renderInPageContainer(renderLazyTab(
          <MilestonesTab
            closeMilestoneEditor={() => setSelectedMilestone(null)}
            createMilestone={(values) => createMilestone(values)}
            creatingMilestone={creatingMilestone}
            deleteMilestone={(item) => deleteMilestone(item)}
            deletingMilestoneId={deletingMilestoneId}
            milestoneEditForm={milestoneEditForm}
            milestoneForm={milestoneForm}
            milestones={dashboard.milestones}
            openMilestoneEditor={openMilestoneEditor}
            selectedMilestone={selectedMilestone}
            translateMilestone={(item, mode) => translateMilestone(item, mode)}
            translatingMilestoneId={translatingMilestoneId}
            updateMilestone={(values) => updateMilestone(values)}
            updatingMilestoneId={updatingMilestoneId}
          />,
        ));
      case "leads":
        return renderInPageContainer(renderLazyTab(
          <LeadsTab
            filteredLeads={filteredLeads}
            leadDrafts={leadDrafts}
            leadSearch={leadSearch}
            leadStatusFilter={leadStatusFilter}
            leadStatusSummary={leadStatusSummary}
            savingLeadId={savingLeadId}
            saveLead={(leadId) => saveLead(leadId)}
            setLeadSearch={setLeadSearch}
            setLeadStatusFilter={setLeadStatusFilter}
            updateLeadDraft={updateLeadDraft}
          />,
        ));
      case "analytics":
        return renderInPageContainer(renderLazyTab(<AnalyticsTab visitOverview={dashboard.visitOverview} />));
      default:
        return renderOverview();
    }
  }

  return (
    <ProLayout
      className="pro-shell"
      collapsed={collapsed}
      collapsedButtonRender={(isCollapsed, defaultDom) => (
        <div className={`sidebar-collapse-toggle${isCollapsed ? " is-collapsed" : ""}`}>{defaultDom}</div>
      )}
      contentWidth="Fluid"
      fixSiderbar
      layout="side"
      location={{ pathname: getWorkspacePath(activeWorkspace) }}
      logo={false}
      menu={{
        defaultOpenAll: true,
      }}
      menuFooterRender={false}
      menuItemRender={(item, dom) => (
        <a
          onClick={(event) => {
            event.preventDefault();
            handleWorkspaceSelect(getWorkspaceFromPath(item.path));
          }}
        >
          {dom}
        </a>
      )}
      navTheme="realDark"
      onCollapse={setCollapsed}
      route={routeConfig}
      siderWidth={260}
      title="后台管理系统"
    >
      <div className="content content--workspace">
        {errorText ? <Alert type="warning" showIcon message={errorText} /> : null}

        {loading ? (
          <div className="loading-shell">
            <Spin size="large" />
          </div>
        ) : (
          renderWorkspaceContent()
        )}
      </div>
    </ProLayout>
  );
}

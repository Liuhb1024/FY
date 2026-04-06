import { useState, type Dispatch, type SetStateAction } from "react";
import type { FormInstance } from "antd";

import { request } from "../lib/api";
import { createMilestoneDraft } from "../lib/helpers";
import type {
  ArticleItem,
  DashboardState,
  MediaFileUploadResult,
  MediaItem,
  MediaUploadPlan,
  MilestoneDraft,
  MilestoneItem,
  WechatImportPreview,
} from "../lib/types";

type MessageApi = {
  success: (content: string) => void;
  error: (content: string) => void;
  warning: (content: string) => void;
};

type ArticleFormValues = {
  category_id?: number;
  tag_ids?: number[];
  title: string;
  title_en?: string;
  slug: string;
  summary?: string;
  summary_en?: string;
  content: string;
  content_en?: string;
  source_type: string;
  source_url?: string;
  seo_title?: string;
  seo_title_en?: string;
  seo_description?: string;
  seo_description_en?: string;
  seo_keywords?: string;
  seo_keywords_en?: string;
  status: string;
  is_featured?: boolean;
  author_name?: string;
};

type WechatDraftValues = {
  source_url: string;
  title?: string;
  summary?: string;
  category_id?: number;
  author_name?: string;
};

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

type UseAdminContentActionsArgs = {
  articleEditForm: FormInstance<ArticleFormValues>;
  articleForm: FormInstance<ArticleFormValues>;
  mediaEditForm: FormInstance<MediaFormValues>;
  mediaForm: FormInstance<MediaFormValues>;
  message: MessageApi;
  milestoneEditForm: FormInstance<MilestoneDraft>;
  milestoneForm: FormInstance<MilestoneDraft>;
  setDashboard: Dispatch<SetStateAction<DashboardState>>;
  token: string;
};

export function useAdminContentActions({
  articleEditForm,
  articleForm,
  mediaEditForm,
  mediaForm,
  message,
  milestoneEditForm,
  milestoneForm,
  setDashboard,
  token,
}: UseAdminContentActionsArgs) {
  const [creatingArticle, setCreatingArticle] = useState(false);
  const [creatingWechatDraft, setCreatingWechatDraft] = useState(false);
  const [creatingMedia, setCreatingMedia] = useState(false);
  const [creatingMilestone, setCreatingMilestone] = useState(false);
  const [creatingUploadPlan, setCreatingUploadPlan] = useState<false | "create" | "edit">(false);
  const [deletingArticleId, setDeletingArticleId] = useState<number | null>(null);
  const [deletingMediaId, setDeletingMediaId] = useState<number | null>(null);
  const [deletingMilestoneId, setDeletingMilestoneId] = useState<number | null>(null);
  const [lastUploadResult, setLastUploadResult] = useState<MediaFileUploadResult | null>(null);
  const [localMediaFile, setLocalMediaFile] = useState<File | null>(null);
  const [mediaUploadPlan, setMediaUploadPlan] = useState<MediaUploadPlan | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [selectedMilestone, setSelectedMilestone] = useState<MilestoneItem | null>(null);
  const [translatingArticleId, setTranslatingArticleId] = useState<number | null>(null);
  const [translatingMilestoneId, setTranslatingMilestoneId] = useState<number | null>(null);
  const [updatingArticleId, setUpdatingArticleId] = useState<number | null>(null);
  const [updatingMediaId, setUpdatingMediaId] = useState<number | null>(null);
  const [updatingMilestoneId, setUpdatingMilestoneId] = useState<number | null>(null);
  const [uploadingAndCreatingMedia, setUploadingAndCreatingMedia] = useState(false);
  const [uploadingMediaFile, setUploadingMediaFile] = useState(false);

  function createMediaPayload(values: MediaFormValues) {
    return {
      ...values,
      public_url: values.public_url || null,
      ext: values.ext || null,
      size_bytes: values.size_bytes ?? 0,
    };
  }

  function createArticlePayload(values: ArticleFormValues) {
    return {
      ...values,
      category_id: values.category_id ?? null,
      tag_ids: values.tag_ids ?? [],
      summary: values.summary || null,
      summary_en: values.summary_en || null,
      source_url: values.source_url || null,
      author_name: values.author_name || null,
      title_en: values.title_en || null,
      content_en: values.content_en || null,
      seo_title: values.seo_title || null,
      seo_title_en: values.seo_title_en || null,
      seo_description: values.seo_description || null,
      seo_description_en: values.seo_description_en || null,
      seo_keywords: values.seo_keywords || null,
      seo_keywords_en: values.seo_keywords_en || null,
    };
  }

  function createMilestonePayload(values: MilestoneDraft) {
    return {
      ...values,
      title_en: values.title_en || null,
      description: values.description || null,
      description_en: values.description_en || null,
      location: values.location || null,
      location_en: values.location_en || null,
      category: values.category || null,
    };
  }

  function inferMediaType(file: File): string {
    if (file.type.startsWith("image/")) {
      return "image";
    }
    if (file.type.startsWith("video/")) {
      return "video";
    }
    if (file.type.startsWith("audio/")) {
      return "audio";
    }
    return "document";
  }

  function handleLocalFileChange(file: File | null) {
    setLocalMediaFile(file);
    if (!file) {
      return;
    }

    const ext = file.name.includes(".") ? file.name.split(".").pop() ?? "" : "";
    mediaForm.setFieldsValue({
      original_name: file.name,
      media_type: inferMediaType(file),
      mime_type: file.type || "application/octet-stream",
      ext,
      size_bytes: file.size,
      status: "ready",
      storage_provider: "cos",
    });
  }

  async function createArticle(values: ArticleFormValues) {
    if (!token) {
      return;
    }

    setCreatingArticle(true);

    try {
      const created = await request<ArticleItem>("/api/admin/articles", token, {
        method: "POST",
        body: JSON.stringify({
          ...createArticlePayload(values),
          content_format: "html",
          source_type: values.source_type || "original",
        }),
      });

      setDashboard((current) => ({
        ...current,
        articles: [created, ...current.articles],
      }));
      articleForm.resetFields();
      message.success("文章已创建。");
    } catch {
      message.error("文章创建失败，请检查字段。");
    } finally {
      setCreatingArticle(false);
    }
  }

  async function createWechatDraft(values: WechatDraftValues) {
    if (!token) {
      return;
    }

    setCreatingWechatDraft(true);

    try {
      const created = await request<ArticleItem>("/api/admin/articles/import-wechat-draft", token, {
        method: "POST",
        body: JSON.stringify({
          source_url: values.source_url,
          title: values.title || null,
          summary: values.summary || null,
          category_id: values.category_id ?? null,
          author_name: values.author_name || null,
        }),
      });

      setDashboard((current) => ({
        ...current,
        articles: [created, ...current.articles],
      }));
      message.success("公众号导入草稿已创建，接下来可以继续补正文和排版。");
    } catch {
      message.error("公众号导入草稿创建失败，请检查链接或稍后再试。");
      throw new Error("wechat_draft_failed");
    } finally {
      setCreatingWechatDraft(false);
    }
  }

  async function previewWechatImport(values: WechatDraftValues) {
    if (!token) {
      throw new Error("missing_token");
    }

    return request<WechatImportPreview>("/api/admin/articles/import-wechat-preview", token, {
      method: "POST",
      body: JSON.stringify({
        source_url: values.source_url,
        title: values.title || null,
        summary: values.summary || null,
        category_id: values.category_id ?? null,
        author_name: values.author_name || null,
      }),
    });
  }

  function openArticleEditor(article: ArticleItem) {
    setSelectedArticle(article);
    articleEditForm.setFieldsValue({
      category_id: article.category?.id,
      tag_ids: article.tags.map((tag) => tag.id),
      title: article.title,
      title_en: article.title_en ?? "",
      slug: article.slug,
      summary: article.summary ?? "",
      summary_en: article.summary_en ?? "",
      content: article.content,
      content_en: article.content_en ?? "",
      source_type: article.source_type,
      source_url: article.source_url ?? "",
      seo_title: article.seo_title ?? "",
      seo_title_en: article.seo_title_en ?? "",
      seo_description: article.seo_description ?? "",
      seo_description_en: article.seo_description_en ?? "",
      seo_keywords: article.seo_keywords ?? "",
      seo_keywords_en: article.seo_keywords_en ?? "",
      status: article.status,
      is_featured: article.is_featured,
      author_name: article.author_name ?? "",
    });
  }

  async function updateArticle(values: ArticleFormValues) {
    if (!token || !selectedArticle) {
      return;
    }

    setUpdatingArticleId(selectedArticle.id);

    try {
      const updated = await request<ArticleItem>(`/api/admin/articles/${selectedArticle.id}`, token, {
        method: "PATCH",
        body: JSON.stringify(createArticlePayload(values)),
      });

      setDashboard((current) => ({
        ...current,
        articles: current.articles.map((article) => (article.id === updated.id ? updated : article)),
      }));
      setSelectedArticle(updated);
      openArticleEditor(updated);
      message.success("文章已更新。");
    } catch {
      message.error("文章更新失败。");
    } finally {
      setUpdatingArticleId(null);
    }
  }

  async function deleteArticle(article: ArticleItem) {
    if (!token) {
      return;
    }

    if (!window.confirm(`确认删除文章《${article.title}》吗？删除后将从前台和后台列表移除。`)) {
      return;
    }

    setDeletingArticleId(article.id);

    try {
      await request<void>(`/api/admin/articles/${article.id}`, token, {
        method: "DELETE",
      });
      setDashboard((current) => ({
        ...current,
        articles: current.articles.filter((item) => item.id !== article.id),
      }));
      if (selectedArticle?.id === article.id) {
        setSelectedArticle(null);
      }
      message.success("文章已删除。");
    } catch {
      message.error("文章删除失败。");
    } finally {
      setDeletingArticleId(null);
    }
  }

  async function translateArticle(article: ArticleItem, mode: "generate" | "regenerate") {
    if (!token) {
      return;
    }

    setTranslatingArticleId(article.id);

    try {
      const updated = await request<ArticleItem>(`/api/admin/ai-translation/articles/${article.id}`, token, {
        method: "POST",
        body: JSON.stringify({ mode }),
      });
      setDashboard((current) => ({
        ...current,
        articles: current.articles.map((item) => (item.id === updated.id ? updated : item)),
      }));
      if (selectedArticle?.id === updated.id) {
        setSelectedArticle(updated);
        openArticleEditor(updated);
      }
      message.success(mode === "generate" ? "英文草稿已生成。" : "英文草稿已重新翻译。");
    } catch (error) {
      message.error(error instanceof Error ? error.message : "文章英文草稿生成失败。");
    } finally {
      setTranslatingArticleId(null);
    }
  }

  async function createMedia(values: MediaFormValues) {
    if (!token) {
      return;
    }

    setCreatingMedia(true);

    try {
      const created = await request<MediaItem>("/api/admin/media", token, {
        method: "POST",
        body: JSON.stringify(createMediaPayload(values)),
      });

      setDashboard((current) => ({
        ...current,
        media: [created, ...current.media],
      }));
      mediaForm.resetFields();
      message.success("媒体资源已登记。");
    } catch {
      message.error("媒体资源创建失败，请检查字段。");
    } finally {
      setCreatingMedia(false);
    }
  }

  async function createMediaRecord(values: MediaFormValues): Promise<MediaItem> {
    if (!token) {
      throw new Error("missing_token");
    }

    return request<MediaItem>("/api/admin/media", token, {
      method: "POST",
      body: JSON.stringify(createMediaPayload(values)),
    });
  }

  function openMediaEditor(item: MediaItem) {
    setSelectedMedia(item);
    mediaEditForm.setFieldsValue({
      media_type: item.media_type,
      storage_provider: item.storage_provider,
      original_name: item.original_name,
      storage_key: item.storage_key,
      public_url: item.public_url ?? "",
      mime_type: item.mime_type,
      ext: item.ext ?? "",
      size_bytes: item.size_bytes,
      status: item.status,
    });
  }

  async function generateMediaUploadPlan(mode: "create" | "edit") {
    if (!token) {
      return;
    }

    const sourceForm = mode === "create" ? mediaForm : mediaEditForm;
    const values = sourceForm.getFieldsValue([
      "media_type",
      "original_name",
      "ext",
      "mime_type",
      "public_url",
    ]) as {
      media_type?: string;
      original_name?: string;
      ext?: string;
      mime_type?: string;
      public_url?: string;
    };

    if (!values.media_type || !values.original_name) {
      message.warning("请先填写资源类型和资源名称，再生成 COS 路径。");
      return;
    }

    setCreatingUploadPlan(mode);

    try {
      const plan = await request<MediaUploadPlan>("/api/admin/media/upload-plan", token, {
        method: "POST",
        body: JSON.stringify({
          media_type: values.media_type,
          original_name: values.original_name,
          ext: values.ext || null,
          mime_type: values.mime_type || null,
        }),
      });

      sourceForm.setFieldsValue({
        storage_provider: plan.storage_provider,
        storage_key: plan.suggested_key,
        public_url: values.public_url || plan.public_url || "",
      });
      setMediaUploadPlan(plan);
      message.success(plan.configured ? "已生成 COS 上传路径。" : "已生成推荐路径，等待你补充 COS 正式参数。");
    } catch {
      message.error("生成上传路径失败，请检查媒体信息。");
    } finally {
      setCreatingUploadPlan(false);
    }
  }

  async function uploadMediaFileToCos() {
    if (!token) {
      return;
    }
    if (!localMediaFile) {
      message.warning("请先选择一个本地文件。");
      return;
    }

    const mediaType = mediaForm.getFieldValue("media_type") || inferMediaType(localMediaFile);
    const formData = new FormData();
    formData.append("media_type", mediaType);
    formData.append("file", localMediaFile);

    setUploadingMediaFile(true);

    try {
      const result = await request<MediaFileUploadResult>("/api/admin/media/upload-file", token, {
        method: "POST",
        body: formData,
      });

      mediaForm.setFieldsValue({
        original_name: result.original_name,
        storage_provider: result.storage_provider,
        storage_key: result.storage_key,
        public_url: result.public_url ?? "",
        mime_type: result.mime_type,
        ext: result.ext ?? "",
        size_bytes: result.size_bytes,
        status: result.status,
      });
      setLastUploadResult(result);
      setMediaUploadPlan(null);
      message.success("文件已上传到 COS，表单已自动回填。");
    } catch {
      message.error("文件上传失败，请检查 COS 配置或桶权限。");
    } finally {
      setUploadingMediaFile(false);
    }
  }

  async function uploadAndCreateMedia() {
    if (!token) {
      return;
    }
    if (!localMediaFile) {
      message.warning("请先选择一个本地文件。");
      return;
    }

    const mediaType = mediaForm.getFieldValue("media_type") || inferMediaType(localMediaFile);
    const formData = new FormData();
    formData.append("media_type", mediaType);
    formData.append("file", localMediaFile);

    setUploadingAndCreatingMedia(true);

    try {
      const uploadResult = await request<MediaFileUploadResult>("/api/admin/media/upload-file", token, {
        method: "POST",
        body: formData,
      });

      const created = await createMediaRecord({
        media_type: mediaType,
        storage_provider: uploadResult.storage_provider,
        original_name: uploadResult.original_name,
        storage_key: uploadResult.storage_key,
        public_url: uploadResult.public_url ?? undefined,
        mime_type: uploadResult.mime_type,
        ext: uploadResult.ext ?? undefined,
        size_bytes: uploadResult.size_bytes,
        status: uploadResult.status,
      });

      setDashboard((current) => ({
        ...current,
        media: [created, ...current.media],
      }));
      setLastUploadResult(uploadResult);
      setMediaUploadPlan(null);
      setLocalMediaFile(null);
      mediaForm.resetFields();
      message.success("文件已上传到 COS，并已创建媒体记录。");
    } catch {
      message.error("上传并创建媒体记录失败，请检查 COS 配置或网络状态。");
    } finally {
      setUploadingAndCreatingMedia(false);
    }
  }

  async function uploadPortalHeroVisualAsset(file: File) {
    if (!token) {
      throw new Error("missing_token");
    }

    const mediaType = inferMediaType(file);
    const formData = new FormData();
    formData.append("media_type", mediaType);
    formData.append("file", file);

    try {
      const result = await request<MediaFileUploadResult>("/api/admin/media/upload-file", token, {
        method: "POST",
        body: formData,
      });
      message.success("首页视觉资源已上传。");
      return result;
    } catch {
      message.error("首页视觉资源上传失败，请检查 COS 配置。");
      throw new Error("hero_visual_upload_failed");
    }
  }

  async function updateMedia(values: MediaFormValues) {
    if (!token || !selectedMedia) {
      return;
    }

    setUpdatingMediaId(selectedMedia.id);

    try {
      const updated = await request<MediaItem>(`/api/admin/media/${selectedMedia.id}`, token, {
        method: "PATCH",
        body: JSON.stringify(createMediaPayload(values)),
      });

      setDashboard((current) => ({
        ...current,
        media: current.media.map((item) => (item.id === updated.id ? updated : item)),
      }));
      setSelectedMedia(updated);
      openMediaEditor(updated);
      message.success("媒体资源已更新。");
    } catch {
      message.error("媒体资源更新失败。");
    } finally {
      setUpdatingMediaId(null);
    }
  }

  async function deleteMedia(item: MediaItem) {
    if (!token) {
      return;
    }

    if (!window.confirm(`确认删除媒体“${item.original_name}”吗？删除后资源记录会从后台列表中移除。`)) {
      return;
    }

    setDeletingMediaId(item.id);

    try {
      await request<void>(`/api/admin/media/${item.id}`, token, {
        method: "DELETE",
      });
      setDashboard((current) => ({
        ...current,
        media: current.media.filter((media) => media.id !== item.id),
      }));
      if (selectedMedia?.id === item.id) {
        setSelectedMedia(null);
      }
      message.success("媒体记录已删除。");
    } catch {
      message.error("媒体删除失败。");
    } finally {
      setDeletingMediaId(null);
    }
  }

  function openMilestoneEditor(item: MilestoneItem) {
    setSelectedMilestone(item);
    milestoneEditForm.setFieldsValue(createMilestoneDraft(item));
  }

  async function createMilestone(values: MilestoneDraft) {
    if (!token) {
      return;
    }

    setCreatingMilestone(true);

    try {
      const created = await request<MilestoneItem>("/api/admin/milestones", token, {
        method: "POST",
        body: JSON.stringify(createMilestonePayload(values)),
      });
      setDashboard((current) => ({
        ...current,
        milestones: [created, ...current.milestones],
      }));
      milestoneForm.resetFields();
      message.success("里程碑已创建。");
    } catch {
      message.error("里程碑创建失败。");
    } finally {
      setCreatingMilestone(false);
    }
  }

  async function updateMilestone(values: MilestoneDraft) {
    if (!token || !selectedMilestone) {
      return;
    }

    setUpdatingMilestoneId(selectedMilestone.id);

    try {
      const updated = await request<MilestoneItem>(`/api/admin/milestones/${selectedMilestone.id}`, token, {
        method: "PATCH",
        body: JSON.stringify(createMilestonePayload(values)),
      });
      setDashboard((current) => ({
        ...current,
        milestones: current.milestones.map((item) => (item.id === updated.id ? updated : item)),
      }));
      setSelectedMilestone(updated);
      milestoneEditForm.setFieldsValue(createMilestoneDraft(updated));
      message.success("里程碑已更新。");
    } catch {
      message.error("里程碑更新失败。");
    } finally {
      setUpdatingMilestoneId(null);
    }
  }

  async function deleteMilestone(item: MilestoneItem) {
    if (!token) {
      return;
    }

    if (!window.confirm(`确认删除里程碑“${item.title}”吗？删除后它将不再出现在官网和后台列表中。`)) {
      return;
    }

    setDeletingMilestoneId(item.id);

    try {
      await request<void>(`/api/admin/milestones/${item.id}`, token, {
        method: "DELETE",
      });
      setDashboard((current) => ({
        ...current,
        milestones: current.milestones.filter((milestone) => milestone.id !== item.id),
      }));
      if (selectedMilestone?.id === item.id) {
        setSelectedMilestone(null);
      }
      message.success("里程碑已删除。");
    } catch {
      message.error("里程碑删除失败。");
    } finally {
      setDeletingMilestoneId(null);
    }
  }

  async function translateMilestone(item: MilestoneItem, mode: "generate" | "regenerate") {
    if (!token) {
      return;
    }

    setTranslatingMilestoneId(item.id);

    try {
      const updated = await request<MilestoneItem>(`/api/admin/ai-translation/milestones/${item.id}`, token, {
        method: "POST",
        body: JSON.stringify({ mode }),
      });
      setDashboard((current) => ({
        ...current,
        milestones: current.milestones.map((entry) => (entry.id === updated.id ? updated : entry)),
      }));
      if (selectedMilestone?.id === updated.id) {
        setSelectedMilestone(updated);
        milestoneEditForm.setFieldsValue(createMilestoneDraft(updated));
      }
      message.success(mode === "generate" ? "英文草稿已生成。" : "英文草稿已重新翻译。");
    } catch (error) {
      message.error(error instanceof Error ? error.message : "里程碑英文草稿生成失败。");
    } finally {
      setTranslatingMilestoneId(null);
    }
  }

  return {
    createArticle,
    createWechatDraft,
    createMedia,
    createMilestone,
    previewWechatImport,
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
  };
}

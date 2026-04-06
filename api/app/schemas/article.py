from datetime import datetime

from pydantic import BaseModel


class ArticleTagItem(BaseModel):
    id: int
    name: str
    name_en: str | None
    slug: str


class ArticleCategoryItem(BaseModel):
    id: int
    name: str
    name_en: str | None
    slug: str


class ArticleResponse(BaseModel):
    id: int
    title: str
    title_en: str | None
    slug: str
    summary: str | None
    summary_en: str | None
    content: str
    content_en: str | None
    content_format: str
    source_type: str
    source_url: str | None
    author_name: str | None
    seo_title: str | None
    seo_title_en: str | None
    seo_description: str | None
    seo_description_en: str | None
    seo_keywords: str | None
    seo_keywords_en: str | None
    translation_status_en: str
    translation_source_en: str | None
    translation_model_en: str | None
    translation_updated_at: datetime | None
    status: str
    is_featured: bool
    published_at: datetime | None
    view_count: int
    category: ArticleCategoryItem | None
    tags: list[ArticleTagItem]


class ArticleCreateRequest(BaseModel):
    category_id: int | None = None
    title: str
    title_en: str | None = None
    slug: str
    summary: str | None = None
    summary_en: str | None = None
    content: str
    content_en: str | None = None
    content_format: str = "html"
    source_type: str = "original"
    source_url: str | None = None
    author_name: str | None = None
    seo_title: str | None = None
    seo_title_en: str | None = None
    seo_description: str | None = None
    seo_description_en: str | None = None
    seo_keywords: str | None = None
    seo_keywords_en: str | None = None
    status: str = "draft"
    is_featured: bool = False
    tag_ids: list[int] = []


class ArticleUpdateRequest(BaseModel):
    category_id: int | None = None
    title: str | None = None
    title_en: str | None = None
    slug: str | None = None
    summary: str | None = None
    summary_en: str | None = None
    content: str | None = None
    content_en: str | None = None
    content_format: str | None = None
    source_type: str | None = None
    source_url: str | None = None
    author_name: str | None = None
    seo_title: str | None = None
    seo_title_en: str | None = None
    seo_description: str | None = None
    seo_description_en: str | None = None
    seo_keywords: str | None = None
    seo_keywords_en: str | None = None
    status: str | None = None
    is_featured: bool | None = None
    tag_ids: list[int] | None = None


class WechatImportDraftRequest(BaseModel):
    source_url: str
    title: str | None = None
    summary: str | None = None
    category_id: int | None = None
    author_name: str | None = None


class WechatImportPreviewResponse(BaseModel):
    source_url: str
    title: str
    summary: str | None
    slug_suggestion: str
    author_name: str | None
    content_preview: str
    import_note: str


class ArticleCategoryUpdateRequest(BaseModel):
    name_en: str | None = None


class ArticleTagUpdateRequest(BaseModel):
    name_en: str | None = None

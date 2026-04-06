from datetime import datetime
import re

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import delete, desc, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.api.deps import get_current_user
from app.db.models import (
    AdminUser,
    Article,
    ArticleCategory,
    ArticleTag,
    ArticleTagRelation,
)
from app.db.session import get_db_session
from app.schemas.article import (
    ArticleCategoryItem,
    ArticleCategoryUpdateRequest,
    ArticleCreateRequest,
    ArticleResponse,
    ArticleTagItem,
    ArticleTagUpdateRequest,
    ArticleUpdateRequest,
    WechatImportDraftRequest,
    WechatImportPreviewResponse,
)
from app.services.translation.state import mark_manual_translation_updated, mark_translation_stale_if_needed

portal_router = APIRouter(prefix="/portal/articles", tags=["portal-articles"])
admin_router = APIRouter(prefix="/admin/articles", tags=["admin-articles"])
meta_router = APIRouter(prefix="/admin/article-categories", tags=["admin-article-categories"])
tag_meta_router = APIRouter(prefix="/admin/article-tags", tags=["admin-article-tags"])

VALID_ARTICLE_STATUS = {"draft", "published", "archived"}
VALID_CONTENT_FORMAT = {"html", "markdown"}
VALID_SOURCE_TYPE = {"original", "wechat_import", "external"}


def slugify_text(value: str) -> str:
    normalized = value.strip().lower()
    normalized = re.sub(r"[^a-z0-9\u4e00-\u9fff]+", "-", normalized)
    normalized = re.sub(r"-{2,}", "-", normalized).strip("-")
    if normalized:
        return normalized[:72]
    return datetime.utcnow().strftime("wechat-import-%Y%m%d%H%M%S")


def build_wechat_import_content(title: str, source_url: str, summary: str | None) -> str:
    summary_block = f"<p>{summary}</p>" if summary else "<p>这是一篇从微信公众号链接创建的导入草稿，建议先校对正文和排版，再决定是否发布。</p>"
    return (
        "<p><strong>导入方式：</strong>公众号文章链接建稿</p>"
        f"<p><strong>原文链接：</strong><a href=\"{source_url}\" target=\"_blank\" rel=\"noreferrer\">{source_url}</a></p>"
        f"{summary_block}"
        f"<p><strong>当前状态：</strong>{title} 已建立为待校对草稿，可在后台补充正文、封面、SEO 和分类标签后发布。</p>"
    )


def build_wechat_import_preview(payload: WechatImportDraftRequest) -> WechatImportPreviewResponse:
    source_url = payload.source_url.strip()
    if not source_url:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="source_url is required")

    title = (payload.title or "").strip() or f"公众号导入草稿 {datetime.utcnow().strftime('%Y-%m-%d %H:%M')}"
    summary = (payload.summary or "").strip() or "这是一篇从微信公众号链接建立的官网导入草稿，建议在发布前继续校对正文、封面和 SEO。"
    author_name = (payload.author_name or "").strip() or "微信公众号导入"

    return WechatImportPreviewResponse(
        source_url=source_url,
        title=title,
        summary=summary,
        slug_suggestion=slugify_text(title),
        author_name=author_name,
        content_preview=build_wechat_import_content(title, source_url, summary),
        import_note="将以草稿导入，后续可继续编辑正文与 SEO。",
    )


def serialize_article(article: Article) -> ArticleResponse:
    category = (
        ArticleCategoryItem(
            id=article.category.id,
            name=article.category.name,
            name_en=article.category.name_en,
            slug=article.category.slug,
        )
        if article.category
        else None
    )
    tags = [
        ArticleTagItem(id=rel.tag.id, name=rel.tag.name, name_en=rel.tag.name_en, slug=rel.tag.slug)
        for rel in article.tag_relations
        if rel.tag is not None
    ]
    return ArticleResponse(
        id=article.id,
        title=article.title,
        title_en=article.title_en,
        slug=article.slug,
        summary=article.summary,
        summary_en=article.summary_en,
        content=article.content,
        content_en=article.content_en,
        content_format=article.content_format,
        source_type=article.source_type,
        source_url=article.source_url,
        author_name=article.author_name,
        seo_title=article.seo_title,
        seo_title_en=article.seo_title_en,
        seo_description=article.seo_description,
        seo_description_en=article.seo_description_en,
        seo_keywords=article.seo_keywords,
        seo_keywords_en=article.seo_keywords_en,
        translation_status_en=article.translation_status_en,
        translation_source_en=article.translation_source_en,
        translation_model_en=article.translation_model_en,
        translation_updated_at=article.translation_updated_at,
        status=article.status,
        is_featured=article.is_featured,
        published_at=article.published_at,
        view_count=article.view_count,
        category=category,
        tags=tags,
    )


async def replace_article_tags(
    session: AsyncSession,
    article_id: int,
    tag_ids: list[int],
) -> None:
    await session.execute(
        delete(ArticleTagRelation).where(ArticleTagRelation.article_id == article_id)
    )
    if not tag_ids:
        return

    result = await session.execute(select(ArticleTag).where(ArticleTag.id.in_(tag_ids)))
    tags = result.scalars().all()
    found_ids = {item.id for item in tags}
    if found_ids != set(tag_ids):
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="One or more tag_ids are invalid",
        )

    session.add_all(
        [ArticleTagRelation(article_id=article_id, tag_id=tag_id, created_at=datetime.utcnow()) for tag_id in tag_ids]
    )


def validate_article_payload(payload: ArticleCreateRequest | ArticleUpdateRequest) -> None:
    if payload.status and payload.status not in VALID_ARTICLE_STATUS:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Invalid article status")
    if payload.content_format and payload.content_format not in VALID_CONTENT_FORMAT:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Invalid content format")
    if payload.source_type and payload.source_type not in VALID_SOURCE_TYPE:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Invalid source type")


async def get_article_or_404(session: AsyncSession, article_id: int) -> Article:
    result = await session.execute(
        select(Article)
        .options(
            selectinload(Article.category),
            selectinload(Article.tag_relations).selectinload(ArticleTagRelation.tag),
        )
        .where(Article.id == article_id, Article.deleted_at.is_(None))
    )
    article = result.scalar_one_or_none()
    if article is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Article not found")
    return article


@meta_router.get("", response_model=list[ArticleCategoryItem])
async def list_article_categories(
    _: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> list[ArticleCategoryItem]:
    result = await session.execute(select(ArticleCategory).order_by(ArticleCategory.sort_order, ArticleCategory.id))
    categories = result.scalars().all()
    return [ArticleCategoryItem(id=item.id, name=item.name, name_en=item.name_en, slug=item.slug) for item in categories]


@tag_meta_router.get("", response_model=list[ArticleTagItem])
async def list_article_tags(
    _: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> list[ArticleTagItem]:
    result = await session.execute(select(ArticleTag).order_by(ArticleTag.name, ArticleTag.id))
    tags = result.scalars().all()
    return [ArticleTagItem(id=item.id, name=item.name, name_en=item.name_en, slug=item.slug) for item in tags]


@meta_router.patch("/{category_id}", response_model=ArticleCategoryItem)
async def update_article_category(
    category_id: int,
    payload: ArticleCategoryUpdateRequest,
    _: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> ArticleCategoryItem:
    result = await session.execute(select(ArticleCategory).where(ArticleCategory.id == category_id))
    category = result.scalar_one_or_none()
    if category is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Category not found")

    category.name_en = payload.name_en
    await session.commit()
    await session.refresh(category)
    return ArticleCategoryItem(id=category.id, name=category.name, name_en=category.name_en, slug=category.slug)


@tag_meta_router.patch("/{tag_id}", response_model=ArticleTagItem)
async def update_article_tag(
    tag_id: int,
    payload: ArticleTagUpdateRequest,
    _: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> ArticleTagItem:
    result = await session.execute(select(ArticleTag).where(ArticleTag.id == tag_id))
    tag = result.scalar_one_or_none()
    if tag is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Tag not found")

    tag.name_en = payload.name_en
    await session.commit()
    await session.refresh(tag)
    return ArticleTagItem(id=tag.id, name=tag.name, name_en=tag.name_en, slug=tag.slug)


@portal_router.get("", response_model=list[ArticleResponse])
async def list_published_articles(
    category_slug: str | None = Query(default=None),
    featured_only: bool = Query(default=False),
    limit: int | None = Query(default=None, ge=1, le=50),
    session: AsyncSession = Depends(get_db_session),
) -> list[ArticleResponse]:
    stmt = (
        select(Article)
        .options(
            selectinload(Article.category),
            selectinload(Article.tag_relations).selectinload(ArticleTagRelation.tag),
        )
        .where(Article.status == "published", Article.deleted_at.is_(None))
    )

    if category_slug:
        stmt = stmt.join(ArticleCategory).where(ArticleCategory.slug == category_slug)

    if featured_only:
        stmt = stmt.where(Article.is_featured.is_(True))

    stmt = stmt.order_by(desc(Article.published_at), desc(Article.id))

    if limit is not None:
        stmt = stmt.limit(limit)

    result = await session.execute(stmt)
    articles = result.scalars().all()
    return [serialize_article(item) for item in articles]


@portal_router.get("/{slug}", response_model=ArticleResponse)
async def get_published_article(
    slug: str,
    session: AsyncSession = Depends(get_db_session),
) -> ArticleResponse:
    result = await session.execute(
        select(Article)
        .options(
            selectinload(Article.category),
            selectinload(Article.tag_relations).selectinload(ArticleTagRelation.tag),
        )
        .where(Article.slug == slug, Article.status == "published", Article.deleted_at.is_(None))
    )
    article = result.scalar_one_or_none()
    if article is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Article not found")
    return serialize_article(article)


@admin_router.get("", response_model=list[ArticleResponse])
async def list_articles(
    _: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> list[ArticleResponse]:
    result = await session.execute(
        select(Article)
        .options(
            selectinload(Article.category),
            selectinload(Article.tag_relations).selectinload(ArticleTagRelation.tag),
        )
        .where(Article.deleted_at.is_(None))
        .order_by(desc(Article.id))
    )
    articles = result.scalars().all()
    return [serialize_article(item) for item in articles]


@admin_router.post("", response_model=ArticleResponse, status_code=status.HTTP_201_CREATED)
async def create_article(
    payload: ArticleCreateRequest,
    current_user: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> ArticleResponse:
    validate_article_payload(payload)
    article = Article(
        category_id=payload.category_id,
        title=payload.title,
        title_en=payload.title_en,
        slug=payload.slug,
        summary=payload.summary,
        summary_en=payload.summary_en,
        content=payload.content,
        content_en=payload.content_en,
        content_format=payload.content_format,
        source_type=payload.source_type,
        source_url=payload.source_url,
        author_name=payload.author_name,
        seo_title=payload.seo_title,
        seo_title_en=payload.seo_title_en,
        seo_description=payload.seo_description,
        seo_description_en=payload.seo_description_en,
        seo_keywords=payload.seo_keywords,
        seo_keywords_en=payload.seo_keywords_en,
        translation_status_en="reviewed" if any(
            [payload.title_en, payload.summary_en, payload.content_en, payload.seo_title_en, payload.seo_description_en, payload.seo_keywords_en]
        ) else "not_translated",
        translation_source_en="manual" if any(
            [payload.title_en, payload.summary_en, payload.content_en, payload.seo_title_en, payload.seo_description_en, payload.seo_keywords_en]
        ) else None,
        translation_updated_at=datetime.utcnow() if any(
            [payload.title_en, payload.summary_en, payload.content_en, payload.seo_title_en, payload.seo_description_en, payload.seo_keywords_en]
        ) else None,
        status=payload.status,
        is_featured=payload.is_featured,
        published_at=datetime.utcnow() if payload.status == "published" else None,
        created_by=current_user.id,
        updated_by=current_user.id,
    )
    session.add(article)
    await session.flush()
    await replace_article_tags(session, article.id, payload.tag_ids)
    await session.commit()
    article = await get_article_or_404(session, article.id)
    return serialize_article(article)


@admin_router.post("/import-wechat-draft", response_model=ArticleResponse, status_code=status.HTTP_201_CREATED)
async def import_wechat_draft(
    payload: WechatImportDraftRequest,
    current_user: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> ArticleResponse:
    preview = build_wechat_import_preview(payload)
    source_url = preview.source_url
    title = preview.title
    slug_base = slugify_text(title)
    slug = slug_base
    suffix = 1

    while True:
        result = await session.execute(
            select(Article.id).where(Article.slug == slug, Article.deleted_at.is_(None))
        )
        if result.scalar_one_or_none() is None:
            break
        suffix += 1
        slug = f"{slug_base}-{suffix}"

    article = Article(
        category_id=payload.category_id,
        title=title,
        title_en=None,
        slug=slug,
        summary=preview.summary,
        summary_en=None,
        content=preview.content_preview,
        content_en=None,
        content_format="html",
        source_type="wechat_import",
        source_url=source_url,
        author_name=preview.author_name,
        seo_title=title,
        seo_title_en=None,
        seo_description=preview.summary or "公众号内容导入草稿，待校对后发布。",
        seo_description_en=None,
        seo_keywords="公众号导入, 动态草稿",
        seo_keywords_en=None,
        status="draft",
        is_featured=False,
        created_by=current_user.id,
        updated_by=current_user.id,
    )
    session.add(article)
    await session.commit()
    article = await get_article_or_404(session, article.id)
    return serialize_article(article)


@admin_router.post("/import-wechat-preview", response_model=WechatImportPreviewResponse)
async def preview_wechat_import(
    payload: WechatImportDraftRequest,
    _: AdminUser = Depends(get_current_user),
    __: AsyncSession = Depends(get_db_session),
) -> WechatImportPreviewResponse:
    return build_wechat_import_preview(payload)


@admin_router.patch("/{article_id}", response_model=ArticleResponse)
async def update_article(
    article_id: int,
    payload: ArticleUpdateRequest,
    current_user: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> ArticleResponse:
    validate_article_payload(payload)
    article = await get_article_or_404(session, article_id)

    changed_cn_fields: set[str] = set()
    changed_en_fields: set[str] = set()

    for field in (
        "category_id",
        "title",
        "title_en",
        "slug",
        "summary",
        "summary_en",
        "content",
        "content_en",
        "content_format",
        "source_type",
        "source_url",
        "author_name",
        "seo_title",
        "seo_title_en",
        "seo_description",
        "seo_description_en",
        "seo_keywords",
        "seo_keywords_en",
        "status",
        "is_featured",
    ):
        value = getattr(payload, field)
        if value is not None:
            setattr(article, field, value)
            if field.endswith("_en"):
                changed_en_fields.add(field)
            elif field in {"title", "summary", "content", "seo_title", "seo_description", "seo_keywords"}:
                changed_cn_fields.add(field)

    if payload.status == "published" and article.published_at is None:
        article.published_at = datetime.utcnow()

    stale_patch = mark_translation_stale_if_needed(
        {
            "translation_status_en": article.translation_status_en,
            "translation_source_en": article.translation_source_en,
        },
        changed_cn_fields,
    )
    for field, value in stale_patch.items():
        setattr(article, field, value)

    if changed_en_fields:
        for field, value in mark_manual_translation_updated().items():
            setattr(article, field, value)

    article.updated_by = current_user.id

    if payload.tag_ids is not None:
        await replace_article_tags(session, article.id, payload.tag_ids)

    await session.commit()
    article = await get_article_or_404(session, article.id)
    return serialize_article(article)


@admin_router.delete("/{article_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_article(
    article_id: int,
    _: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> None:
    article = await get_article_or_404(session, article_id)
    article.deleted_at = datetime.utcnow()
    await session.commit()

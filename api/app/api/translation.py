from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.api.articles import get_article_or_404, serialize_article
from app.api.deps import get_current_user
from app.api.milestones import serialize_milestone
from app.api.pages import serialize_page, serialize_section
from app.core.config import get_settings
from app.db.models import AdminUser, Milestone, Page, PageSection
from app.db.session import get_db_session
from app.schemas.article import ArticleResponse
from app.schemas.milestone import MilestoneResponse
from app.schemas.page import PageResponse, PageSectionResponse
from app.schemas.translation import TranslationRunRequest
from app.services.translation.glm_provider import GLMTranslationProvider
from app.services.translation.provider import TranslationProviderError, TranslationRateLimitError
from app.services.translation.service import TranslationService

admin_router = APIRouter(prefix="/admin/ai-translation", tags=["admin-ai-translation"])
settings = get_settings()


def build_translation_service() -> TranslationService:
    if settings.translation_provider != "glm" or not settings.glm_api_key:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="GLM translation is not configured",
        )

    provider = GLMTranslationProvider(
        api_key=settings.glm_api_key,
        base_url=settings.glm_base_url,
        model=settings.glm_translation_model,
    )
    return TranslationService(provider=provider)


def validate_mode(mode: str) -> None:
    if mode not in {"generate", "regenerate"}:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Invalid translation mode")


def has_english_values(payload: dict, english_fields: tuple[str, ...]) -> bool:
    return any(isinstance(payload.get(field), str) and payload.get(field).strip() for field in english_fields)


async def run_translation(call):
    try:
        return await call
    except TranslationRateLimitError as exc:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail=str(exc) or "Translation provider rate limited the request",
        ) from exc
    except TranslationProviderError as exc:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=str(exc) or "Translation provider request failed",
        ) from exc


@admin_router.post("/pages/{page_key}", response_model=PageResponse)
async def translate_page(
    page_key: str,
    payload: TranslationRunRequest,
    _: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> PageResponse:
    validate_mode(payload.mode)
    result = await session.execute(select(Page).options(selectinload(Page.sections)).where(Page.page_key == page_key))
    page = result.scalar_one_or_none()
    if page is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Page not found")

    if payload.mode == "generate" and has_english_values(page.__dict__, ("title_en", "subtitle_en", "summary_en")):
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="English content already exists")

    translated = await run_translation(build_translation_service().translate_page_payload(page.__dict__))
    for field, value in translated.items():
        setattr(page, field, value)

    await session.commit()
    await session.refresh(page)
    return serialize_page(page)


@admin_router.post("/page-sections/{section_id}", response_model=PageSectionResponse)
async def translate_page_section(
    section_id: int,
    payload: TranslationRunRequest,
    _: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> PageSectionResponse:
    validate_mode(payload.mode)
    result = await session.execute(select(PageSection).where(PageSection.id == section_id))
    section = result.scalar_one_or_none()
    if section is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Section not found")

    section.props_json = await run_translation(build_translation_service().translate_section_props(section.props_json))
    await session.commit()
    await session.refresh(section)
    return serialize_section(section)


@admin_router.post("/articles/{article_id}", response_model=ArticleResponse)
async def translate_article(
    article_id: int,
    payload: TranslationRunRequest,
    _: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> ArticleResponse:
    validate_mode(payload.mode)
    article = await get_article_or_404(session, article_id)

    if payload.mode == "generate" and has_english_values(article.__dict__, ("title_en", "summary_en", "content_en")):
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="English content already exists")

    translated = await run_translation(build_translation_service().translate_article_payload(article.__dict__))
    for field, value in translated.items():
        setattr(article, field, value)

    await session.commit()
    article = await get_article_or_404(session, article.id)
    return serialize_article(article)


@admin_router.post("/milestones/{milestone_id}", response_model=MilestoneResponse)
async def translate_milestone(
    milestone_id: int,
    payload: TranslationRunRequest,
    _: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> MilestoneResponse:
    validate_mode(payload.mode)
    result = await session.execute(select(Milestone).where(Milestone.id == milestone_id))
    milestone = result.scalar_one_or_none()
    if milestone is None or milestone.deleted_at is not None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Milestone not found")

    if payload.mode == "generate" and has_english_values(milestone.__dict__, ("title_en", "description_en", "location_en")):
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="English content already exists")

    translated = await run_translation(build_translation_service().translate_milestone_payload(milestone.__dict__))
    for field, value in translated.items():
        setattr(milestone, field, value)

    await session.commit()
    await session.refresh(milestone)
    return serialize_milestone(milestone)

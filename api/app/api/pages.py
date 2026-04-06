from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.api.deps import get_current_user
from app.db.models import AdminUser, NavigationItem, Page, PageSection
from app.db.session import get_db_session
from app.schemas.page import (
    NavigationItemUpdateRequest,
    NavigationItemResponse,
    PageResponse,
    PageSectionResponse,
    PageSectionUpdateRequest,
    PageUpdateRequest,
)
from app.services.translation.state import mark_manual_translation_updated, mark_translation_stale_if_needed

portal_router = APIRouter(prefix="/portal", tags=["portal-pages"])
admin_router = APIRouter(prefix="/admin", tags=["admin-pages"])

VALID_PAGE_STATUSES = {"draft", "published", "archived"}
VALID_NAV_TYPES = {"page", "external", "anchor"}

REQUIRED_PAGE_SECTIONS: dict[str, list[dict[str, object]]] = {
    "home": [
        {
            "section_key": "hero-visual-stage",
            "section_name": "Hero 视觉舞台",
            "section_type": "custom",
            "sort_order": 15,
            "is_enabled": True,
            "props_json": {
                "autoplay": False,
                "transition_ms": 4800,
                "items": [
                    {
                        "id": "hero-visual-seed-1",
                        "enabled": True,
                        "media_kind": "image",
                        "asset_url": "",
                        "asset_url_en": "",
                        "asset_alt": "首页主视觉",
                        "asset_alt_en": "Homepage hero visual",
                        "eyebrow": "视觉信号",
                        "eyebrow_en": "Visual Signal",
                        "title": "把真实现场、舞台节奏和合作可信度一起推到台前。",
                        "title_en": "Bring live energy, stage rhythm and collaboration proof to the front.",
                        "body": "先让访客被气场抓住，再理解团队定位与合作价值。",
                        "body_en": "Hold attention with stage presence first, then explain who the team is and why it matters.",
                        "cta_label": "",
                        "cta_label_en": "",
                        "cta_href": "",
                        "sort_order": 1,
                    }
                ],
                "trust_signals": [
                    {
                        "label": "节庆与城市活动",
                        "label_en": "Festivals and city programs",
                        "value": "适合巡游、节庆、文旅联动与公共现场。",
                        "value_en": "Built for parades, festivals, tourism links and public events.",
                    },
                    {
                        "label": "品牌与商业演出",
                        "label_en": "Brand and commercial stages",
                        "value": "可以承接品牌活动、发布舞台与高氛围合作。",
                        "value_en": "Suitable for launches, branded events and high-energy appearances.",
                    },
                    {
                        "label": "真实现场感染力",
                        "label_en": "Real stage intensity",
                        "value": "强调阵列、鼓点、身体张力与当代传播表达。",
                        "value_en": "Led by formation, percussion, physical force and contemporary storytelling.",
                    },
                ],
            },
        }
    ]
}


def serialize_section(section: PageSection) -> PageSectionResponse:
    return PageSectionResponse(
        id=section.id,
        section_key=section.section_key,
        section_name=section.section_name,
        section_type=section.section_type,
        sort_order=section.sort_order,
        is_enabled=section.is_enabled,
        props_json=section.props_json,
    )


def serialize_page(page: Page) -> PageResponse:
    return PageResponse(
        id=page.id,
        page_key=page.page_key,
        name=page.name,
        page_type=page.page_type,
        path=page.path,
        slug=page.slug,
        title=page.title,
        title_en=page.title_en,
        subtitle=page.subtitle,
        subtitle_en=page.subtitle_en,
        summary=page.summary,
        summary_en=page.summary_en,
        seo_title=page.seo_title,
        seo_title_en=page.seo_title_en,
        seo_description=page.seo_description,
        seo_description_en=page.seo_description_en,
        seo_keywords=page.seo_keywords,
        seo_keywords_en=page.seo_keywords_en,
        translation_status_en=page.translation_status_en,
        translation_source_en=page.translation_source_en,
        translation_model_en=page.translation_model_en,
        translation_updated_at=page.translation_updated_at,
        status=page.status,
        published_at=page.published_at,
        sections=[serialize_section(item) for item in page.sections],
    )


def ensure_page_structure_defaults(page: Page) -> bool:
    required_sections = REQUIRED_PAGE_SECTIONS.get(page.page_key, [])
    if not required_sections:
        return False

    existing_keys = {section.section_key for section in page.sections}
    created = False

    for section_config in required_sections:
        section_key = str(section_config["section_key"])
        if section_key in existing_keys:
            continue

        page.sections.append(
            PageSection(
                page_id=page.id,
                section_key=section_key,
                section_name=str(section_config["section_name"]),
                section_type=str(section_config["section_type"]),
                sort_order=int(section_config["sort_order"]),
                is_enabled=bool(section_config["is_enabled"]),
                props_json=dict(section_config["props_json"]),
            )
        )
        existing_keys.add(section_key)
        created = True

    if created:
        page.sections.sort(key=lambda item: item.sort_order)

    return created


async def ensure_page_structure_defaults_persisted(session: AsyncSession, page: Page) -> None:
    if not ensure_page_structure_defaults(page):
        return

    session.add(page)
    await session.commit()
    await session.refresh(page, attribute_names=["sections"])


def serialize_navigation_item(item: NavigationItem) -> NavigationItemResponse:
    return NavigationItemResponse(
        id=item.id,
        parent_id=item.parent_id,
        page_id=item.page_id,
        title=item.title,
        title_en=item.title_en,
        nav_type=item.nav_type,
        path=item.path,
        external_url=item.external_url,
        anchor_target=item.anchor_target,
        icon_name=item.icon_name,
        sort_order=item.sort_order,
        is_visible=item.is_visible,
        open_in_new_tab=item.open_in_new_tab,
    )


@portal_router.get("/pages/{page_key}", response_model=PageResponse)
async def get_page(page_key: str, session: AsyncSession = Depends(get_db_session)) -> PageResponse:
    result = await session.execute(
        select(Page)
        .options(selectinload(Page.sections))
        .where(Page.page_key == page_key, Page.status == "published")
    )
    page = result.scalar_one_or_none()
    if page is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Page not found")
    await ensure_page_structure_defaults_persisted(session, page)
    return serialize_page(page)


@portal_router.get("/navigation", response_model=list[NavigationItemResponse])
async def get_navigation(
    session: AsyncSession = Depends(get_db_session),
) -> list[NavigationItemResponse]:
    result = await session.execute(
        select(NavigationItem).where(NavigationItem.is_visible.is_(True)).order_by(NavigationItem.sort_order)
    )
    items = result.scalars().all()
    return [serialize_navigation_item(item) for item in items]


@admin_router.get("/pages", response_model=list[PageResponse])
async def list_pages(
    _: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> list[PageResponse]:
    result = await session.execute(select(Page).options(selectinload(Page.sections)).order_by(Page.id))
    pages = result.scalars().all()
    changed = False

    for page in pages:
        changed = ensure_page_structure_defaults(page) or changed

    if changed:
        await session.commit()
        result = await session.execute(select(Page).options(selectinload(Page.sections)).order_by(Page.id))
        pages = result.scalars().all()

    return [serialize_page(page) for page in pages]


@admin_router.get("/navigation-items", response_model=list[NavigationItemResponse])
async def list_navigation_items(
    _: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> list[NavigationItemResponse]:
    result = await session.execute(select(NavigationItem).order_by(NavigationItem.sort_order, NavigationItem.id))
    items = result.scalars().all()
    return [serialize_navigation_item(item) for item in items]


@admin_router.patch("/pages/{page_key}", response_model=PageResponse)
async def update_page(
    page_key: str,
    payload: PageUpdateRequest,
    current_user: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> PageResponse:
    result = await session.execute(
        select(Page).options(selectinload(Page.sections)).where(Page.page_key == page_key)
    )
    page = result.scalar_one_or_none()
    if page is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Page not found")

    await ensure_page_structure_defaults_persisted(session, page)

    if payload.status and payload.status not in VALID_PAGE_STATUSES:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Invalid page status")

    changed_cn_fields: set[str] = set()
    changed_en_fields: set[str] = set()

    for field in (
        "title",
        "title_en",
        "subtitle",
        "subtitle_en",
        "summary",
        "summary_en",
        "seo_title",
        "seo_title_en",
        "seo_description",
        "seo_description_en",
        "seo_keywords",
        "seo_keywords_en",
        "status",
    ):
        value = getattr(payload, field)
        if value is not None:
            setattr(page, field, value)
            if field.endswith("_en"):
                changed_en_fields.add(field)
            elif field in {"title", "subtitle", "summary", "seo_title", "seo_description", "seo_keywords"}:
                changed_cn_fields.add(field)

    stale_patch = mark_translation_stale_if_needed(
        {
            "translation_status_en": page.translation_status_en,
            "translation_source_en": page.translation_source_en,
        },
        changed_cn_fields,
    )
    for field, value in stale_patch.items():
        setattr(page, field, value)

    if changed_en_fields:
        for field, value in mark_manual_translation_updated().items():
            setattr(page, field, value)
    page.updated_by = current_user.id

    await session.commit()
    await session.refresh(page)
    return serialize_page(page)


@admin_router.patch("/navigation-items/{item_id}", response_model=NavigationItemResponse)
async def update_navigation_item(
    item_id: int,
    payload: NavigationItemUpdateRequest,
    _: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> NavigationItemResponse:
    result = await session.execute(select(NavigationItem).where(NavigationItem.id == item_id))
    item = result.scalar_one_or_none()
    if item is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Navigation item not found")

    if payload.nav_type and payload.nav_type not in VALID_NAV_TYPES:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Invalid nav type")

    for field in (
        "title",
        "title_en",
        "nav_type",
        "path",
        "external_url",
        "anchor_target",
        "icon_name",
        "sort_order",
        "is_visible",
        "open_in_new_tab",
    ):
        value = getattr(payload, field)
        if value is not None:
            setattr(item, field, value)

    await session.commit()
    await session.refresh(item)
    return serialize_navigation_item(item)


@admin_router.patch("/page-sections/{section_id}", response_model=PageSectionResponse)
async def update_page_section(
    section_id: int,
    payload: PageSectionUpdateRequest,
    _: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> PageSectionResponse:
    result = await session.execute(select(PageSection).where(PageSection.id == section_id))
    section = result.scalar_one_or_none()
    if section is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Section not found")

    for field in ("section_name", "sort_order", "is_enabled", "props_json"):
        value = getattr(payload, field)
        if value is not None:
            setattr(section, field, value)

    await session.commit()
    await session.refresh(section)
    return serialize_section(section)

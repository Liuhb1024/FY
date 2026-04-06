from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import desc, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user
from app.db.models import AdminUser, Milestone
from app.db.session import get_db_session
from app.schemas.milestone import (
    MilestoneCreateRequest,
    MilestoneResponse,
    MilestoneUpdateRequest,
)
from app.services.translation.state import mark_manual_translation_updated, mark_translation_stale_if_needed

router = APIRouter(prefix="/portal/milestones", tags=["portal-milestones"])
admin_router = APIRouter(prefix="/admin/milestones", tags=["admin-milestones"])


def serialize_milestone(item: Milestone) -> MilestoneResponse:
    return MilestoneResponse(
        id=item.id,
        title=item.title,
        title_en=item.title_en,
        description=item.description,
        description_en=item.description_en,
        event_date=item.event_date,
        location=item.location,
        location_en=item.location_en,
        translation_status_en=item.translation_status_en,
        translation_source_en=item.translation_source_en,
        translation_model_en=item.translation_model_en,
        translation_updated_at=item.translation_updated_at,
        category=item.category,
        is_highlight=item.is_highlight,
        sort_order=item.sort_order,
        status=item.status,
        created_at=item.created_at,
    )


@router.get("", response_model=list[MilestoneResponse])
async def list_milestones(
    highlight_only: bool = Query(default=False),
    limit: int | None = Query(default=None, ge=1, le=20),
    session: AsyncSession = Depends(get_db_session),
) -> list[MilestoneResponse]:
    stmt = select(Milestone).where(Milestone.status == "published", Milestone.deleted_at.is_(None))

    if highlight_only:
        stmt = stmt.where(Milestone.is_highlight.is_(True))

    stmt = stmt.order_by(desc(Milestone.event_date), Milestone.sort_order, desc(Milestone.id))

    if limit is not None:
        stmt = stmt.limit(limit)

    result = await session.execute(stmt)
    items = result.scalars().all()
    return [serialize_milestone(item) for item in items]


@admin_router.get("", response_model=list[MilestoneResponse])
async def list_admin_milestones(
    _: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> list[MilestoneResponse]:
    result = await session.execute(
        select(Milestone)
        .where(Milestone.deleted_at.is_(None))
        .order_by(desc(Milestone.event_date), Milestone.sort_order, desc(Milestone.id))
    )
    items = result.scalars().all()
    return [serialize_milestone(item) for item in items]


@admin_router.post("", response_model=MilestoneResponse, status_code=status.HTTP_201_CREATED)
async def create_milestone(
    payload: MilestoneCreateRequest,
    current_user: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> MilestoneResponse:
    milestone = Milestone(
        title=payload.title,
        title_en=payload.title_en,
        description=payload.description,
        description_en=payload.description_en,
        event_date=payload.event_date,
        location=payload.location,
        location_en=payload.location_en,
        translation_status_en="reviewed" if any([payload.title_en, payload.description_en, payload.location_en]) else "not_translated",
        translation_source_en="manual" if any([payload.title_en, payload.description_en, payload.location_en]) else None,
        translation_updated_at=datetime.utcnow() if any([payload.title_en, payload.description_en, payload.location_en]) else None,
        category=payload.category,
        is_highlight=payload.is_highlight,
        sort_order=payload.sort_order,
        status=payload.status,
        created_by=current_user.id,
        updated_by=current_user.id,
    )
    session.add(milestone)
    await session.commit()
    await session.refresh(milestone)
    return serialize_milestone(milestone)


@admin_router.patch("/{milestone_id}", response_model=MilestoneResponse)
async def update_milestone(
    milestone_id: int,
    payload: MilestoneUpdateRequest,
    current_user: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> MilestoneResponse:
    result = await session.execute(select(Milestone).where(Milestone.id == milestone_id))
    milestone = result.scalar_one_or_none()
    if milestone is None or milestone.deleted_at is not None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Milestone not found")

    changed_cn_fields: set[str] = set()
    changed_en_fields: set[str] = set()

    for field in (
        "title",
        "title_en",
        "description",
        "description_en",
        "event_date",
        "location",
        "location_en",
        "category",
        "is_highlight",
        "sort_order",
        "status",
    ):
        value = getattr(payload, field)
        if value is not None:
            setattr(milestone, field, value)
            if field.endswith("_en"):
                changed_en_fields.add(field)
            elif field in {"title", "description", "location"}:
                changed_cn_fields.add(field)

    stale_patch = mark_translation_stale_if_needed(
        {
            "translation_status_en": milestone.translation_status_en,
            "translation_source_en": milestone.translation_source_en,
        },
        changed_cn_fields,
    )
    for field, value in stale_patch.items():
        setattr(milestone, field, value)

    if changed_en_fields:
        for field, value in mark_manual_translation_updated().items():
            setattr(milestone, field, value)

    milestone.updated_by = current_user.id
    await session.commit()
    await session.refresh(milestone)
    return serialize_milestone(milestone)


@admin_router.delete("/{milestone_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_milestone(
    milestone_id: int,
    _: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> None:
    result = await session.execute(select(Milestone).where(Milestone.id == milestone_id))
    milestone = result.scalar_one_or_none()
    if milestone is None or milestone.deleted_at is not None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Milestone not found")

    milestone.deleted_at = datetime.utcnow()
    await session.commit()

from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import desc, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user
from app.db.models import AdminUser, LeadSubmission
from app.db.session import get_db_session
from app.schemas.lead import LeadCreateRequest, LeadResponse, LeadUpdateRequest

portal_router = APIRouter(prefix="/portal/leads", tags=["portal-leads"])
admin_router = APIRouter(prefix="/admin/leads", tags=["admin-leads"])

VALID_LEAD_STATUSES = {
    "pending",
    "contacted",
    "following",
    "completed",
    "closed",
}


def serialize_lead(lead: LeadSubmission) -> LeadResponse:
    return LeadResponse(
        id=lead.id,
        lead_type=lead.lead_type,
        source_page=lead.source_page,
        name=lead.name,
        phone=lead.phone,
        email=lead.email,
        organization=lead.organization,
        event_date=lead.event_date,
        event_location=lead.event_location,
        budget_range=lead.budget_range,
        message=lead.message,
        admin_remark=lead.admin_remark,
        status=lead.status,
        handled_by=lead.handled_by,
        handled_at=lead.handled_at,
        created_at=lead.created_at,
    )


@portal_router.post("", response_model=LeadResponse, status_code=status.HTTP_201_CREATED)
async def create_lead(
    payload: LeadCreateRequest,
    session: AsyncSession = Depends(get_db_session),
) -> LeadResponse:
    lead = LeadSubmission(
        lead_type=payload.lead_type,
        source_page=payload.source_page,
        name=payload.name,
        phone=payload.phone,
        email=payload.email,
        organization=payload.organization,
        event_date=payload.event_date,
        event_location=payload.event_location,
        budget_range=payload.budget_range,
        message=payload.message,
        status="pending",
    )
    session.add(lead)
    await session.commit()
    await session.refresh(lead)
    return serialize_lead(lead)


@admin_router.get("", response_model=list[LeadResponse])
async def list_leads(
    _: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> list[LeadResponse]:
    result = await session.execute(
        select(LeadSubmission).order_by(desc(LeadSubmission.created_at))
    )
    leads = result.scalars().all()
    return [serialize_lead(item) for item in leads]


@admin_router.patch("/{lead_id}", response_model=LeadResponse)
async def update_lead(
    lead_id: int,
    payload: LeadUpdateRequest,
    current_user: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> LeadResponse:
    if payload.status not in VALID_LEAD_STATUSES:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Invalid lead status",
        )

    result = await session.execute(select(LeadSubmission).where(LeadSubmission.id == lead_id))
    lead = result.scalar_one_or_none()
    if lead is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Lead not found")

    lead.status = payload.status
    lead.admin_remark = payload.admin_remark
    lead.handled_by = current_user.id
    lead.handled_at = datetime.utcnow()
    await session.commit()
    await session.refresh(lead)
    return serialize_lead(lead)

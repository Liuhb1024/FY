from datetime import date, datetime, time, timedelta

from fastapi import APIRouter, Depends, Request, status
from sqlalchemy import desc, distinct, func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user
from app.db.models import AdminUser
from app.db.models import VisitEvent
from app.db.session import get_db_session
from app.schemas.visit import (
    VisitAnalyticsResponse,
    VisitDeviceStat,
    VisitEventCreateRequest,
    VisitEventResponse,
    VisitOverviewResponse,
    VisitPageStat,
    VisitTrendPoint,
)

router = APIRouter(prefix="/portal/visit-events", tags=["portal-visit-events"])
admin_router = APIRouter(prefix="/admin/visit-events", tags=["admin-visit-events"])


def get_client_ip(request: Request) -> str | None:
    forwarded_for = request.headers.get("x-forwarded-for")
    if forwarded_for:
        return forwarded_for.split(",")[0].strip()
    if request.client:
        return request.client.host
    return None


def serialize_visit(event: VisitEvent) -> VisitEventResponse:
    return VisitEventResponse(
        id=event.id,
        session_id=event.session_id,
        page_path=event.page_path,
        referer=event.referer,
        utm_source=event.utm_source,
        utm_medium=event.utm_medium,
        utm_campaign=event.utm_campaign,
        device_type=event.device_type,
        browser=event.browser,
        os=event.os,
        ip_address=event.ip_address,
        created_at=event.created_at,
    )


def build_daily_visit_trend(
    start: date,
    end: date,
    rows: dict[str, dict[str, int]],
) -> list[VisitTrendPoint]:
    points: list[VisitTrendPoint] = []
    cursor = start

    while cursor <= end:
        key = cursor.isoformat()
        current = rows.get(key, {"visits": 0, "unique_sessions": 0})
        points.append(
            VisitTrendPoint(
                date=cursor,
                visits=current["visits"],
                unique_sessions=current["unique_sessions"],
            )
        )
        cursor += timedelta(days=1)

    return points


def normalize_device_breakdown(
    rows: list[tuple[str | None, int]],
) -> list[dict[str, int | str]]:
    merged: dict[str, int] = {}

    for label, value in rows:
        normalized = (label or "").strip() or "unknown"
        merged[normalized] = merged.get(normalized, 0) + value

    return [
        {"label": label, "value": value}
        for label, value in sorted(merged.items(), key=lambda item: (-item[1], item[0]))
    ]


@router.post("", response_model=VisitEventResponse, status_code=status.HTTP_201_CREATED)
async def create_visit_event(
    payload: VisitEventCreateRequest,
    request: Request,
    session: AsyncSession = Depends(get_db_session),
) -> VisitEventResponse:
    event = VisitEvent(
        session_id=payload.session_id,
        page_path=payload.page_path[:255],
        referer=(payload.referer or request.headers.get("referer") or None),
        utm_source=payload.utm_source,
        utm_medium=payload.utm_medium,
        utm_campaign=payload.utm_campaign,
        device_type=payload.device_type,
        browser=payload.browser,
        os=payload.os,
        ip_address=get_client_ip(request),
    )
    session.add(event)
    await session.commit()
    await session.refresh(event)
    return serialize_visit(event)


@admin_router.get("/overview", response_model=VisitOverviewResponse)
async def get_visit_overview(
    _: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> VisitOverviewResponse:
    total_visits = await session.scalar(select(func.count(VisitEvent.id))) or 0
    unique_sessions = (
        await session.scalar(
            select(func.count(distinct(VisitEvent.session_id))).where(
                VisitEvent.session_id.is_not(None)
            )
        )
        or 0
    )

    top_pages_result = await session.execute(
        select(VisitEvent.page_path, func.count(VisitEvent.id).label("visits"))
        .group_by(VisitEvent.page_path)
        .order_by(desc("visits"), VisitEvent.page_path)
        .limit(6)
    )
    top_pages = [
        VisitPageStat(page_path=page_path, visits=visits)
        for page_path, visits in top_pages_result.all()
    ]

    recent_result = await session.execute(
        select(VisitEvent).order_by(desc(VisitEvent.id)).limit(12)
    )
    recent_events = [serialize_visit(item) for item in recent_result.scalars().all()]

    return VisitOverviewResponse(
        total_visits=total_visits,
        unique_sessions=unique_sessions,
        top_pages=top_pages,
        recent_events=recent_events,
    )


@admin_router.get("/analytics", response_model=VisitAnalyticsResponse)
async def get_visit_analytics(
    _: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> VisitAnalyticsResponse:
    end_date = date.today()
    start_date = end_date - timedelta(days=29)
    start_datetime = datetime.combine(start_date, time.min)

    daily_result = await session.execute(
        select(
            func.date(VisitEvent.created_at).label("day"),
            func.count(VisitEvent.id).label("visits"),
            func.count(distinct(VisitEvent.session_id)).label("unique_sessions"),
        )
        .where(VisitEvent.created_at >= start_datetime)
        .group_by("day")
        .order_by("day")
    )
    daily_rows = {
        str(day): {
            "visits": visits,
            "unique_sessions": unique_sessions,
        }
        for day, visits, unique_sessions in daily_result.all()
    }

    device_result = await session.execute(
        select(
            VisitEvent.device_type,
            func.count(VisitEvent.id).label("value"),
        )
        .where(VisitEvent.created_at >= start_datetime)
        .group_by(VisitEvent.device_type)
        .order_by(desc("value"))
    )

    return VisitAnalyticsResponse(
        daily=build_daily_visit_trend(start_date, end_date, daily_rows),
        devices=[
            VisitDeviceStat(label=item["label"], value=item["value"])
            for item in normalize_device_breakdown(device_result.all())
        ],
    )

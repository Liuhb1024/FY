from datetime import date
from datetime import datetime

from pydantic import BaseModel


class VisitEventCreateRequest(BaseModel):
    session_id: str | None = None
    page_path: str
    referer: str | None = None
    utm_source: str | None = None
    utm_medium: str | None = None
    utm_campaign: str | None = None
    device_type: str | None = None
    browser: str | None = None
    os: str | None = None


class VisitEventResponse(BaseModel):
    id: int
    session_id: str | None
    page_path: str
    referer: str | None
    utm_source: str | None
    utm_medium: str | None
    utm_campaign: str | None
    device_type: str | None
    browser: str | None
    os: str | None
    ip_address: str | None
    created_at: datetime


class VisitPageStat(BaseModel):
    page_path: str
    visits: int


class VisitTrendPoint(BaseModel):
    date: date
    visits: int
    unique_sessions: int


class VisitDeviceStat(BaseModel):
    label: str
    value: int


class VisitOverviewResponse(BaseModel):
    total_visits: int
    unique_sessions: int
    top_pages: list[VisitPageStat]
    recent_events: list[VisitEventResponse]


class VisitAnalyticsResponse(BaseModel):
    daily: list[VisitTrendPoint]
    devices: list[VisitDeviceStat]

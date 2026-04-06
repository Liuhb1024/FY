from datetime import date, datetime

from pydantic import BaseModel


class MilestoneResponse(BaseModel):
    id: int
    title: str
    title_en: str | None
    description: str | None
    description_en: str | None
    event_date: date
    location: str | None
    location_en: str | None
    translation_status_en: str
    translation_source_en: str | None
    translation_model_en: str | None
    translation_updated_at: datetime | None
    category: str | None
    is_highlight: bool
    sort_order: int
    status: str
    created_at: datetime


class MilestoneCreateRequest(BaseModel):
    title: str
    title_en: str | None = None
    description: str | None = None
    description_en: str | None = None
    event_date: date
    location: str | None = None
    location_en: str | None = None
    category: str | None = None
    is_highlight: bool = False
    sort_order: int = 0
    status: str = "draft"


class MilestoneUpdateRequest(BaseModel):
    title: str | None = None
    title_en: str | None = None
    description: str | None = None
    description_en: str | None = None
    event_date: date | None = None
    location: str | None = None
    location_en: str | None = None
    category: str | None = None
    is_highlight: bool | None = None
    sort_order: int | None = None
    status: str | None = None

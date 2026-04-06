from datetime import datetime

from pydantic import BaseModel, EmailStr


class LeadCreateRequest(BaseModel):
    lead_type: str = "contact"
    source_page: str | None = None
    name: str
    phone: str | None = None
    email: EmailStr | None = None
    organization: str | None = None
    event_date: str | None = None
    event_location: str | None = None
    budget_range: str | None = None
    message: str | None = None


class LeadResponse(BaseModel):
    id: int
    lead_type: str
    source_page: str | None
    name: str
    phone: str | None
    email: EmailStr | None
    organization: str | None
    event_date: str | None
    event_location: str | None
    budget_range: str | None
    message: str | None
    admin_remark: str | None
    status: str
    handled_by: int | None
    handled_at: datetime | None
    created_at: datetime


class LeadUpdateRequest(BaseModel):
    status: str
    admin_remark: str | None = None

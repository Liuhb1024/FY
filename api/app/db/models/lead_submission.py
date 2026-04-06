from __future__ import annotations

from datetime import datetime

from sqlalchemy import BigInteger, DateTime, Enum, ForeignKey, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base, TimestampMixin
from app.db.models.admin_user import AdminUser


class LeadSubmission(Base, TimestampMixin):
    __tablename__ = "lead_submissions"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    lead_type: Mapped[str] = mapped_column(
        Enum("contact", "booking", "cooperation", "custom", name="lead_type_enum"),
        default="contact",
        nullable=False,
    )
    source_page: Mapped[str | None] = mapped_column(String(200))
    name: Mapped[str] = mapped_column(String(100), nullable=False)
    phone: Mapped[str | None] = mapped_column(String(32))
    email: Mapped[str | None] = mapped_column(String(120))
    organization: Mapped[str | None] = mapped_column(String(150))
    event_date: Mapped[str | None] = mapped_column(String(100))
    event_location: Mapped[str | None] = mapped_column(String(150))
    budget_range: Mapped[str | None] = mapped_column(String(100))
    message: Mapped[str | None] = mapped_column(Text)
    admin_remark: Mapped[str | None] = mapped_column(Text)
    status: Mapped[str] = mapped_column(
        Enum(
            "pending",
            "contacted",
            "following",
            "completed",
            "closed",
            name="lead_status_enum",
        ),
        default="pending",
        nullable=False,
    )
    handled_by: Mapped[int | None] = mapped_column(
        BigInteger, ForeignKey("admin_users.id")
    )
    handled_at: Mapped[datetime | None] = mapped_column(DateTime)

    handler: Mapped[AdminUser | None] = relationship()

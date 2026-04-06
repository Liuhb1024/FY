from __future__ import annotations

from datetime import datetime

from sqlalchemy import BigInteger, DateTime, Enum, ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base, TimestampMixin


class MediaAsset(Base, TimestampMixin):
    __tablename__ = "media_assets"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    media_type: Mapped[str] = mapped_column(
        Enum("image", "video", "audio", "document", name="media_type_enum"),
        nullable=False,
    )
    storage_provider: Mapped[str] = mapped_column(
        Enum("local", "cos", name="storage_provider_enum"),
        default="cos",
        nullable=False,
    )
    original_name: Mapped[str] = mapped_column(String(255), nullable=False)
    storage_key: Mapped[str] = mapped_column(String(500), unique=True, nullable=False)
    public_url: Mapped[str | None] = mapped_column(String(500))
    mime_type: Mapped[str] = mapped_column(String(128), nullable=False)
    ext: Mapped[str | None] = mapped_column(String(20))
    size_bytes: Mapped[int] = mapped_column(BigInteger, nullable=False, default=0)
    sha256: Mapped[str | None] = mapped_column(String(64))
    width: Mapped[int | None] = mapped_column()
    height: Mapped[int | None] = mapped_column()
    duration_seconds: Mapped[int | None] = mapped_column()
    status: Mapped[str] = mapped_column(
        Enum("uploaded", "processing", "ready", "failed", name="media_status_enum"),
        default="ready",
        nullable=False,
    )
    created_by: Mapped[int | None] = mapped_column(BigInteger, ForeignKey("admin_users.id"))
    deleted_at: Mapped[datetime | None] = mapped_column(DateTime)


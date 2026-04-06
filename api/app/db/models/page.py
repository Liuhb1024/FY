from __future__ import annotations

from datetime import datetime
from typing import Any

from sqlalchemy import (
    JSON,
    BigInteger,
    DateTime,
    Enum,
    ForeignKey,
    String,
    Text,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base, TimestampMixin


class Page(Base, TimestampMixin):
    __tablename__ = "pages"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    page_key: Mapped[str] = mapped_column(String(100), unique=True, nullable=False)
    name: Mapped[str] = mapped_column(String(150), nullable=False)
    page_type: Mapped[str] = mapped_column(
        Enum("system", "custom", "landing", "listing", "detail", name="page_type_enum"),
        default="custom",
        nullable=False,
    )
    path: Mapped[str] = mapped_column(String(255), unique=True, nullable=False)
    slug: Mapped[str | None] = mapped_column(String(255), unique=True)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    title_en: Mapped[str | None] = mapped_column(String(255))
    subtitle: Mapped[str | None] = mapped_column(String(255))
    subtitle_en: Mapped[str | None] = mapped_column(String(255))
    summary: Mapped[str | None] = mapped_column(String(500))
    summary_en: Mapped[str | None] = mapped_column(String(500))
    seo_title: Mapped[str | None] = mapped_column(String(255))
    seo_title_en: Mapped[str | None] = mapped_column(String(255))
    seo_description: Mapped[str | None] = mapped_column(String(500))
    seo_description_en: Mapped[str | None] = mapped_column(String(500))
    seo_keywords: Mapped[str | None] = mapped_column(String(255))
    seo_keywords_en: Mapped[str | None] = mapped_column(String(255))
    translation_status_en: Mapped[str] = mapped_column(String(32), nullable=False, default="not_translated")
    translation_source_en: Mapped[str | None] = mapped_column(String(32))
    translation_model_en: Mapped[str | None] = mapped_column(String(100))
    translation_updated_at: Mapped[datetime | None] = mapped_column(DateTime)
    hero_image_asset_id: Mapped[int | None] = mapped_column(BigInteger)
    status: Mapped[str] = mapped_column(
        Enum("draft", "published", "archived", name="page_status_enum"),
        default="draft",
        nullable=False,
    )
    published_at: Mapped[datetime | None] = mapped_column(DateTime)
    created_by: Mapped[int | None] = mapped_column(BigInteger)
    updated_by: Mapped[int | None] = mapped_column(BigInteger)
    deleted_at: Mapped[datetime | None] = mapped_column(DateTime)

    sections: Mapped[list[PageSection]] = relationship(
        back_populates="page", order_by="PageSection.sort_order"
    )


class PageSection(Base, TimestampMixin):
    __tablename__ = "page_sections"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    page_id: Mapped[int] = mapped_column(BigInteger, ForeignKey("pages.id"), nullable=False)
    section_key: Mapped[str] = mapped_column(String(100), nullable=False)
    section_name: Mapped[str] = mapped_column(String(150), nullable=False)
    section_type: Mapped[str] = mapped_column(
        Enum(
            "hero",
            "rich_text",
            "stats",
            "milestones",
            "article_list",
            "gallery",
            "video_list",
            "member_list",
            "lead_form",
            "cta",
            "custom",
            name="page_section_type_enum",
        ),
        default="custom",
        nullable=False,
    )
    sort_order: Mapped[int] = mapped_column(nullable=False, default=0)
    is_enabled: Mapped[bool] = mapped_column(nullable=False, default=True)
    props_json: Mapped[dict[str, Any] | None] = mapped_column(JSON)

    page: Mapped[Page] = relationship(back_populates="sections")


class NavigationItem(Base, TimestampMixin):
    __tablename__ = "navigation_items"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    parent_id: Mapped[int | None] = mapped_column(BigInteger, ForeignKey("navigation_items.id"))
    page_id: Mapped[int | None] = mapped_column(BigInteger, ForeignKey("pages.id"))
    title: Mapped[str] = mapped_column(String(100), nullable=False)
    title_en: Mapped[str | None] = mapped_column(String(100))
    nav_type: Mapped[str] = mapped_column(
        Enum("page", "external", "anchor", name="nav_type_enum"),
        default="page",
        nullable=False,
    )
    path: Mapped[str | None] = mapped_column(String(255))
    external_url: Mapped[str | None] = mapped_column(String(500))
    anchor_target: Mapped[str | None] = mapped_column(String(255))
    icon_name: Mapped[str | None] = mapped_column(String(100))
    sort_order: Mapped[int] = mapped_column(nullable=False, default=0)
    is_visible: Mapped[bool] = mapped_column(nullable=False, default=True)
    open_in_new_tab: Mapped[bool] = mapped_column(nullable=False, default=False)

    parent: Mapped[NavigationItem | None] = relationship(remote_side="NavigationItem.id")

from __future__ import annotations

from datetime import datetime

from sqlalchemy import BigInteger, DateTime, Enum, ForeignKey, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base, TimestampMixin


class ArticleCategory(Base, TimestampMixin):
    __tablename__ = "article_categories"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    parent_id: Mapped[int | None] = mapped_column(BigInteger, ForeignKey("article_categories.id"))
    name: Mapped[str] = mapped_column(String(100), nullable=False)
    name_en: Mapped[str | None] = mapped_column(String(100))
    slug: Mapped[str] = mapped_column(String(120), unique=True, nullable=False)
    description: Mapped[str | None] = mapped_column(String(255))
    sort_order: Mapped[int] = mapped_column(nullable=False, default=0)
    is_visible: Mapped[bool] = mapped_column(nullable=False, default=True)


class ArticleTag(Base, TimestampMixin):
    __tablename__ = "article_tags"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(100), unique=True, nullable=False)
    name_en: Mapped[str | None] = mapped_column(String(100))
    slug: Mapped[str] = mapped_column(String(120), unique=True, nullable=False)


class Article(Base, TimestampMixin):
    __tablename__ = "articles"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    category_id: Mapped[int | None] = mapped_column(BigInteger, ForeignKey("article_categories.id"))
    cover_asset_id: Mapped[int | None] = mapped_column(BigInteger, ForeignKey("media_assets.id"))
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    title_en: Mapped[str | None] = mapped_column(String(255))
    slug: Mapped[str] = mapped_column(String(255), unique=True, nullable=False)
    summary: Mapped[str | None] = mapped_column(String(500))
    summary_en: Mapped[str | None] = mapped_column(String(500))
    content: Mapped[str] = mapped_column(Text, nullable=False)
    content_en: Mapped[str | None] = mapped_column(Text)
    content_format: Mapped[str] = mapped_column(
        Enum("html", "markdown", name="article_content_format_enum"),
        default="html",
        nullable=False,
    )
    source_type: Mapped[str] = mapped_column(
        Enum("original", "wechat_import", "external", name="article_source_type_enum"),
        default="original",
        nullable=False,
    )
    source_url: Mapped[str | None] = mapped_column(String(500))
    author_name: Mapped[str | None] = mapped_column(String(100))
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
    status: Mapped[str] = mapped_column(
        Enum("draft", "published", "archived", name="article_status_enum"),
        default="draft",
        nullable=False,
    )
    is_featured: Mapped[bool] = mapped_column(nullable=False, default=False)
    published_at: Mapped[datetime | None] = mapped_column(DateTime)
    view_count: Mapped[int] = mapped_column(BigInteger, nullable=False, default=0)
    created_by: Mapped[int | None] = mapped_column(BigInteger, ForeignKey("admin_users.id"))
    updated_by: Mapped[int | None] = mapped_column(BigInteger, ForeignKey("admin_users.id"))
    deleted_at: Mapped[datetime | None] = mapped_column(DateTime)

    category: Mapped[ArticleCategory | None] = relationship()
    tag_relations: Mapped[list[ArticleTagRelation]] = relationship(
        back_populates="article", cascade="all, delete-orphan"
    )


class ArticleTagRelation(Base):
    __tablename__ = "article_tag_relations"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    article_id: Mapped[int] = mapped_column(BigInteger, ForeignKey("articles.id"), nullable=False)
    tag_id: Mapped[int] = mapped_column(BigInteger, ForeignKey("article_tags.id"), nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, nullable=False)

    article: Mapped[Article] = relationship(back_populates="tag_relations")
    tag: Mapped[ArticleTag] = relationship()

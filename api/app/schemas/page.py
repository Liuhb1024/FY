from datetime import datetime
from typing import Any

from pydantic import BaseModel


class PageSectionResponse(BaseModel):
    id: int
    section_key: str
    section_name: str
    section_type: str
    sort_order: int
    is_enabled: bool
    props_json: dict[str, Any] | None


class PageResponse(BaseModel):
    id: int
    page_key: str
    name: str
    page_type: str
    path: str
    slug: str | None
    title: str
    title_en: str | None
    subtitle: str | None
    subtitle_en: str | None
    summary: str | None
    summary_en: str | None
    seo_title: str | None
    seo_title_en: str | None
    seo_description: str | None
    seo_description_en: str | None
    seo_keywords: str | None
    seo_keywords_en: str | None
    translation_status_en: str
    translation_source_en: str | None
    translation_model_en: str | None
    translation_updated_at: datetime | None
    status: str
    published_at: datetime | None
    sections: list[PageSectionResponse]


class PageUpdateRequest(BaseModel):
    title: str | None = None
    title_en: str | None = None
    subtitle: str | None = None
    subtitle_en: str | None = None
    summary: str | None = None
    summary_en: str | None = None
    seo_title: str | None = None
    seo_title_en: str | None = None
    seo_description: str | None = None
    seo_description_en: str | None = None
    seo_keywords: str | None = None
    seo_keywords_en: str | None = None
    status: str | None = None


class PageSectionUpdateRequest(BaseModel):
    section_name: str | None = None
    sort_order: int | None = None
    is_enabled: bool | None = None
    props_json: dict[str, Any] | None = None


class NavigationItemResponse(BaseModel):
    id: int
    parent_id: int | None
    page_id: int | None
    title: str
    title_en: str | None
    nav_type: str
    path: str | None
    external_url: str | None
    anchor_target: str | None
    icon_name: str | None
    sort_order: int
    is_visible: bool
    open_in_new_tab: bool


class NavigationItemUpdateRequest(BaseModel):
    title: str | None = None
    title_en: str | None = None
    nav_type: str | None = None
    path: str | None = None
    external_url: str | None = None
    anchor_target: str | None = None
    icon_name: str | None = None
    sort_order: int | None = None
    is_visible: bool | None = None
    open_in_new_tab: bool | None = None

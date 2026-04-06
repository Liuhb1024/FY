from typing import Any

from pydantic import BaseModel


class SiteSettingItemResponse(BaseModel):
    id: int
    setting_group: str
    setting_key: str
    value_json: Any
    description: str | None


class SiteSettingGroupResponse(BaseModel):
    setting_group: str
    items: list[SiteSettingItemResponse]


class SiteSettingUpdateItem(BaseModel):
    setting_key: str
    value_json: Any = None
    description: str | None = None


class SiteSettingGroupUpdateRequest(BaseModel):
    items: list[SiteSettingUpdateItem]

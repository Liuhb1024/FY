from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user
from app.db.models import AdminUser, SiteSetting
from app.db.session import get_db_session
from app.schemas.site_setting import (
    SiteSettingGroupResponse,
    SiteSettingGroupUpdateRequest,
    SiteSettingItemResponse,
)

portal_router = APIRouter(prefix="/portal/site-settings", tags=["portal-site-settings"])
admin_router = APIRouter(prefix="/admin/site-settings", tags=["admin-site-settings"])


def serialize_item(item: SiteSetting) -> SiteSettingItemResponse:
    return SiteSettingItemResponse(
        id=item.id,
        setting_group=item.setting_group,
        setting_key=item.setting_key,
        value_json=item.value_json,
        description=item.description,
    )


async def load_group(session: AsyncSession, setting_group: str) -> list[SiteSetting]:
    result = await session.execute(
        select(SiteSetting)
        .where(SiteSetting.setting_group == setting_group)
        .order_by(SiteSetting.setting_key)
    )
    return result.scalars().all()


@portal_router.get("/{setting_group}", response_model=SiteSettingGroupResponse)
async def get_site_setting_group(
    setting_group: str,
    session: AsyncSession = Depends(get_db_session),
) -> SiteSettingGroupResponse:
    items = await load_group(session, setting_group)
    return SiteSettingGroupResponse(
        setting_group=setting_group,
        items=[serialize_item(item) for item in items],
    )


@admin_router.get("/{setting_group}", response_model=SiteSettingGroupResponse)
async def get_admin_site_setting_group(
    setting_group: str,
    _: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> SiteSettingGroupResponse:
    items = await load_group(session, setting_group)
    return SiteSettingGroupResponse(
        setting_group=setting_group,
        items=[serialize_item(item) for item in items],
    )


@admin_router.put("/{setting_group}", response_model=SiteSettingGroupResponse)
async def update_site_setting_group(
    setting_group: str,
    payload: SiteSettingGroupUpdateRequest,
    _: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> SiteSettingGroupResponse:
    existing_items = {
        item.setting_key: item
        for item in await load_group(session, setting_group)
    }

    for incoming in payload.items:
        current = existing_items.get(incoming.setting_key)
        if current is None:
            session.add(
                SiteSetting(
                    setting_group=setting_group,
                    setting_key=incoming.setting_key,
                    value_json=incoming.value_json,
                    description=incoming.description,
                )
            )
        else:
            current.value_json = incoming.value_json
            current.description = incoming.description

    await session.commit()
    items = await load_group(session, setting_group)
    return SiteSettingGroupResponse(
        setting_group=setting_group,
        items=[serialize_item(item) for item in items],
    )

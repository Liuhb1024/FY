from datetime import UTC, datetime
import re
from uuid import uuid4

from fastapi import APIRouter, Depends, File, Form, HTTPException, Query, UploadFile, status
from sqlalchemy import desc, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user
from app.core.cos import build_public_url, get_cos_client
from app.core.config import get_settings
from app.db.models import AdminUser, MediaAsset
from app.db.session import get_db_session
from app.schemas.media import (
    MediaAssetCreateRequest,
    MediaFileUploadResponse,
    MediaAssetResponse,
    MediaAssetUpdateRequest,
    MediaUploadPlanRequest,
    MediaUploadPlanResponse,
)

portal_router = APIRouter(prefix="/portal/media", tags=["portal-media"])
admin_router = APIRouter(prefix="/admin/media", tags=["admin-media"])

VALID_MEDIA_TYPES = {"image", "video", "audio", "document"}
VALID_STORAGE_PROVIDERS = {"local", "cos"}
VALID_MEDIA_STATUS = {"uploaded", "processing", "ready", "failed"}


def slugify_filename(value: str) -> str:
    normalized = re.sub(r"[^a-zA-Z0-9]+", "-", value).strip("-").lower()
    return normalized or "asset"


def build_upload_plan(payload: MediaUploadPlanRequest) -> MediaUploadPlanResponse:
    validate_media_payload(payload)
    settings = get_settings()
    now = datetime.now(UTC)
    key_prefix = f"media/{payload.media_type}/{now:%Y/%m}"
    original_name = payload.original_name.rsplit(".", 1)[0]
    ext = payload.ext or (payload.original_name.rsplit(".", 1)[-1] if "." in payload.original_name else "")
    ext = ext.strip(".")
    file_slug = slugify_filename(original_name)
    suffix = uuid4().hex[:10]
    filename = f"{file_slug}-{suffix}"
    if ext:
        filename = f"{filename}.{ext.lower()}"
    suggested_key = f"{key_prefix}/{filename}"

    instructions = [
        "先将素材上传到腾讯云 COS 对应路径，再回到后台登记媒体记录。",
        "上传完成后，把返回的公开地址或自定义域名地址写入 Public URL。",
        "如果后续接入直传接口，这个 suggested key 会作为默认对象路径规则。",
    ]
    if not settings.cos_is_configured:
        instructions.insert(0, "当前 API 还未配置 COS 密钥与桶信息，所以这里只生成推荐路径，不执行真实上传。")

    return MediaUploadPlanResponse(
        storage_provider="cos",
        configured=settings.cos_is_configured,
        bucket=settings.cos_bucket or None,
        region=settings.cos_region or None,
        key_prefix=key_prefix,
        suggested_key=suggested_key,
        public_url=build_public_url(settings, suggested_key),
        instructions=instructions,
    )


def validate_media_payload(
    payload: MediaAssetCreateRequest | MediaAssetUpdateRequest | MediaUploadPlanRequest,
) -> None:
    media_type = getattr(payload, "media_type", None)
    storage_provider = getattr(payload, "storage_provider", None)
    media_status = getattr(payload, "status", None)

    if media_type is not None and media_type not in VALID_MEDIA_TYPES:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Invalid media type")
    if storage_provider is not None and storage_provider not in VALID_STORAGE_PROVIDERS:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Invalid storage provider",
        )
    if media_status is not None and media_status not in VALID_MEDIA_STATUS:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Invalid media status")


def serialize_media(item: MediaAsset) -> MediaAssetResponse:
    return MediaAssetResponse(
        id=item.id,
        media_type=item.media_type,
        storage_provider=item.storage_provider,
        original_name=item.original_name,
        storage_key=item.storage_key,
        public_url=item.public_url,
        mime_type=item.mime_type,
        ext=item.ext,
        size_bytes=item.size_bytes,
        sha256=item.sha256,
        width=item.width,
        height=item.height,
        duration_seconds=item.duration_seconds,
        status=item.status,
        created_by=item.created_by,
        created_at=item.created_at,
    )


@portal_router.get("", response_model=list[MediaAssetResponse])
async def list_media(
    media_type: str | None = Query(default=None),
    session: AsyncSession = Depends(get_db_session),
) -> list[MediaAssetResponse]:
    stmt = select(MediaAsset).where(MediaAsset.status == "ready", MediaAsset.deleted_at.is_(None))
    if media_type:
        if media_type not in VALID_MEDIA_TYPES:
            raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Invalid media type")
        stmt = stmt.where(MediaAsset.media_type == media_type)
    result = await session.execute(stmt.order_by(desc(MediaAsset.id)))
    items = result.scalars().all()
    return [serialize_media(item) for item in items]


@admin_router.get("", response_model=list[MediaAssetResponse])
async def list_admin_media(
    _: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> list[MediaAssetResponse]:
    result = await session.execute(
        select(MediaAsset).where(MediaAsset.deleted_at.is_(None)).order_by(desc(MediaAsset.id))
    )
    items = result.scalars().all()
    return [serialize_media(item) for item in items]


@admin_router.post("/upload-plan", response_model=MediaUploadPlanResponse)
async def create_upload_plan(
    payload: MediaUploadPlanRequest,
    _: AdminUser = Depends(get_current_user),
) -> MediaUploadPlanResponse:
    return build_upload_plan(payload)


@admin_router.post("/upload-file", response_model=MediaFileUploadResponse)
async def upload_media_file(
    media_type: str = Form(...),
    file: UploadFile = File(...),
    _: AdminUser = Depends(get_current_user),
) -> MediaFileUploadResponse:
    settings = get_settings()
    if not settings.cos_is_configured:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="COS credentials are not configured",
        )

    if media_type not in VALID_MEDIA_TYPES:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Invalid media type")

    original_name = file.filename or f"{media_type}-{uuid4().hex[:8]}"
    ext = original_name.rsplit(".", 1)[-1] if "." in original_name else None
    mime_type = file.content_type or "application/octet-stream"
    plan = build_upload_plan(
        MediaUploadPlanRequest(
            media_type=media_type,
            original_name=original_name,
            ext=ext,
            mime_type=mime_type,
        )
    )
    content = await file.read()

    try:
        client = get_cos_client(settings)
        client.put_object(
            Bucket=settings.cos_bucket,
            Body=content,
            Key=plan.suggested_key,
            ContentType=mime_type,
        )
    except RuntimeError as exc:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail=f"COS upload failed: {exc}") from exc

    return MediaFileUploadResponse(
        storage_provider="cos",
        configured=True,
        bucket=settings.cos_bucket or None,
        region=settings.cos_region or None,
        storage_key=plan.suggested_key,
        public_url=build_public_url(settings, plan.suggested_key),
        original_name=original_name,
        mime_type=mime_type,
        ext=ext,
        size_bytes=len(content),
        status="ready",
    )


@admin_router.post("", response_model=MediaAssetResponse, status_code=status.HTTP_201_CREATED)
async def create_media(
    payload: MediaAssetCreateRequest,
    current_user: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> MediaAssetResponse:
    validate_media_payload(payload)
    asset = MediaAsset(
        media_type=payload.media_type,
        storage_provider=payload.storage_provider,
        original_name=payload.original_name,
        storage_key=payload.storage_key,
        public_url=payload.public_url,
        mime_type=payload.mime_type,
        ext=payload.ext,
        size_bytes=payload.size_bytes,
        sha256=payload.sha256,
        width=payload.width,
        height=payload.height,
        duration_seconds=payload.duration_seconds,
        status=payload.status,
        created_by=current_user.id,
    )
    session.add(asset)
    await session.commit()
    await session.refresh(asset)
    return serialize_media(asset)


@admin_router.patch("/{asset_id}", response_model=MediaAssetResponse)
async def update_media(
    asset_id: int,
    payload: MediaAssetUpdateRequest,
    _: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> MediaAssetResponse:
    validate_media_payload(payload)
    result = await session.execute(select(MediaAsset).where(MediaAsset.id == asset_id))
    asset = result.scalar_one_or_none()
    if asset is None or asset.deleted_at is not None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Media asset not found")

    for field in (
        "media_type",
        "storage_provider",
        "original_name",
        "storage_key",
        "public_url",
        "mime_type",
        "ext",
        "size_bytes",
        "sha256",
        "width",
        "height",
        "duration_seconds",
        "status",
    ):
        value = getattr(payload, field)
        if value is not None:
            setattr(asset, field, value)

    await session.commit()
    await session.refresh(asset)
    return serialize_media(asset)


@admin_router.delete("/{asset_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_media(
    asset_id: int,
    _: AdminUser = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session),
) -> None:
    result = await session.execute(select(MediaAsset).where(MediaAsset.id == asset_id))
    asset = result.scalar_one_or_none()
    if asset is None or asset.deleted_at is not None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Media asset not found")

    asset.deleted_at = datetime.utcnow()
    await session.commit()

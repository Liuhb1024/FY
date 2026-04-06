from datetime import datetime

from pydantic import BaseModel


class MediaAssetResponse(BaseModel):
    id: int
    media_type: str
    storage_provider: str
    original_name: str
    storage_key: str
    public_url: str | None
    mime_type: str
    ext: str | None
    size_bytes: int
    sha256: str | None
    width: int | None
    height: int | None
    duration_seconds: int | None
    status: str
    created_by: int | None
    created_at: datetime


class MediaAssetCreateRequest(BaseModel):
    media_type: str
    storage_provider: str = "cos"
    original_name: str
    storage_key: str
    public_url: str | None = None
    mime_type: str
    ext: str | None = None
    size_bytes: int = 0
    sha256: str | None = None
    width: int | None = None
    height: int | None = None
    duration_seconds: int | None = None
    status: str = "ready"


class MediaAssetUpdateRequest(BaseModel):
    media_type: str | None = None
    storage_provider: str | None = None
    original_name: str | None = None
    storage_key: str | None = None
    public_url: str | None = None
    mime_type: str | None = None
    ext: str | None = None
    size_bytes: int | None = None
    sha256: str | None = None
    width: int | None = None
    height: int | None = None
    duration_seconds: int | None = None
    status: str | None = None


class MediaUploadPlanRequest(BaseModel):
    media_type: str
    original_name: str
    ext: str | None = None
    mime_type: str | None = None


class MediaUploadPlanResponse(BaseModel):
    storage_provider: str
    configured: bool
    bucket: str | None
    region: str | None
    key_prefix: str
    suggested_key: str
    public_url: str | None
    instructions: list[str]


class MediaFileUploadResponse(BaseModel):
    storage_provider: str
    configured: bool
    bucket: str | None
    region: str | None
    storage_key: str
    public_url: str | None
    original_name: str
    mime_type: str
    ext: str | None
    size_bytes: int
    status: str

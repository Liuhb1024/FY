from __future__ import annotations

from app.core.config import Settings


def build_public_base_url(settings: Settings) -> str | None:
    if settings.cos_domain:
        return settings.cos_domain.rstrip("/")
    if settings.cos_bucket and settings.cos_region:
        return f"https://{settings.cos_bucket}.cos.{settings.cos_region}.myqcloud.com"
    return None


def build_public_url(settings: Settings, storage_key: str) -> str | None:
    base_url = build_public_base_url(settings)
    if not base_url:
        return None
    return f"{base_url}/{storage_key.lstrip('/')}"


def get_cos_client(settings: Settings):
    if not settings.cos_is_configured:
        raise RuntimeError("COS credentials are not configured")

    try:
        from qcloud_cos import CosConfig, CosS3Client
    except ModuleNotFoundError as exc:
        raise RuntimeError("COS SDK is not installed") from exc

    config = CosConfig(
        Region=settings.cos_region,
        SecretId=settings.cos_secret_id,
        SecretKey=settings.cos_secret_key,
        Scheme="https",
    )
    return CosS3Client(config)

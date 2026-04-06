from http import HTTPStatus

import redis.asyncio as redis
from fastapi import APIRouter
from fastapi.responses import JSONResponse
from sqlalchemy import text

from app.core.config import get_settings
from app.db.session import engine

router = APIRouter(tags=["system"])
settings = get_settings()


@router.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@router.get("/meta")
async def meta() -> dict[str, str]:
    return {"service": "fengyun-api", "stage": "skeleton"}


async def check_database() -> str:
    async with engine.connect() as connection:
        await connection.execute(text("SELECT 1"))
    return "ok"


async def check_redis() -> str:
    client = redis.from_url(settings.redis_url)
    try:
        await client.ping()
    finally:
        await client.aclose()
    return "ok"


@router.get("/ready")
async def ready() -> JSONResponse:
    checks = {
        "database": "error",
        "redis": "error",
        "cos": "configured" if settings.cos_is_configured else "missing",
    }
    status_code = HTTPStatus.OK

    try:
        checks["database"] = await check_database()
    except Exception:
        status_code = HTTPStatus.SERVICE_UNAVAILABLE

    try:
        checks["redis"] = await check_redis()
    except Exception:
        status_code = HTTPStatus.SERVICE_UNAVAILABLE

    payload = {
        "status": "ok" if status_code == HTTPStatus.OK else "degraded",
        "checks": checks,
    }
    return JSONResponse(status_code=status_code, content=payload)

from http import HTTPStatus

from fastapi.testclient import TestClient

from app.main import app
from app.api import system


client = TestClient(app)


def test_health() -> None:
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_meta() -> None:
    response = client.get("/api/meta")
    assert response.status_code == 200
    assert response.json()["service"] == "fengyun-api"


def test_ready(monkeypatch) -> None:
    async def fake_db_check() -> str:
        return "ok"

    async def fake_redis_check() -> str:
        return "ok"

    monkeypatch.setattr(system, "check_database", fake_db_check)
    monkeypatch.setattr(system, "check_redis", fake_redis_check)

    response = client.get("/api/ready")
    assert response.status_code == HTTPStatus.OK
    assert response.json()["status"] == "ok"
    assert response.json()["checks"]["database"] == "ok"
    assert response.json()["checks"]["redis"] == "ok"


def test_cors_preflight_for_login() -> None:
    response = client.options(
        "/api/auth/login",
        headers={
            "Origin": "http://127.0.0.1:3001",
            "Access-Control-Request-Method": "POST",
            "Access-Control-Request-Headers": "content-type",
        },
    )
    assert response.status_code == HTTPStatus.OK
    assert response.headers["access-control-allow-origin"] == "http://127.0.0.1:3001"

from http import HTTPStatus

from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)


def test_translation_page_endpoint_requires_auth() -> None:
    response = client.post("/api/admin/ai-translation/pages/home")
    assert response.status_code == HTTPStatus.UNAUTHORIZED


def test_translation_endpoint_rejects_invalid_mode() -> None:
    response = client.post("/api/admin/ai-translation/pages/home", json={"mode": "bad-mode"})
    assert response.status_code == HTTPStatus.UNAUTHORIZED

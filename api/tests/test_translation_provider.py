import asyncio

from app.services.translation.glm_provider import GLMTranslationProvider
from app.services.translation.provider import TranslationRateLimitError
from app.services.translation.types import TranslationRequest


class DummyResponse:
    def __init__(self, payload: dict):
        self._payload = payload
        self.status_code = 200

    def raise_for_status(self):
        return None

    def json(self):
        return self._payload


class DummyClient:
    def __init__(self):
        self.last_request = None

    async def post(self, url, json, headers, timeout):
        self.last_request = {
            "url": url,
            "json": json,
            "headers": headers,
            "timeout": timeout,
        }
        return DummyResponse(
            {
                "choices": [
                    {
                        "message": {
                            "content": "English draft",
                        }
                    }
                ]
            }
        )


def test_glm_provider_translates_text():
    client = DummyClient()
    provider = GLMTranslationProvider(
        api_key="test-key",
        base_url="https://open.bigmodel.cn/api/paas/v4",
        model="glm-4.7-flash",
        client=client,
    )

    result = asyncio.run(
        provider.translate(
            TranslationRequest(
                system_prompt="translate",
                user_prompt="你好",
                source_locale="zh-CN",
                target_locale="en",
            )
        )
    )

    assert result.text == "English draft"
    assert result.model == "glm-4.7-flash"
    assert client.last_request is not None
    assert client.last_request["url"].endswith("/chat/completions")
    assert client.last_request["headers"]["Authorization"] == "Bearer test-key"


def test_glm_provider_surfaces_rate_limit_errors():
    class RateLimitClient:
        async def post(self, url, json, headers, timeout):
            return DummyResponse({"error": {"code": "1302", "message": "您的账户已达到速率限制，请您控制请求频率"}})

    provider = GLMTranslationProvider(
        api_key="test-key",
        base_url="https://open.bigmodel.cn/api/paas/v4",
        model="glm-4.7-flash",
        client=RateLimitClient(),
    )

    try:
        asyncio.run(
            provider.translate(
                TranslationRequest(
                    system_prompt="translate",
                    user_prompt="你好",
                    source_locale="zh-CN",
                    target_locale="en",
                )
            )
        )
    except TranslationRateLimitError as exc:
        assert "速率限制" in str(exc)
    else:
        raise AssertionError("Expected TranslationRateLimitError")

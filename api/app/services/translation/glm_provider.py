import httpx

from app.services.translation.provider import TranslationProviderError, TranslationRateLimitError
from app.services.translation.types import TranslationRequest, TranslationResult


class GLMTranslationProvider:
    def __init__(
        self,
        api_key: str,
        base_url: str,
        model: str,
        client: httpx.AsyncClient | None = None,
    ) -> None:
        self.api_key = api_key
        self.base_url = base_url.rstrip("/")
        self.model = model
        self.client = client

    async def _post(self, client: httpx.AsyncClient, request: TranslationRequest) -> httpx.Response:
        return await client.post(
            f"{self.base_url}/chat/completions",
            json={
                "model": self.model,
                "messages": [
                    {"role": "system", "content": request.system_prompt},
                    {"role": "user", "content": request.user_prompt},
                ],
            },
            headers={
                "Authorization": f"Bearer {self.api_key}",
            },
            timeout=60,
        )

    async def translate(self, request: TranslationRequest) -> TranslationResult:
        try:
            if self.client is not None:
                response = await self._post(self.client, request)
            else:
                async with httpx.AsyncClient(trust_env=False) as client:
                    response = await self._post(client, request)
        except httpx.TimeoutException as exc:
            raise TranslationProviderError("GLM translation timed out") from exc
        except httpx.HTTPError as exc:
            raise TranslationProviderError("GLM translation request failed") from exc

        payload = response.json()
        error = payload.get("error")
        if isinstance(error, dict):
            message = str(error.get("message") or "GLM translation failed")
            code = str(error.get("code") or "")
            if code == "1302" or "速率限制" in message or "rate limit" in message.lower():
                raise TranslationRateLimitError(message)
            raise TranslationProviderError(message)

        response.raise_for_status()
        text = payload["choices"][0]["message"]["content"].strip()
        return TranslationResult(text=text, model=self.model)

from typing import Protocol

from app.services.translation.types import TranslationRequest, TranslationResult


class TranslationProviderError(Exception):
    pass


class TranslationRateLimitError(TranslationProviderError):
    pass


class TranslationProvider(Protocol):
    async def translate(self, request: TranslationRequest) -> TranslationResult: ...

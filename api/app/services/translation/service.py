import json
from datetime import UTC, datetime

from app.services.translation.adapters import (
    ARTICLE_FIELDS,
    MILESTONE_FIELDS,
    PAGE_FIELDS,
    apply_section_translations,
    collect_section_strings,
    collect_translatable_fields,
)
from app.services.translation.prompts import (
    build_batch_translation_user_prompt,
    build_translation_system_prompt,
)
from app.services.translation.types import TranslationRequest


class TranslationService:
    def __init__(self, provider) -> None:
        self.provider = provider

    def _parse_batch_response(self, response_text: str, expected_keys: set[str]) -> dict[str, str]:
        normalized = response_text.strip()
        if normalized.startswith("```"):
            normalized = normalized.strip("`")
            if normalized.startswith("json"):
                normalized = normalized[4:].lstrip()

        parsed = json.loads(normalized)
        if not isinstance(parsed, dict):
            raise ValueError("Translation response must be a JSON object")

        translated: dict[str, str] = {}
        for key in expected_keys:
            value = parsed.get(key)
            if not isinstance(value, str) or not value.strip():
                raise ValueError(f"Translation response is missing key: {key}")
            translated[key] = value.strip()
        return translated

    async def _translate_field_map(self, source: dict[str, str]) -> tuple[dict[str, str], str | None]:
        if not source:
            return {}, None

        request = TranslationRequest(
            system_prompt=build_translation_system_prompt(),
            user_prompt=build_batch_translation_user_prompt(source),
            source_locale="zh-CN",
            target_locale="en",
        )
        result = await self.provider.translate(request)
        translated = self._parse_batch_response(result.text, set(source))
        return {f"{field}_en": value for field, value in translated.items()}, result.model

    async def translate_page_payload(self, payload: dict) -> dict:
        source = collect_translatable_fields(payload, PAGE_FIELDS)
        translated, last_model = await self._translate_field_map(source)
        translated["translation_status_en"] = "machine_draft"
        translated["translation_source_en"] = "machine"
        translated["translation_model_en"] = last_model
        translated["translation_updated_at"] = datetime.now(UTC)
        return translated

    async def translate_article_payload(self, payload: dict) -> dict:
        source = collect_translatable_fields(payload, ARTICLE_FIELDS)
        translated, last_model = await self._translate_field_map(source)
        translated["translation_status_en"] = "machine_draft"
        translated["translation_source_en"] = "machine"
        translated["translation_model_en"] = last_model
        translated["translation_updated_at"] = datetime.now(UTC)
        return translated

    async def translate_milestone_payload(self, payload: dict) -> dict:
        source = collect_translatable_fields(payload, MILESTONE_FIELDS)
        translated, last_model = await self._translate_field_map(source)
        translated["translation_status_en"] = "machine_draft"
        translated["translation_source_en"] = "machine"
        translated["translation_model_en"] = last_model
        translated["translation_updated_at"] = datetime.now(UTC)
        return translated

    async def translate_section_props(self, props_json: dict | None) -> dict:
        source = collect_section_strings(props_json)
        translated: dict = {}
        if not source:
            return props_json or {}

        field_map, _ = await self._translate_field_map(source)
        for key, value in field_map.items():
            translated[key[:-3]] = value
        return apply_section_translations(props_json, translated)

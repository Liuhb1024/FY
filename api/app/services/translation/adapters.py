from copy import deepcopy
from typing import Any


PAGE_FIELDS = ("title", "subtitle", "summary", "seo_title", "seo_description", "seo_keywords")
ARTICLE_FIELDS = ("title", "summary", "content", "seo_title", "seo_description", "seo_keywords")
MILESTONE_FIELDS = ("title", "description", "location")
SECTION_STRING_KEY_SUFFIX_BLACKLIST = (
    "_en",
    "_href",
    "_url",
    "_key",
    "_id",
)
SECTION_STRING_KEY_EXACT_BLACKLIST = {
    "slug",
    "path",
    "imageUrl",
    "publicUrl",
    "storage_key",
    "anchor_target",
}


def collect_translatable_fields(payload: dict[str, Any], fields: tuple[str, ...]) -> dict[str, str]:
    collected: dict[str, str] = {}
    for field in fields:
        value = payload.get(field)
        if isinstance(value, str) and value.strip():
            collected[field] = value.strip()
    return collected


def _is_translatable_string_key(key: str) -> bool:
    if key in SECTION_STRING_KEY_EXACT_BLACKLIST:
        return False
    return not any(key.endswith(suffix) for suffix in SECTION_STRING_KEY_SUFFIX_BLACKLIST)


def collect_section_strings(props_json: dict[str, Any] | None) -> dict[str, str]:
    props = props_json or {}
    strings: dict[str, str] = {}

    for key, value in props.items():
        if isinstance(value, str) and value.strip() and _is_translatable_string_key(key):
            strings[key] = value.strip()

    return strings


def apply_section_translations(props_json: dict[str, Any] | None, translated: dict[str, str]) -> dict[str, Any]:
    props = deepcopy(props_json or {})

    for key, value in translated.items():
        props[f"{key}_en"] = value

    return props

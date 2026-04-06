from datetime import UTC, datetime


def mark_translation_stale_if_needed(entity: dict, changed_fields: set[str]) -> dict:
    if not changed_fields:
        return {}

    if entity.get("translation_status_en") != "reviewed":
        return {}

    if entity.get("translation_source_en") != "manual":
        return {}

    return {
        "translation_status_en": "stale",
        "translation_updated_at": datetime.now(UTC),
    }


def mark_manual_translation_updated() -> dict:
    return {
        "translation_status_en": "reviewed",
        "translation_source_en": "manual",
        "translation_model_en": None,
        "translation_updated_at": datetime.now(UTC),
    }

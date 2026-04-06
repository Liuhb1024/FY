from app.services.translation.state import mark_translation_stale_if_needed


def test_manual_english_becomes_stale_after_chinese_update() -> None:
    entity = {
        "translation_status_en": "reviewed",
        "translation_source_en": "manual",
    }

    changed = {"title"}

    updated = mark_translation_stale_if_needed(entity, changed)

    assert updated["translation_status_en"] == "stale"


def test_machine_draft_is_not_marked_stale_on_chinese_update() -> None:
    entity = {
        "translation_status_en": "machine_draft",
        "translation_source_en": "machine",
    }

    updated = mark_translation_stale_if_needed(entity, {"title"})

    assert updated == {}

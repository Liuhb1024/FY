from app.api.pages import ensure_page_structure_defaults
from app.db.models.page import Page, PageSection


def create_home_page() -> Page:
    return Page(
        id=1,
        page_key="home",
        name="首页",
        page_type="custom",
        path="/",
        slug=None,
        title="首页",
        title_en=None,
        subtitle=None,
        subtitle_en=None,
        summary=None,
        summary_en=None,
        seo_title=None,
        seo_title_en=None,
        seo_description=None,
        seo_description_en=None,
        seo_keywords=None,
        seo_keywords_en=None,
        translation_status_en="not_translated",
        translation_source_en=None,
        translation_model_en=None,
        translation_updated_at=None,
        hero_image_asset_id=None,
        status="published",
        published_at=None,
        created_by=None,
        updated_by=None,
        deleted_at=None,
        sections=[
            PageSection(
                id=11,
                page_id=1,
                section_key="hero",
                section_name="Hero 首屏",
                section_type="hero",
                sort_order=10,
                is_enabled=True,
                props_json={},
            )
        ],
    )


def test_ensure_page_structure_defaults_adds_home_hero_visual_stage_once() -> None:
    page = create_home_page()

    changed = ensure_page_structure_defaults(page)

    assert changed is True
    assert [section.section_key for section in page.sections] == ["hero", "hero-visual-stage"]

    visual_stage = next(section for section in page.sections if section.section_key == "hero-visual-stage")
    assert visual_stage.section_name == "Hero 视觉舞台"
    assert visual_stage.section_type == "custom"
    assert visual_stage.props_json is not None
    assert visual_stage.props_json["autoplay"] is False
    assert len(visual_stage.props_json["items"]) == 1
    assert len(visual_stage.props_json["trust_signals"]) == 3


def test_ensure_page_structure_defaults_does_not_duplicate_existing_section() -> None:
    page = create_home_page()
    ensure_page_structure_defaults(page)

    changed = ensure_page_structure_defaults(page)

    assert changed is False
    assert [section.section_key for section in page.sections].count("hero-visual-stage") == 1

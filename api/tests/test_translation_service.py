import asyncio
import json

from app.services.translation.service import TranslationService


class StubProvider:
    def __init__(self):
        self.calls = 0

    async def translate(self, request):
        self.calls += 1
        return type(
            "Result",
            (),
            {
                "text": json.dumps(
                    {
                        "title": "Translated title",
                        "summary": "Translated summary",
                        "seo_title": "Translated seo title",
                    },
                    ensure_ascii=False,
                ),
                "model": "glm-4.7-flash",
            },
        )()


def test_service_maps_page_fields_to_english_patch():
    provider = StubProvider()
    service = TranslationService(provider=provider)

    patch = asyncio.run(
        service.translate_page_payload(
            {
                "title": "关于我们",
                "summary": "介绍团队",
                "seo_title": "关于我们",
            }
        )
    )

    assert patch["title_en"] == "Translated title"
    assert patch["summary_en"] == "Translated summary"
    assert patch["seo_title_en"] == "Translated seo title"
    assert patch["translation_status_en"] == "machine_draft"
    assert patch["translation_source_en"] == "machine"
    assert patch["translation_model_en"] == "glm-4.7-flash"
    assert provider.calls == 1

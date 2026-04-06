# Portal AI Translation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 为 FY 门户后台增加模块化的 GLM 英文草稿生成功能，支持页面、section、文章和里程碑一键翻译到现有 `*_en` 字段。

**Architecture:** 后端新增独立的 translation provider/service/adapter 层与 admin translation API，后台通过显式按钮触发翻译动作，门户继续只读取数据库英文字段。中文内容保存链路保持原样，翻译能力作为可替换模块挂在内容系统旁边，而不是耦合在每个保存接口里。

**Tech Stack:** FastAPI, Pydantic Settings, pytest, React 19, Ant Design Pro, TypeScript

## Current Status

- [x] 已完成模块化翻译后端：`provider / service / adapters / admin translation API`
- [x] 已完成后台入口：页面、模块、文章、里程碑均可触发“生成英文草稿 / 重新翻译”
- [x] 已完成翻译状态字段接入：`translation_status_en / translation_source_en / translation_model_en / translation_updated_at`
- [x] 已完成后端测试与编译验证
- [x] 已完成 `admin` 与 `web` 的构建验证
- [x] 已完成后台页面静态审核与翻译按钮链路排查
- [ ] 待用户提供可用 GLM 额度或新 key 后，再补最后一轮“真实成功翻译写库”的浏览器验收

## Latest Verification Notes

- `api`: `pytest tests/test_health.py tests/test_translation_provider.py tests/test_translation_service.py tests/test_translation_api.py tests/test_translation_state.py -q` 通过
- `api`: `python -m compileall app` 通过
- `admin`: `npm run build` 通过
- `web`: `npm run build` 通过
- 本地翻译接口 `POST /api/admin/ai-translation/page-sections/1` 现在会在 GLM 限流时返回 `429 Too Many Requests`，不再出现之前的挂起或 `500`
- 后台模块按钮的英文草稿判定已修正，已有英文内容时会显示“重新翻译英文”
- 2026-03-28 晚间已切换到 `glm-4-flashx-250414`，最小 live 请求成功返回 `200`
- 使用新模型后，服务层可真实生成英文字段，例如 `headline_en: "Drumbeats Illuminate the Contemporary Stage"`
- 本地翻译接口 `POST /api/admin/ai-translation/page-sections/1` 已成功返回更新后的 section JSON，说明后台翻译主链路已打通

---

### Task 1: Add backend translation settings and provider primitives

**Files:**
- Modify: `api/app/core/config.py`
- Create: `api/app/services/translation/types.py`
- Create: `api/app/services/translation/provider.py`
- Create: `api/app/services/translation/glm_provider.py`
- Test: `api/tests/test_translation_provider.py`

- [ ] **Step 1: Write the failing provider test**

```python
from app.services.translation.types import TranslationRequest
from app.services.translation.glm_provider import GLMTranslationProvider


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
                            "content": "English draft"
                        }
                    }
                ]
            }
        )


async def test_glm_provider_translates_text():
    provider = GLMTranslationProvider(
        api_key="test-key",
        base_url="https://open.bigmodel.cn/api/paas/v4",
        model="glm-4-flashx-250414",
        client=DummyClient(),
    )

    result = await provider.translate(
        TranslationRequest(
            system_prompt="translate",
            user_prompt="你好",
            source_locale="zh-CN",
            target_locale="en",
        )
    )

    assert result.text == "English draft"
    assert result.model == "glm-4-flashx-250414"
```

- [ ] **Step 2: Run the test and verify it fails**

Run: `cd /Users/huabi/code/FY/FY/api && .venv/bin/pytest tests/test_translation_provider.py -q`
Expected: FAIL with import errors for missing translation modules

- [ ] **Step 3: Add minimal settings and provider implementation**

```python
# api/app/core/config.py
    translation_provider: str = "disabled"
    glm_api_key: str = ""
    glm_base_url: str = "https://open.bigmodel.cn/api/paas/v4"
    glm_translation_model: str = "glm-4-flashx-250414"
```

```python
# api/app/services/translation/types.py
from pydantic import BaseModel


class TranslationRequest(BaseModel):
    system_prompt: str
    user_prompt: str
    source_locale: str
    target_locale: str


class TranslationResult(BaseModel):
    text: str
    model: str
```

```python
# api/app/services/translation/provider.py
from typing import Protocol
from app.services.translation.types import TranslationRequest, TranslationResult


class TranslationProvider(Protocol):
    async def translate(self, request: TranslationRequest) -> TranslationResult: ...
```

```python
# api/app/services/translation/glm_provider.py
import httpx

from app.services.translation.types import TranslationRequest, TranslationResult


class GLMTranslationProvider:
    def __init__(self, api_key: str, base_url: str, model: str, client: httpx.AsyncClient | None = None):
        self.api_key = api_key
        self.base_url = base_url.rstrip("/")
        self.model = model
        self.client = client or httpx.AsyncClient()

    async def translate(self, request: TranslationRequest) -> TranslationResult:
        response = await self.client.post(
            f"{self.base_url}/chat/completions",
            json={
                "model": self.model,
                "messages": [
                    {"role": "system", "content": request.system_prompt},
                    {"role": "user", "content": request.user_prompt},
                ],
            },
            headers={"Authorization": f"Bearer {self.api_key}"},
            timeout=60,
        )
        response.raise_for_status()
        payload = response.json()
        text = payload["choices"][0]["message"]["content"].strip()
        return TranslationResult(text=text, model=self.model)
```

- [ ] **Step 4: Re-run the provider test**

Run: `cd /Users/huabi/code/FY/FY/api && .venv/bin/pytest tests/test_translation_provider.py -q`
Expected: PASS

### Task 2: Add translation adapters and orchestration service

**Files:**
- Create: `api/app/services/translation/prompts.py`
- Create: `api/app/services/translation/glossary.py`
- Create: `api/app/services/translation/adapters.py`
- Create: `api/app/services/translation/service.py`
- Test: `api/tests/test_translation_service.py`

- [ ] **Step 1: Write the failing service test**

```python
import pytest

from app.services.translation.service import TranslationService


class StubProvider:
    async def translate(self, request):
        return type("Result", (), {"text": "Translated", "model": "glm-4-flashx-250414"})()


@pytest.mark.asyncio
async def test_service_maps_page_fields_to_english_patch():
    service = TranslationService(provider=StubProvider())

    patch = await service.translate_page_payload(
        {
            "title": "关于我们",
            "summary": "介绍团队",
            "seo_title": "关于我们",
        }
    )

    assert "title_en" in patch
    assert "summary_en" in patch
    assert patch["translation_status_en"] == "machine_draft"
```

- [ ] **Step 2: Run the service test and verify it fails**

Run: `cd /Users/huabi/code/FY/FY/api && .venv/bin/pytest tests/test_translation_service.py -q`
Expected: FAIL because service/adapters do not exist

- [ ] **Step 3: Implement prompts, glossary, adapters, and service**

```python
# api/app/services/translation/glossary.py
GLOSSARY = {
    "风云英歌队": "Fengyun Yingge Team",
    "英歌": "Yingge",
    "潮汕": "Chaoshan",
}
```

```python
# api/app/services/translation/prompts.py
def build_translation_system_prompt() -> str:
    return (
        "You translate Simplified Chinese website content into concise, natural English. "
        "Do not invent facts. Preserve HTML structure. Apply the supplied glossary consistently."
    )
```

```python
# api/app/services/translation/adapters.py
PAGE_FIELDS = ("title", "subtitle", "summary", "seo_title", "seo_description", "seo_keywords")
ARTICLE_FIELDS = ("title", "summary", "content", "seo_title", "seo_description", "seo_keywords")
MILESTONE_FIELDS = ("title", "description", "location")


def build_bilingual_patch(fields, source):
    patch = {}
    for field in fields:
        value = source.get(field)
        if isinstance(value, str) and value.strip():
            patch[field] = value
    return patch
```

```python
# api/app/services/translation/service.py
from datetime import datetime, UTC

from app.services.translation.glossary import GLOSSARY
from app.services.translation.prompts import build_translation_system_prompt
from app.services.translation.types import TranslationRequest


class TranslationService:
    def __init__(self, provider):
        self.provider = provider

    async def _translate_value(self, value: str) -> str:
        glossary_lines = "\n".join(f"{k} => {v}" for k, v in GLOSSARY.items())
        request = TranslationRequest(
            system_prompt=build_translation_system_prompt(),
            user_prompt=f"Glossary:\n{glossary_lines}\n\nTranslate:\n{value}",
            source_locale="zh-CN",
            target_locale="en",
        )
        result = await self.provider.translate(request)
        return result.text

    async def translate_page_payload(self, payload: dict) -> dict:
        translated = {}
        for field in ("title", "subtitle", "summary", "seo_title", "seo_description", "seo_keywords"):
            value = payload.get(field)
            if isinstance(value, str) and value.strip():
                translated[f"{field}_en"] = await self._translate_value(value)
        translated["translation_status_en"] = "machine_draft"
        translated["translation_source_en"] = "machine"
        translated["translation_updated_at"] = datetime.now(UTC)
        return translated
```

- [ ] **Step 4: Re-run the service test**

Run: `cd /Users/huabi/code/FY/FY/api && .venv/bin/pytest tests/test_translation_service.py -q`
Expected: PASS

### Task 3: Add translation status fields and admin translation endpoints

**Files:**
- Modify: `api/app/db/models/page.py`
- Modify: `api/app/db/models/article.py`
- Modify: `api/app/db/models/milestone.py`
- Modify: `api/app/schemas/page.py`
- Modify: `api/app/schemas/article.py`
- Modify: `api/app/schemas/milestone.py`
- Create: `api/app/schemas/translation.py`
- Create: `api/app/api/translation.py`
- Modify: `api/app/api/router.py`
- Create: `infra/sql/021_portal_translation_status_fields.sql`
- Test: `api/tests/test_translation_api.py`

- [ ] **Step 1: Write the failing API test**

```python
from httpx import AsyncClient


async def test_translation_endpoint_requires_auth(async_client: AsyncClient):
    response = await async_client.post("/api/admin/ai-translation/pages/home")
    assert response.status_code == 401
```

- [ ] **Step 2: Run the API test and verify it fails**

Run: `cd /Users/huabi/code/FY/FY/api && .venv/bin/pytest tests/test_translation_api.py -q`
Expected: FAIL because translation router does not exist

- [ ] **Step 3: Add status/source fields and translation router**

```sql
ALTER TABLE `pages`
  ADD COLUMN `translation_status_en` VARCHAR(32) DEFAULT 'not_translated' AFTER `seo_keywords_en`,
  ADD COLUMN `translation_source_en` VARCHAR(32) DEFAULT NULL AFTER `translation_status_en`,
  ADD COLUMN `translation_updated_at` DATETIME DEFAULT NULL AFTER `translation_source_en`;

ALTER TABLE `articles`
  ADD COLUMN `translation_status_en` VARCHAR(32) DEFAULT 'not_translated' AFTER `seo_keywords_en`,
  ADD COLUMN `translation_source_en` VARCHAR(32) DEFAULT NULL AFTER `translation_status_en`,
  ADD COLUMN `translation_updated_at` DATETIME DEFAULT NULL AFTER `translation_source_en`;

ALTER TABLE `milestones`
  ADD COLUMN `translation_status_en` VARCHAR(32) DEFAULT 'not_translated' AFTER `location_en`,
  ADD COLUMN `translation_source_en` VARCHAR(32) DEFAULT NULL AFTER `translation_status_en`,
  ADD COLUMN `translation_updated_at` DATETIME DEFAULT NULL AFTER `translation_source_en`;
```

```python
# api/app/api/translation.py
admin_router = APIRouter(prefix="/admin/ai-translation", tags=["admin-ai-translation"])


@admin_router.post("/pages/{page_key}")
async def translate_page(...):
    ...


@admin_router.post("/page-sections/{section_id}")
async def translate_page_section(...):
    ...


@admin_router.post("/articles/{article_id}")
async def translate_article(...):
    ...


@admin_router.post("/milestones/{milestone_id}")
async def translate_milestone(...):
    ...
```

- [ ] **Step 4: Re-run translation API tests**

Run: `cd /Users/huabi/code/FY/FY/api && .venv/bin/pytest tests/test_translation_api.py -q`
Expected: PASS

### Task 4: Mark manual edits stale and keep content save flows compatible

**Files:**
- Modify: `api/app/api/pages.py`
- Modify: `api/app/api/articles.py`
- Modify: `api/app/api/milestones.py`
- Test: `api/tests/test_translation_stale_marking.py`

- [ ] **Step 1: Write the failing stale-marking test**

```python
def test_manual_english_becomes_stale_after_chinese_update():
    payload = {"title": "新的中文标题"}
    existing = {
        "title_en": "Reviewed English",
        "translation_status_en": "reviewed",
        "translation_source_en": "manual",
    }
    updated = mark_translation_stale(existing, payload)
    assert updated["translation_status_en"] == "stale"
```

- [ ] **Step 2: Run the test and verify it fails**

Run: `cd /Users/huabi/code/FY/FY/api && .venv/bin/pytest tests/test_translation_stale_marking.py -q`
Expected: FAIL because stale helper does not exist

- [ ] **Step 3: Add minimal stale-marking helper and call it from update routes**

```python
TRANSLATABLE_PAGE_FIELDS = {"title", "subtitle", "summary", "seo_title", "seo_description", "seo_keywords"}


def should_mark_stale(existing_status: str | None, existing_source: str | None, changed_fields: set[str]) -> bool:
    return bool(changed_fields) and existing_status == "reviewed" and existing_source == "manual"
```

- [ ] **Step 4: Re-run stale-marking test**

Run: `cd /Users/huabi/code/FY/FY/api && .venv/bin/pytest tests/test_translation_stale_marking.py -q`
Expected: PASS

### Task 5: Add admin UI actions for generating English drafts

**Files:**
- Modify: `admin/src/lib/types.ts`
- Modify: `admin/src/hooks/useAdminContentActions.ts`
- Modify: `admin/src/components/PortalPageEditor.tsx`
- Modify: `admin/src/components/ArticlesTab.tsx`
- Modify: `admin/src/components/MilestonesTab.tsx`

- [ ] **Step 1: Add admin-side translation metadata to shared types**

```ts
translation_status_en: string | null;
translation_source_en: string | null;
translation_updated_at: string | null;
```

- [ ] **Step 2: Add API actions for generate/regenerate**

```ts
async function translatePage(pageKey: string, mode: "generate" | "regenerate") {
  return request<PageItem>(`/api/admin/ai-translation/pages/${pageKey}`, token, {
    method: "POST",
    body: JSON.stringify({ mode }),
  });
}
```

- [ ] **Step 3: Add translation buttons to portal page, section, article, and milestone editors**

```tsx
<Button onClick={() => translatePage(currentPage.page_key, "generate")}>
  生成英文草稿
</Button>
```

- [ ] **Step 4: Rebuild the admin app**

Run: `cd /Users/huabi/code/FY/FY/admin && npm run build`
Expected: exit code `0`

### Task 6: Verify the end-to-end translation workflow

**Files:**
- Verify only

- [ ] **Step 1: Run backend tests**

Run: `cd /Users/huabi/code/FY/FY/api && .venv/bin/pytest tests/test_translation_provider.py tests/test_translation_service.py tests/test_translation_api.py tests/test_translation_stale_marking.py -q`
Expected: PASS

- [ ] **Step 2: Run frontend builds**

Run: `cd /Users/huabi/code/FY/FY/web && npm run build`
Expected: exit code `0`

Run: `cd /Users/huabi/code/FY/FY/admin && npm run build`
Expected: exit code `0`

- [ ] **Step 3: Browser-review the workflow**

Check:

- admin 页面编辑器可触发“生成英文草稿”
- 英文草稿生成后后台表单显示英文内容
- 门户对应英文页刷新后看到新文案
- 中文页内容不受影响

- [ ] **Step 4: Record progress in this plan**

Update the checkboxes and write a short verification summary at the end of the file.

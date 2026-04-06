from pydantic import BaseModel


class TranslationRunRequest(BaseModel):
    mode: str = "generate"


class TranslationRunResponse(BaseModel):
    ok: bool
    entity_type: str
    entity_id: str

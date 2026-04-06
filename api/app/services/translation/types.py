from pydantic import BaseModel


class TranslationRequest(BaseModel):
    system_prompt: str
    user_prompt: str
    source_locale: str
    target_locale: str


class TranslationResult(BaseModel):
    text: str
    model: str

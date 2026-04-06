from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_env: str = "development"
    app_name: str = "Fengyun API"
    app_host: str = "0.0.0.0"
    app_port: int = 8000

    db_host: str = "127.0.0.1"
    db_port: int = 3306
    db_name: str = "fengyun"
    db_user: str = "root"
    db_password: str = "123456"

    redis_url: str = "redis://127.0.0.1:6380/0"

    jwt_secret: str = "change-me"
    jwt_expire_minutes: int = 1440

    cos_secret_id: str = ""
    cos_secret_key: str = ""
    cos_region: str = ""
    cos_bucket: str = ""
    cos_domain: str = ""

    translation_provider: str = "disabled"
    glm_api_key: str = ""
    glm_base_url: str = "https://open.bigmodel.cn/api/paas/v4"
    glm_translation_model: str = "glm-4-flashx-250414"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
    )

    @property
    def database_url(self) -> str:
        return (
            f"mysql+aiomysql://{self.db_user}:{self.db_password}"
            f"@{self.db_host}:{self.db_port}/{self.db_name}?charset=utf8mb4"
        )

    @property
    def cos_is_configured(self) -> bool:
        return all(
            [
                self.cos_secret_id,
                self.cos_secret_key,
                self.cos_region,
                self.cos_bucket,
            ]
        )


@lru_cache
def get_settings() -> Settings:
    return Settings()

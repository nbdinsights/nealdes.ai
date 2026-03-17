from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    database_url: str = "postgresql+asyncpg://localhost/nealdes"
    resend_api_key: Optional[str] = None
    admin_token: str = "changeme"
    contact_rate_limit_per_hour: int = 3
    allowed_origins: str = "*"
    port: int = 8000

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str
    redis_url: str
    secret_key: str
    zap_api_key: str
    mobsf_api_key: str

    class Config:
        env_file = ".env"


settings = Settings()

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    PROJECT_NAME: str = "Inventario API"
    API_V1_STR: str = "/api/v1"
    DATABASE_URL: str = "mysql+asyncmy://root:password@localhost:3306/inventario_db"
    JWT_SECRET_KEY: str = "cambia-este-secreto"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")


settings = Settings()

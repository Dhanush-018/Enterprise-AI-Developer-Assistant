from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    # Application
    APP_NAME: str
    APP_VERSION: str

    # Database
    DATABASE_URL: str

    # Authentication
    SECRET_KEY: str
    ALGORITHM: str
    ACCESS_TOKEN_EXPIRE_MINUTES: int

    # AI
    OPENAI_API_KEY: str = ""

    # Vector Database
    CHROMA_DB_PATH: str
    OPENAI_API_KEY: str
    GEMINI_API_KEY: str

    class Config:
        env_file = ".env"


settings = Settings()
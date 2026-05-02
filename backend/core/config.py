from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "GlobalTrade Simulator"
    MONGODB_URL: str = "mongodb://localhost:27017"
    DATABASE_NAME: str = "globaltrade"
    SECRET_KEY: str = "your-secret-key-for-jwt-keep-it-secret"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7 # 1 week

    class Config:
        env_file = ".env"

settings = Settings()

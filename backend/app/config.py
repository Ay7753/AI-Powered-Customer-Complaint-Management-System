import os


class Settings:
    PROJECT_NAME = os.getenv("PROJECT_NAME", "Pharma CCMS")
    DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./ccms.db")
    GROQ_API_KEY = os.getenv("GROQ_API_KEY", "")
    # include common dev ports (Vite default 5173 and fallback 5174)
    ALLOWED_ORIGINS = [origin.strip() for origin in os.getenv("ALLOWED_ORIGINS", "http://localhost:5173,http://localhost:5174").split(",") if origin.strip()]


settings = Settings()

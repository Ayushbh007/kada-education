from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path

from dotenv import load_dotenv

# Load backend/.env if present
BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")


def _normalize_database_url(url: str) -> str:
    """Normalize Postgres URLs to SQLAlchemy 2 + psycopg3 format."""
    if url.startswith("postgres://"):
        return "postgresql+psycopg://" + url[len("postgres://") :]
    if url.startswith("postgresql://"):
        return "postgresql+psycopg://" + url[len("postgresql://") :]
    return url


def _parse_cors_origins(raw: str) -> list[str]:
    return [origin.strip() for origin in raw.split(",") if origin.strip()]


@dataclass(frozen=True)
class Settings:
    database_url: str
    jwt_secret: str
    jwt_expire_hours: int
    frontend_url: str
    cors_origins: list[str]
    reset_token_expire_minutes: int
    email_from: str
    resend_api_key: str
    smtp_host: str
    smtp_port: int
    smtp_user: str
    smtp_password: str


settings = Settings(
    database_url=_normalize_database_url(
        os.getenv("DATABASE_URL", "sqlite:///./kada_auth.db")
    ),
    jwt_secret=os.getenv("JWT_SECRET", "dev-only-change-me-in-production"),
    jwt_expire_hours=int(os.getenv("JWT_EXPIRE_HOURS", "168")),
    frontend_url=os.getenv("FRONTEND_URL", "http://localhost:5173").rstrip("/"),
    cors_origins=_parse_cors_origins(
        os.getenv("CORS_ORIGINS", "http://localhost:5173,https://kadaeducation.com")
    ),
    reset_token_expire_minutes=int(os.getenv("RESET_TOKEN_EXPIRE_MINUTES", "30")),
    email_from=os.getenv("EMAIL_FROM", "Kada Education <no-reply@kadaeducation.com>"),
    resend_api_key=os.getenv("RESEND_API_KEY", "").strip(),
    smtp_host=os.getenv("SMTP_HOST", "").strip(),
    smtp_port=int(os.getenv("SMTP_PORT", "587")),
    smtp_user=os.getenv("SMTP_USER", "").strip(),
    smtp_password=os.getenv("SMTP_PASSWORD", "").strip(),
)

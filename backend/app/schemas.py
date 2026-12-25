from __future__ import annotations

import re
from datetime import datetime

from email_validator import EmailNotValidError, EmailUndeliverableError
from email_validator import validate_email as check_email_deliverability
from pydantic import BaseModel, EmailStr, Field, field_validator, model_validator

COMMON_EMAIL_TYPOS: dict[str, str] = {
    "gmai.com": "gmail.com",
    "gmial.com": "gmail.com",
    "gmal.com": "gmail.com",
    "gamil.com": "gmail.com",
    "gnail.com": "gmail.com",
    "gmaill.com": "gmail.com",
    "gmail.co": "gmail.com",
    "gmail.con": "gmail.com",
    "gmail.cm": "gmail.com",
    "gmail.om": "gmail.com",
    "gmail.cmo": "gmail.com",
    "yaho.com": "yahoo.com",
    "yahooo.com": "yahoo.com",
    "yahoo.co": "yahoo.com",
    "yahoo.con": "yahoo.com",
    "yhoo.com": "yahoo.com",
    "hotmial.com": "hotmail.com",
    "hotmal.com": "hotmail.com",
    "hotmai.com": "hotmail.com",
    "hotmail.con": "hotmail.com",
    "hotmail.co": "hotmail.com",
    "outlok.com": "outlook.com",
    "outllok.com": "outlook.com",
    "outlook.con": "outlook.com",
    "outlook.co": "outlook.com",
    "iclod.com": "icloud.com",
    "icoud.com": "icloud.com",
    "icloud.con": "icloud.com",
    "rediffmai.com": "rediffmail.com",
    "redifmail.com": "rediffmail.com",
    "rediffmail.con": "rediffmail.com",
}

_NAME_PATTERN = re.compile(r"^[A-Za-z][A-Za-z\s.'-]{1,119}$")
_COMPACT_PHONE_PATTERN = re.compile(r"^\+?\d+$")
_INDIAN_MOBILE_PATTERN = re.compile(r"^[6-9]\d{9}$")
_E164_PATTERN = re.compile(r"^\+[1-9]\d{7,14}$")
_REPEATED_DIGITS_PATTERN = re.compile(r"^(\d)\1+$")


def _validate_strong_password(password: str) -> str:
    if len(password) < 8:
        raise ValueError("Password must be at least 8 characters long.")
    if re.search(r"\s", password):
        raise ValueError("Password cannot contain spaces.")
    if not re.search(r"[A-Z]", password):
        raise ValueError("Password must include at least one uppercase letter.")
    if not re.search(r"[a-z]", password):
        raise ValueError("Password must include at least one lowercase letter.")
    if not re.search(r"\d", password):
        raise ValueError("Password must include at least one number.")
    if not re.search(r"[^A-Za-z0-9\s]", password):
        raise ValueError(
            "Password must include at least one special character (e.g. @, #, $, !)."
        )
    return password


class RegisterRequest(BaseModel):
    full_name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    phone: str = Field(min_length=7, max_length=30)
    password: str = Field(min_length=8, max_length=128)
    confirm_password: str = Field(min_length=8, max_length=128)

    @field_validator("full_name", mode="before")
    @classmethod
    def validate_full_name(cls, value: str) -> str:
        if not isinstance(value, str):
            raise ValueError("Full name is required.")
        cleaned = value.strip()
        if not _NAME_PATTERN.match(cleaned):
            raise ValueError(
                "Full name can only contain letters, spaces, '.', \"'\", and '-'."
            )
        return cleaned

    @field_validator("email", mode="after")
    @classmethod
    def validate_email_domain(cls, value: EmailStr) -> EmailStr:
        email_str = str(value).strip().lower()
        domain = email_str.split("@", 1)[1]
        suggestion = COMMON_EMAIL_TYPOS.get(domain)
        if suggestion:
            raise ValueError(f"Invalid email domain — did you mean @{suggestion}?")

        try:
            check_email_deliverability(email_str, check_deliverability=True)
        except EmailUndeliverableError:
            raise ValueError(
                "This email domain cannot receive emails. Please check for typos."
            )
        except EmailNotValidError as exc:
            raise ValueError(str(exc))
        except Exception:
            # Ignore transient DNS lookup failures so valid users aren't blocked
            pass

        return value

    @field_validator("phone", mode="before")
    @classmethod
    def validate_phone(cls, value: str) -> str:
        if not isinstance(value, str):
            raise ValueError("Phone number is required.")
        cleaned = value.strip()
        compact = re.sub(r"[\s\-()]", "", cleaned)
        if not _COMPACT_PHONE_PATTERN.match(compact):
            raise ValueError(
                "Phone number can only contain digits and an optional leading +."
            )

        if compact.startswith("+91"):
            subscriber = compact[3:]
            if not _INDIAN_MOBILE_PATTERN.match(subscriber):
                raise ValueError(
                    "Enter a valid 10-digit Indian mobile number starting with 6–9."
                )
        elif not compact.startswith("+") and len(compact) == 12 and compact.startswith("91"):
            subscriber = compact[2:]
            if not _INDIAN_MOBILE_PATTERN.match(subscriber):
                raise ValueError(
                    "Enter a valid 10-digit Indian mobile number starting with 6–9."
                )
        elif not compact.startswith("+"):
            subscriber = compact
            if not _INDIAN_MOBILE_PATTERN.match(subscriber):
                raise ValueError(
                    "Enter a valid 10-digit mobile number starting with 6–9 (or include country code like +1...)."
                )
        else:
            if not _E164_PATTERN.match(compact):
                raise ValueError(
                    "Enter a valid international phone number (e.g. +14155552671)."
                )
            subscriber = compact[1:]

        if _REPEATED_DIGITS_PATTERN.match(subscriber):
            raise ValueError("Please enter a real phone number.")

        return cleaned

    @field_validator("password", mode="after")
    @classmethod
    def validate_password(cls, value: str) -> str:
        return _validate_strong_password(value)

    @model_validator(mode="after")
    def passwords_match(self) -> RegisterRequest:
        if self.password != self.confirm_password:
            raise ValueError("Passwords do not match.")
        return self


class LoginRequest(BaseModel):
    identifier: str = Field(min_length=3, max_length=255)
    password: str = Field(min_length=1, max_length=128)

    @field_validator("identifier", mode="before")
    @classmethod
    def strip_identifier(cls, value: str) -> str:
        return value.strip() if isinstance(value, str) else value


class ForgotPasswordRequest(BaseModel):
    email: EmailStr


class ResetPasswordRequest(BaseModel):
    token: str = Field(min_length=10, max_length=256)
    new_password: str = Field(min_length=8, max_length=128)
    confirm_password: str = Field(min_length=8, max_length=128)

    @field_validator("new_password", mode="after")
    @classmethod
    def validate_new_password(cls, value: str) -> str:
        return _validate_strong_password(value)

    @model_validator(mode="after")
    def passwords_match(self) -> ResetPasswordRequest:
        if self.new_password != self.confirm_password:
            raise ValueError("Passwords do not match.")
        return self


class UserResponse(BaseModel):
    id: int
    full_name: str
    email: str
    phone: str
    created_at: datetime
    last_login_at: datetime | None = None

    model_config = {"from_attributes": True}


class AuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse


class LoginLogResponse(BaseModel):
    id: int
    logged_in_at: datetime
    ip_address: str | None = None
    user_agent: str | None = None

    model_config = {"from_attributes": True}


class MessageResponse(BaseModel):
    message: str

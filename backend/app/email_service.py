from __future__ import annotations

import html
import logging
import smtplib
from email.message import EmailMessage

import httpx

from .config import settings

logger = logging.getLogger(__name__)


def _build_email_bodies(full_name: str, reset_url: str) -> tuple[str, str]:
    safe_name = html.escape(full_name)
    safe_url = html.escape(reset_url, quote=True)
    minutes = settings.reset_token_expire_minutes

    text_body = (
        f"Hi {full_name},\n\n"
        "We received a request to reset your Kada Education password.\n"
        f"Click the link below to set a new password (valid for {minutes} minutes):\n\n"
        f"{reset_url}\n\n"
        "If you did not request this, you can safely ignore this email.\n"
    )

    html_body = f"""
    <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; color: #1f2937;">
      <h2 style="color: #f97316; margin-bottom: 8px;">Reset your password</h2>
      <p>Hi {safe_name},</p>
      <p>We received a request to reset your Kada Education password. Click the button below to choose a new password. This link expires in <strong>{minutes} minutes</strong>.</p>
      <p style="margin: 24px 0;">
        <a href="{safe_url}" style="background-color: #f97316; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 6px; font-weight: bold; display: inline-block;">
          Reset Password
        </a>
      </p>
      <p style="font-size: 13px; color: #6b7280;">If the button doesn't work, copy and paste this link into your browser:<br />
        <a href="{safe_url}" style="color: #f97316;">{safe_url}</a>
      </p>
      <p style="font-size: 13px; color: #6b7280;">If you didn't request this, you can safely ignore this email.</p>
    </div>
    """
    return text_body, html_body


def send_password_reset_email(to_email: str, full_name: str, reset_url: str) -> None:
    subject = "Reset your Kada Education password"
    text_body, html_body = _build_email_bodies(full_name, reset_url)

    if settings.resend_api_key:
        response = httpx.post(
            "https://api.resend.com/emails",
            headers={
                "Authorization": f"Bearer {settings.resend_api_key}",
                "Content-Type": "application/json",
            },
            json={
                "from": settings.email_from,
                "to": [to_email],
                "subject": subject,
                "text": text_body,
                "html": html_body,
            },
            timeout=10.0,
        )
        response.raise_for_status()
        return

    if settings.smtp_host:
        msg = EmailMessage()
        msg["Subject"] = subject
        msg["From"] = settings.email_from
        msg["To"] = to_email
        msg.set_content(text_body)
        msg.add_alternative(html_body, subtype="html")

        with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=10) as server:
            server.starttls()
            if settings.smtp_user and settings.smtp_password:
                server.login(settings.smtp_user, settings.smtp_password)
            server.send_message(msg)
        return

    # Local development fallback when no email provider is configured
    logger.warning(
        "No email provider configured (RESEND_API_KEY / SMTP_HOST). Password reset link for %s: %s",
        to_email,
        reset_url,
    )
    print(f"[DEV PASSWORD RESET] To: {to_email} | Link: {reset_url}", flush=True)

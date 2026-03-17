from fastapi import APIRouter, Request, HTTPException, Depends
from pydantic import BaseModel, EmailStr, field_validator
from sqlalchemy.ext.asyncio import AsyncSession
from backend.db import get_db
from backend.models.contact import ContactSubmission
from backend.rate_limit import check_rate_limit
from backend.settings import settings
import httpx
import logging

router = APIRouter()
logger = logging.getLogger(__name__)


class ContactRequest(BaseModel):
    name: str
    email: EmailStr
    message: str
    _honeypot: str = ""

    @field_validator("name")
    @classmethod
    def validate_name(cls, v: str) -> str:
        v = v.strip()
        if not v:
            raise ValueError("Name is required")
        if len(v) > 100:
            raise ValueError("Name too long")
        return v

    @field_validator("message")
    @classmethod
    def validate_message(cls, v: str) -> str:
        v = v.strip()
        if not v:
            raise ValueError("Message is required")
        if len(v) > 2000:
            raise ValueError("Message too long")
        return v


@router.post("/api/contact")
async def submit_contact(
    payload: ContactRequest,
    request: Request,
    db: AsyncSession = Depends(get_db),
):
    # Honeypot check — reject silently with fake success
    if payload._honeypot:
        return {"status": "received"}

    # Get client IP
    forwarded_for = request.headers.get("x-forwarded-for")
    ip = forwarded_for.split(",")[0].strip() if forwarded_for else (
        request.client.host if request.client else "unknown"
    )

    # Rate limit
    allowed, retry_after = check_rate_limit(ip)
    if not allowed:
        raise HTTPException(
            status_code=429,
            detail={
                "error": "rate_limited",
                "message": "Too many submissions. Try again later.",
                "retry_after_seconds": retry_after,
            },
        )

    # Store submission
    submission = ContactSubmission(
        name=payload.name,
        email=payload.email,
        message=payload.message,
        ip_address=ip,
    )
    db.add(submission)
    await db.commit()
    await db.refresh(submission)

    # Send email via Resend if configured
    if settings.resend_api_key:
        try:
            async with httpx.AsyncClient() as client:
                resp = await client.post(
                    "https://api.resend.com/emails",
                    headers={"Authorization": f"Bearer {settings.resend_api_key}"},
                    json={
                        "from": "contact@nealdes.ai",
                        "to": ["briefings@nealdes.ai"],
                        "subject": f"New contact from {payload.name}",
                        "text": (
                            f"Name: {payload.name}\n"
                            f"Email: {payload.email}\n\n"
                            f"{payload.message}"
                        ),
                    },
                    timeout=10.0,
                )
                resp.raise_for_status()
                submission.emailed = True
        except Exception as exc:
            logger.warning("Resend email failed: %s", exc)
            submission.email_error = str(exc)

        await db.commit()

    return {"status": "received"}

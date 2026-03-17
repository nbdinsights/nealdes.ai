from fastapi import APIRouter, Depends, HTTPException, Header
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from backend.db import get_db
from backend.models.content import CurrentlyContent
from backend.settings import settings
from datetime import datetime, timezone
from typing import Optional

router = APIRouter()


class CurrentlyResponse(BaseModel):
    reading: str
    building: str
    thinking: str
    updated_at: str


class CurrentlyUpdate(BaseModel):
    reading: str
    building: str
    thinking: str


def require_admin(authorization: Optional[str] = Header(default=None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Unauthorized")
    token = authorization.removeprefix("Bearer ").strip()
    if token != settings.admin_token:
        raise HTTPException(status_code=403, detail="Forbidden")


@router.get("/api/content/currently", response_model=CurrentlyResponse)
async def get_currently(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(CurrentlyContent).where(CurrentlyContent.id == 1))
    row = result.scalar_one_or_none()
    if not row:
        raise HTTPException(status_code=404, detail="Not found")
    return CurrentlyResponse(
        reading=row.reading,
        building=row.building,
        thinking=row.thinking,
        updated_at=row.updated_at.isoformat() if row.updated_at else datetime.now(timezone.utc).isoformat(),
    )


@router.put("/api/content/currently")
async def update_currently(
    payload: CurrentlyUpdate,
    db: AsyncSession = Depends(get_db),
    _: None = Depends(require_admin),
):
    result = await db.execute(select(CurrentlyContent).where(CurrentlyContent.id == 1))
    row = result.scalar_one_or_none()

    now = datetime.now(timezone.utc)
    if row:
        row.reading = payload.reading
        row.building = payload.building
        row.thinking = payload.thinking
        row.updated_at = now
    else:
        row = CurrentlyContent(
            id=1,
            reading=payload.reading,
            building=payload.building,
            thinking=payload.thinking,
            updated_at=now,
        )
        db.add(row)

    await db.commit()
    return {"status": "updated", "updated_at": now.isoformat()}

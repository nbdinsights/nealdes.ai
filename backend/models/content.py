from sqlalchemy import Column, Integer, Text, DateTime, CheckConstraint
from sqlalchemy.sql import func
from backend.db import Base


class CurrentlyContent(Base):
    __tablename__ = "currently_content"

    id = Column(Integer, primary_key=True, default=1)
    reading = Column(Text, nullable=False)
    building = Column(Text, nullable=False)
    thinking = Column(Text, nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    __table_args__ = (
        CheckConstraint("id = 1", name="single_row"),
    )

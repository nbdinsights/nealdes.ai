from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime
from sqlalchemy.dialects.postgresql import INET
from sqlalchemy.sql import func
from backend.db import Base


class ContactSubmission(Base):
    __tablename__ = "contact_submissions"

    id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(100), nullable=False)
    email = Column(String(200), nullable=False)
    message = Column(Text, nullable=False)
    ip_address = Column(INET, nullable=True)
    submitted_at = Column(DateTime(timezone=True), server_default=func.now())
    emailed = Column(Boolean, default=False)
    email_error = Column(Text, nullable=True)

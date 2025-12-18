from datetime import datetime
from enum import Enum

from pydantic import BaseModel
from sqlalchemy import Column, DateTime, Enum as SQLEnum, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship

from . import Base


class Format(str, Enum):
    PDF = "PDF"
    HTML = "HTML"


class Report(Base):
    __tablename__ = "reports"

    id = Column(Integer, primary_key=True, index=True)
    scan_id = Column(Integer, ForeignKey("scans.id"))
    format = Column(SQLEnum(Format))
    content = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

    scan = relationship("Scan", back_populates="reports")


class ReportCreate(BaseModel):
    scan_id: int
    format: Format
    content: str


class ReportResponse(BaseModel):
    id: int
    scan_id: int
    format: Format
    content: str
    created_at: datetime

    class Config:
        orm_mode = True
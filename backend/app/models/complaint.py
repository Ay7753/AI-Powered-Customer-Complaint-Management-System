from __future__ import annotations

import uuid
from datetime import datetime
from typing import Any

from sqlalchemy import Boolean, DateTime, Float, String, Text
from sqlalchemy.dialects.sqlite import JSON as SQLiteJSON
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


class Complaint(Base):
    __tablename__ = "complaints"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    complaint_number: Mapped[str] = mapped_column(String(50), nullable=False, default="CC-0001")
    status: Mapped[str] = mapped_column(String(50), default="pending_triage")
    product_name: Mapped[str | None] = mapped_column(String(255), nullable=True)
    batch_lot_number: Mapped[str | None] = mapped_column(String(100), nullable=True)
    originating_site_block: Mapped[str | None] = mapped_column(String(255), nullable=True)
    impacted_npm: Mapped[str | None] = mapped_column(Text, nullable=True)
    defect_type: Mapped[str | None] = mapped_column(String(100), nullable=True)
    defect_summary: Mapped[str | None] = mapped_column(Text, nullable=True)
    risk_level: Mapped[str | None] = mapped_column(String(20), nullable=True)
    risk_score: Mapped[float | None] = mapped_column(Float, nullable=True)
    capa_recommendations: Mapped[Any | None] = mapped_column(SQLiteJSON, nullable=True)
    is_duplicate: Mapped[bool | None] = mapped_column(Boolean, nullable=True)
    similar_complaint_id: Mapped[str | None] = mapped_column(String(36), nullable=True)
    completeness_score: Mapped[float | None] = mapped_column(Float, nullable=True)
    customer_name: Mapped[str | None] = mapped_column(String(255), nullable=True)
    customer_email: Mapped[str | None] = mapped_column(String(255), nullable=True)
    reported_date: Mapped[datetime | None] = mapped_column(DateTime, nullable=True)
    raw_input_text: Mapped[str | None] = mapped_column(Text, nullable=True)
    ai_analysis: Mapped[Any | None] = mapped_column(SQLiteJSON, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

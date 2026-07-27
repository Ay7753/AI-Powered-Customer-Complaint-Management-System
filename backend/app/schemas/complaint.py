from __future__ import annotations

from datetime import datetime
from typing import Any

from pydantic import BaseModel, Field


class ComplaintCreate(BaseModel):
    product_name: str | None = None
    batch_lot_number: str | None = None
    originating_site_block: str | None = None
    impacted_npm: str | None = None
    defect_type: str | None = None
    defect_summary: str | None = None
    risk_level: str | None = None
    risk_score: float | None = None
    capa_recommendations: list[str] | None = None
    is_duplicate: bool | None = None
    similar_complaint_id: str | None = None
    completeness_score: float | None = None
    customer_name: str | None = None
    customer_email: str | None = None
    reported_date: datetime | None = None
    raw_input_text: str | None = None
    ai_analysis: dict[str, Any] | None = None


class ComplaintResponse(ComplaintCreate):
    id: str
    complaint_number: str
    status: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

from __future__ import annotations

from typing import Any

from pydantic import BaseModel


class AIAnalyzeRequest(BaseModel):
    text: str | None = None
    file_name: str | None = None


class AIAnalyzeResponse(BaseModel):
    complaint: dict[str, Any]
    summary: str
    risk_level: str
    risk_score: float
    recommendations: list[str]

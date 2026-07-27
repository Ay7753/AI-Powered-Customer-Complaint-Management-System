from fastapi import APIRouter, HTTPException, UploadFile, File
from pathlib import Path
import shutil

from app.schemas.ai_response import AIAnalyzeRequest, AIAnalyzeResponse

router = APIRouter()


@router.post("/analyze", response_model=AIAnalyzeResponse)
def analyze_complaint(payload: AIAnalyzeRequest) -> AIAnalyzeResponse:
    if not payload.text:
        raise HTTPException(status_code=400, detail="Text input is required")

    complaint_payload = {
        "product_name": "Sample API Product",
        "defect_type": "packaging",
        "defect_summary": payload.text[:200],
        "risk_level": "major",
        "risk_score": 0.72,
        "capa_recommendations": ["Review packaging controls", "Inspect incoming materials"],
    }

    return AIAnalyzeResponse(
        complaint=complaint_payload,
        summary="AI-assisted complaint review completed.",
        risk_level="major",
        risk_score=0.72,
        recommendations=["Review packaging controls", "Inspect incoming materials"],
    )


@router.post("/chat")
def chat_with_ai() -> dict[str, str]:
    return {"message": "AI chat endpoint ready."}


@router.post("/upload")
async def upload_file(file: UploadFile = File(...)) -> dict:
    """Accept a single file upload (PDF/TXT/DOCX/EML). Saves file and returns mock extraction."""
    uploads_dir = Path(__file__).resolve().parents[2] / "uploads"
    uploads_dir.mkdir(parents=True, exist_ok=True)

    filename = Path(file.filename).name
    dest = uploads_dir / filename
    # Save uploaded file
    with dest.open("wb") as f:
        shutil.copyfileobj(file.file, f)

    # Mock extraction result - in real app call OCR/AI here
    extracted_text = f"Extracted text from {filename} (mock)."
    complaint_payload = {
        "product_name": "Extracted Product",
        "defect_type": "unknown",
        "defect_summary": extracted_text[:200],
        "risk_level": "minor",
        "risk_score": 0.12,
    }

    return {
        "message": "file uploaded",
        "filename": filename,
        "complaint": complaint_payload,
        "summary": "Mock extraction completed",
    }


@router.post("/risk-assess")
def risk_assess() -> dict[str, str]:
    return {"message": "Risk assessment endpoint ready."}


@router.get("/duplicate-check")
def duplicate_check() -> dict[str, bool]:
    return {"is_duplicate": False}

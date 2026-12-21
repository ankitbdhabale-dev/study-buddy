import os
from typing import Optional

from fastapi import FastAPI, File, HTTPException, UploadFile, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field

if __package__:
    from backend.services import (
        AVAILABLE_MODELS,
        extract_text_from_pdf,
        get_gemini_client,
        stream_answer_question,
    )
else:
    from services import (
        AVAILABLE_MODELS,
        extract_text_from_pdf,
        get_gemini_client,
        stream_answer_question,
    )

# Initialize FastAPI application
app = FastAPI(
    title="Study Buddy API",
    description="FastAPI backend for PDF text extraction and streaming Gemini AI question answering.",
    version="1.0.0",
)

# Configure CORS for Vite / React frontend (http://localhost:5173)
ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class AskRequest(BaseModel):
    question: str = Field(..., description="The user question regarding the document content")
    text: str = Field(..., description="The text extracted from the uploaded PDF document")
    model: Optional[str] = Field(
        default="gemini-3.5-flash-lite",
        description="Gemini model name to use for generating the answer",
    )


@app.get("/")
def root():
    """Health check / root endpoint."""
    return {
        "status": "online",
        "service": "Study Buddy FastAPI Backend",
        "cors_origins": ALLOWED_ORIGINS,
        "available_models": AVAILABLE_MODELS,
    }


@app.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):
    """Accepts an uploaded PDF document and returns the extracted text."""
    # Validate file extension and MIME type
    filename = file.filename or "uploaded.pdf"
    if not filename.lower().endswith(".pdf") and file.content_type != "application/pdf":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid file type. Only PDF files (.pdf) are supported.",
        )

    try:
        file_bytes = await file.read()
        if not file_bytes:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="The uploaded PDF file is empty.",
            )

        extracted_text = extract_text_from_pdf(file_bytes)
        word_count = len(extracted_text.split()) if extracted_text else 0

        return {
            "filename": filename,
            "text": extracted_text,
            "word_count": word_count,
            "is_empty": len(extracted_text.strip()) == 0,
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to process PDF file: {str(e)}",
        )


@app.post("/ask")
async def ask_question(payload: AskRequest):
    """Takes a user question and document text, and streams the answer using Gemini with 503 retry and fallback."""
    if not payload.question.strip():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Question cannot be empty.",
        )

    if not payload.text.strip():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Document text cannot be empty. Please upload a PDF first.",
        )

    # Verify Gemini API key is configured
    client = get_gemini_client()
    if not client:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="GEMINI_API_KEY is not configured in .env.",
        )

    selected_model = payload.model or "gemini-3.5-flash-lite"

    def generate_stream():
        try:
            for chunk in stream_answer_question(
                context=payload.text,
                question=payload.question,
                model=selected_model,
            ):
                yield chunk
        except Exception as e:
            yield f"\n[Error: {str(e)}]"

    return StreamingResponse(
        generate_stream(),
        media_type="text/plain; charset=utf-8",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)

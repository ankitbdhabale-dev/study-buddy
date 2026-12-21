import io
import re

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.responses import PlainTextResponse
from pydantic import BaseModel
from pypdf import PdfReader

app = FastAPI(title="Study Buddy")

class AskRequest(BaseModel):
    question: str
    text: str
    model: str | None = None

@app.get("/api/health")
def health():
    return {"status": "online"}

@app.post("/api/upload")
async def upload(file: UploadFile = File(...)):
    data = await file.read()
    try:
        reader = PdfReader(io.BytesIO(data))
        text = "\n".join(page.extract_text() or "" for page in reader.pages).strip()
    except Exception:
        raise HTTPException(status_code=400, detail="Could not read this PDF.")
    return {"filename": file.filename, "text": text, "word_count": len(text.split()), "is_empty": not bool(text)}

@app.post("/api/ask", response_class=PlainTextResponse)
def ask(payload: AskRequest):
    if not payload.question.strip() or not payload.text.strip():
        raise HTTPException(status_code=400, detail="A question and document are required.")
    sentences = [part.strip() for part in re.split(r"(?<=[.!?])\s+|\n+", payload.text) if part.strip()]
    if re.search(r"\b(summarize|summarise|summary|overview|takeaways)\b", payload.question, re.I):
        return "Opening passages from your document:\n\n" + "\n\n".join(sentences[:4])
    stop = {"what", "which", "when", "where", "why", "how", "the", "and", "are", "was", "does", "that", "this", "for", "with", "from", "about", "tell", "can", "you", "is", "of", "in", "a", "to"}
    terms = set(re.findall(r"\w+", payload.question.lower())) - stop
    ranked = []
    for index, sentence in enumerate(sentences):
        words = set(re.findall(r"\w+", sentence.lower()))
        score = len(terms & words)
        if score and sentence.strip():
            ranked.append((score, index, sentence.strip()))
    if not ranked:
        return "I could not find a matching passage in the uploaded document."
    best = sorted(sorted(ranked, key=lambda item: (-item[0], item[1]))[:3], key=lambda item: item[1])
    return "Relevant passages from your document:\n\n" + "\n\n".join(item[2] for item in best)

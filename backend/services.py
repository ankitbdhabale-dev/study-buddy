import io
import os
import sys
import time
from pathlib import Path
from typing import Generator, Optional

from dotenv import load_dotenv
from google import genai
from pypdf import PdfReader

# Load .env file (checking both project root and current working directory)
ROOT_DIR = Path(__file__).resolve().parent.parent
env_file = ROOT_DIR / ".env"
if env_file.exists():
    load_dotenv(dotenv_path=env_file)
else:
    load_dotenv()

# List of verified Gemini models (lightweight models first for fast responses)
AVAILABLE_MODELS = [
    "gemini-3.5-flash-lite",
    "gemini-3.5-flash",
    "gemini-3.8-flash",
    "gemini-3.1-flash-lite",
    "gemini-3-flash-preview",
]


def get_gemini_client() -> Optional[genai.Client]:
    """Initializes and returns the Google GenAI client using GEMINI_API_KEY from .env."""
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return None
    return genai.Client(api_key=api_key)


def extract_text_from_pdf(file_bytes: bytes) -> str:
    """Reads PDF binary data and extracts text page by page using pypdf."""
    reader = PdfReader(io.BytesIO(file_bytes))
    extracted_text = []
    for page in reader.pages:
        text = page.extract_text()
        if text:
            extracted_text.append(text)
    return "\n".join(extracted_text).strip()


def is_503_error(error: Exception) -> bool:
    """Determines whether an exception corresponds to an HTTP 503 Service Unavailable error."""
    if getattr(error, "code", None) == 503:
        return True
    if getattr(error, "status_code", None) == 503:
        return True
    response = getattr(error, "response", None)
    if response is not None and getattr(response, "status_code", None) == 503:
        return True
    return "503" in str(error)


def get_backup_model(selected_model: str) -> str:
    """Selects a reliable alternative model when the primary model experiences high load."""
    if selected_model == "gemini-3.8-flash":
        return "gemini-3.5-flash"
    return "gemini-3.8-flash"


def stream_answer_question(
    context: str,
    question: str,
    model: str = "gemini-3.5-flash-lite",
    backup_model: Optional[str] = None,
) -> Generator[str, None, None]:
    """Streams the answer from Gemini with exponential backoff retry logic on 503 and backup model fallback."""
    client = get_gemini_client()
    if not client:
        raise ValueError("GEMINI_API_KEY is not configured in .env")

    if backup_model is None:
        backup_model = get_backup_model(model)

    prompt = f"""You are a helpful and accurate Study Buddy.
Answer the user's question using ONLY the provided text from their uploaded PDF document.
If the answer cannot be found in the text, say: "I could not find the answer to that in the uploaded document."

---
DOCUMENT CONTENT:
{context}
---

QUESTION:
{question}
"""

    delays = [2, 4, 8]
    max_retries = len(delays)

    def get_connected_stream(target_model: str):
        stream = client.models.generate_content_stream(
            model=target_model,
            contents=prompt,
        )
        first_chunk = next(stream, None)
        return stream, first_chunk

    primary_failed_with_503 = False
    active_stream = None
    first_chunk = None

    # Step 1: Attempt streaming with primary model with up to 3 retries on 503
    for attempt in range(max_retries + 1):
        try:
            active_stream, first_chunk = get_connected_stream(model)
            break
        except Exception as e:
            if is_503_error(e):
                if attempt < max_retries:
                    time.sleep(delays[attempt])
                    continue
                else:
                    primary_failed_with_503 = True
                    break
            else:
                raise e

    # Step 2: Fallback to backup model if primary fails with 503
    if primary_failed_with_503:
        try:
            active_stream, first_chunk = get_connected_stream(backup_model)
        except Exception as backup_error:
            raise backup_error

    # Step 3: Yield first chunk and stream remaining chunks
    if first_chunk and hasattr(first_chunk, "text") and first_chunk.text:
        yield first_chunk.text

    if active_stream:
        for chunk in active_stream:
            if hasattr(chunk, "text") and chunk.text:
                yield chunk.text

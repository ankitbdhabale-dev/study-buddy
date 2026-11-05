import io
import os
import sys
import time
from pathlib import Path
from dotenv import load_dotenv
from pypdf import PdfReader
from google import genai
from google.genai import errors
import streamlit as st

# Ensure project root is always in sys.path
PROJECT_ROOT = Path(__file__).resolve().parent
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

# Load environment variables
load_dotenv()


def apply_custom_styles():
    """Injects high-end, responsive custom CSS with dark gradient backgrounds, animations, glowing hover effects, and rounded cards."""
    custom_css = """
    <style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

    /* 1. Gradient Background */
    .stApp {
        background: radial-gradient(circle at 12% 15%, rgba(99, 102, 241, 0.16) 0%, transparent 40%),
                    radial-gradient(circle at 88% 85%, rgba(168, 85, 247, 0.14) 0%, transparent 45%),
                    radial-gradient(circle at 50% 40%, rgba(14, 165, 233, 0.10) 0%, transparent 50%),
                    linear-gradient(135deg, #090d16 0%, #0f172a 50%, #111827 100%) !important;
        background-attachment: fixed !important;
        color: #f1f5f9 !important;
        font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif !important;
    }

    [data-testid="stSidebar"] {
        background: linear-gradient(180deg, rgba(15, 23, 42, 0.96) 0%, rgba(10, 15, 30, 0.98) 100%) !important;
        border-right: 1px solid rgba(255, 255, 255, 0.08) !important;
        backdrop-filter: blur(16px) !important;
    }

    /* 2. Fade-In and Slide-Up Animation on Answers and Chat Messages */
    @keyframes slideUpFadeIn {
        0% {
            opacity: 0;
            transform: translateY(16px);
        }
        100% {
            opacity: 1;
            transform: translateY(0);
        }
    }

    [data-testid="stChatMessage"] {
        animation: slideUpFadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards !important;
        border-radius: 16px !important;
        padding: 1.1rem 1.4rem !important;
        margin-bottom: 1rem !important;
        border: 1px solid rgba(255, 255, 255, 0.08) !important;
        box-shadow: 0 4px 20px -2px rgba(0, 0, 0, 0.35) !important;
        backdrop-filter: blur(12px) !important;
    }

    /* Distinct styling for user vs assistant messages */
    [data-testid="stChatMessage"]:has([data-testid="stChatMessageAvatarUser"]) {
        background: linear-gradient(135deg, rgba(59, 130, 246, 0.14), rgba(99, 102, 241, 0.18)) !important;
        border-color: rgba(99, 102, 241, 0.3) !important;
    }

    [data-testid="stChatMessage"]:has([data-testid="stChatMessageAvatarAssistant"]) {
        background: linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.92)) !important;
        border-color: rgba(168, 85, 247, 0.25) !important;
    }

    /* 3. Glowing Hover Effect on Buttons */
    .stButton > button,
    [data-testid="baseButton-primary"],
    [data-testid="baseButton-secondary"],
    button[kind="primary"],
    button[kind="secondary"] {
        border-radius: 12px !important;
        font-weight: 600 !important;
        letter-spacing: 0.02em !important;
        transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
        position: relative !important;
    }

    /* Primary glowing buttons */
    .stButton > button[kind="primary"],
    [data-testid="baseButton-primary"] {
        background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #d946ef 100%) !important;
        border: 1px solid rgba(255, 255, 255, 0.25) !important;
        color: #ffffff !important;
        box-shadow: 0 4px 15px rgba(99, 102, 241, 0.35) !important;
    }

    .stButton > button[kind="primary"]:hover,
    [data-testid="baseButton-primary"]:hover {
        transform: translateY(-2px) scale(1.02) !important;
        box-shadow: 0 0 25px rgba(99, 102, 241, 0.75),
                    0 0 45px rgba(168, 85, 247, 0.5) !important;
        border-color: rgba(255, 255, 255, 0.6) !important;
    }

    /* Secondary buttons glowing on hover */
    .stButton > button:not([kind="primary"]),
    [data-testid="baseButton-secondary"] {
        background: rgba(30, 41, 59, 0.7) !important;
        border: 1px solid rgba(255, 255, 255, 0.12) !important;
        color: #e2e8f0 !important;
        backdrop-filter: blur(8px) !important;
    }

    .stButton > button:not([kind="primary"]):hover,
    [data-testid="baseButton-secondary"]:hover {
        transform: translateY(-2px) !important;
        background: rgba(51, 65, 85, 0.85) !important;
        border-color: rgba(99, 102, 241, 0.6) !important;
        box-shadow: 0 0 20px rgba(99, 102, 241, 0.5) !important;
        color: #ffffff !important;
    }

    /* 4. Animated Loading Indicator */
    @keyframes glowingPulse {
        0% {
            transform: scale(0.96);
            box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.55);
        }
        70% {
            transform: scale(1.02);
            box-shadow: 0 0 20px 8px rgba(168, 85, 247, 0);
        }
        100% {
            transform: scale(0.96);
            box-shadow: 0 0 0 0 rgba(99, 102, 241, 0);
        }
    }

    [data-testid="stSpinner"] {
        padding: 0.9rem 1.4rem !important;
        border-radius: 14px !important;
        background: rgba(30, 41, 59, 0.75) !important;
        border: 1px solid rgba(99, 102, 241, 0.35) !important;
        backdrop-filter: blur(12px) !important;
        animation: glowingPulse 2s infinite ease-in-out !important;
    }

    [data-testid="stSpinner"] > div {
        border-top-color: #8b5cf6 !important;
        border-right-color: #6366f1 !important;
    }

    /* 5. Rounded Cards */
    .study-card {
        background: rgba(30, 41, 59, 0.6);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 18px;
        padding: 1.5rem;
        backdrop-filter: blur(14px);
        transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.25);
        height: 100%;
        margin-bottom: 1rem;
    }

    .study-card:hover {
        transform: translateY(-4px);
        border-color: rgba(99, 102, 241, 0.5);
        box-shadow: 0 12px 35px -5px rgba(99, 102, 241, 0.35);
    }

    [data-testid="stFileUploader"] {
        background: rgba(30, 41, 59, 0.45) !important;
        border: 1px dashed rgba(99, 102, 241, 0.45) !important;
        border-radius: 18px !important;
        padding: 1.2rem !important;
        transition: all 0.3s ease !important;
    }

    [data-testid="stFileUploader"]:hover {
        border-color: rgba(168, 85, 247, 0.75) !important;
        box-shadow: 0 0 20px rgba(168, 85, 247, 0.2) !important;
    }

    /* 6. High Text Readability & Inputs */
    h1, h2, h3, h4, h5, h6 {
        color: #ffffff !important;
        font-weight: 700 !important;
        letter-spacing: -0.02em !important;
    }

    p, span, label, li {
        color: #e2e8f0 !important;
        line-height: 1.65 !important;
    }

    .stCaption, small {
        color: #94a3b8 !important;
    }

    .stTextInput input,
    [data-testid="stChatInput"] textarea,
    .stSelectbox div[data-baseweb="select"] {
        background: rgba(15, 23, 42, 0.85) !important;
        color: #f8fafc !important;
        border-radius: 12px !important;
        border: 1px solid rgba(255, 255, 255, 0.14) !important;
    }

    .stTextInput input:focus,
    [data-testid="stChatInput"] textarea:focus {
        border-color: #8b5cf6 !important;
        box-shadow: 0 0 15px rgba(139, 92, 246, 0.45) !important;
    }
    </style>
    """
    st.markdown(custom_css, unsafe_allow_html=True)


def get_gemini_client() -> genai.Client | None:
    """Initializes and returns the Google GenAI client if GEMINI_API_KEY is found."""
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return None
    return genai.Client(api_key=api_key)


@st.cache_data
def extract_text_from_pdf(uploaded_file) -> str:
    """Reads an uploaded PDF file and extracts all text content page by page with caching."""
    if hasattr(uploaded_file, "getvalue"):
        file_bytes = uploaded_file.getvalue()
    elif isinstance(uploaded_file, bytes):
        file_bytes = uploaded_file
    else:
        file_bytes = uploaded_file.read()

    reader = PdfReader(io.BytesIO(file_bytes))
    extracted_text = ""
    for page in reader.pages:
        text = page.extract_text()
        if text:
            extracted_text += text + "\n"
    return extracted_text.strip()


def is_503_error(error: Exception) -> bool:
    """Checks whether the exception corresponds to an HTTP 503 Service Unavailable error."""
    if getattr(error, "code", None) == 503:
        return True
    if getattr(error, "status_code", None) == 503:
        return True
    response = getattr(error, "response", None)
    if response is not None and getattr(response, "status_code", None) == 503:
        return True
    return "503" in str(error)


# Available verified models for user selection (lightweight models first)
AVAILABLE_MODELS = [
    "gemini-3.5-flash-lite",
    "gemini-3.5-flash",
    "gemini-3.8-flash",
    "gemini-3.1-flash-lite",
    "gemini-3-flash-preview",
]


def get_backup_model(selected_model: str) -> str:
    """Returns a reliable backup model (defaults to gemini-3.8-flash)."""
    if selected_model == "gemini-3.8-flash":
        return "gemini-3.5-flash"
    return "gemini-3.8-flash"


def stream_answer_question(
    client: genai.Client,
    context: str,
    question: str,
    model: str = "gemini-3.5-flash-lite",
    backup_model: str | None = None,
    status_placeholder=None,
):
    """Streams the answer from Gemini with retry logic for 503 errors and backup model fallback."""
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
    # Delays in seconds for retrying when 503 error occurs (3 retries max)
    delays = [2, 4, 8]
    max_retries = len(delays)

    if status_placeholder is None:
        status_placeholder = st.empty()

    def get_connected_stream(target_model: str):
        stream = client.models.generate_content_stream(
            model=target_model,
            contents=prompt,
        )
        first_chunk = next(stream, None)
        return stream, first_chunk

    # Step 1: Attempt streaming with the chosen model (up to 3 retries on 503)
    primary_failed_with_503 = False
    active_stream = None
    first_chunk = None

    for attempt in range(max_retries + 1):
        try:
            active_stream, first_chunk = get_connected_stream(model)
            status_placeholder.empty()
            break
        except Exception as e:
            if is_503_error(e):
                if attempt < max_retries:
                    status_placeholder.warning("Server is busy, retrying...")
                    time.sleep(delays[attempt])
                    continue
                else:
                    primary_failed_with_503 = True
                    break
            else:
                # Non-503 error: clear notice and re-raise immediately
                status_placeholder.empty()
                raise e

    # Step 2: If the primary model fails after all retries, fall back to backup model
    if primary_failed_with_503:
        status_placeholder.info(f"Server is busy. Switching to backup model ({backup_model})...")
        try:
            active_stream, first_chunk = get_connected_stream(backup_model)
            status_placeholder.empty()
        except Exception as backup_error:
            status_placeholder.empty()
            raise backup_error

    # Step 3: Stream out chunks word by word
    if first_chunk and hasattr(first_chunk, "text") and first_chunk.text:
        yield first_chunk.text

    if active_stream:
        for chunk in active_stream:
            if hasattr(chunk, "text") and chunk.text:
                yield chunk.text


def answer_question(
    client: genai.Client,
    context: str,
    question: str,
    model: str = "gemini-3.5-flash-lite",
    backup_model: str | None = None,
    status_placeholder=None,
) -> str:
    """Non-streaming version of answer generation that returns the complete response string."""
    chunks = []
    for chunk in stream_answer_question(
        client=client,
        context=context,
        question=question,
        model=model,
        backup_model=backup_model,
        status_placeholder=status_placeholder,
    ):
        chunks.append(chunk)
    return "".join(chunks)

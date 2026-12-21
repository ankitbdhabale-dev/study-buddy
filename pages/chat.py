import sys
import time
from pathlib import Path

# Ensure project root is in sys.path so utils can always be imported
PROJECT_ROOT = Path(__file__).resolve().parent.parent
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

import streamlit as st
from utils import (
    get_gemini_client,
    extract_text_from_pdf,
    is_503_error,
    AVAILABLE_MODELS,
    stream_answer_question,
    apply_custom_styles,
)

# Apply custom styling
apply_custom_styles()

st.title("💬 Study Buddy Chat")
st.write("Upload a PDF document and ask questions with full chat history.")

# 1. Verify Gemini API Key
client = get_gemini_client()
if not client:
    st.error("⚠️ GEMINI_API_KEY not found! Please add your API key to a `.env` file.")
    st.stop()

# 2. Controls & Model Selection
with st.sidebar:
    st.header("⚙️ Chat Settings")
    selected_model = st.selectbox(
        "Choose Gemini Model:",
        options=AVAILABLE_MODELS,
        index=0,
        help="Select the AI model. Defaults to the fast lightweight model, with automatic fallback if busy.",
    )

    if st.button("🗑️ Clear Chat History", use_container_width=True):
        st.session_state["messages"] = []
        st.rerun()

# 3. PDF Upload Section
uploaded_file = st.file_uploader(
    "Upload your study document (PDF)",
    type=["pdf"],
    help="Upload lecture notes, textbooks, or papers to chat about.",
)

if uploaded_file is not None:
    # Extract text from the PDF with caching
    with st.spinner("Extracting text from PDF..."):
        pdf_text = extract_text_from_pdf(uploaded_file)
    if (pdf_text != st.session_state.get("pdf_text") or
            uploaded_file.name != st.session_state.get("pdf_name")):
        st.session_state["messages"] = []

    if not pdf_text:
        st.warning("⚠️ Could not extract text from this PDF. It might be scanned or image-only.")
        st.session_state["pdf_text"] = None
    else:
        st.session_state["pdf_text"] = pdf_text
        st.session_state["pdf_name"] = uploaded_file.name
        st.success(f"📄 Loaded **{uploaded_file.name}** ({len(pdf_text.split()):,} words extracted)")
else:
    if "pdf_text" in st.session_state and st.session_state["pdf_text"]:
        st.info(f"📄 Using previously loaded document: **{st.session_state.get('pdf_name', 'Document')}**")

st.divider()

# 4. Initialize and Display Chat History
if "messages" not in st.session_state:
    st.session_state["messages"] = []

# Display previous conversation messages
for msg in st.session_state["messages"]:
    with st.chat_message(msg["role"]):
        st.markdown(msg["content"])
        if "duration" in msg:
            st.caption(f"⏱️ Answer generated in {msg['duration']:.2f} seconds")

# 5. Chat Input and Streaming Response
user_question = st.chat_input("Ask a question about your uploaded document...")

if user_question:
    # Ensure PDF text is available
    active_pdf_text = st.session_state.get("pdf_text")
    if not active_pdf_text:
        st.warning("⚠️ Please upload a PDF document first so I can answer questions about it!")
    else:
        # Append and display user message
        st.session_state["messages"].append({"role": "user", "content": user_question})
        with st.chat_message("user"):
            st.markdown(user_question)

        # Generate and stream assistant message
        with st.chat_message("assistant"):
            status_placeholder = st.empty()
            try:
                start_time = time.time()
                # Stream the answer word by word
                answer = st.write_stream(
                    stream_answer_question(
                        client=client,
                        context=active_pdf_text,
                        question=user_question,
                        model=selected_model,
                        status_placeholder=status_placeholder,
                    )
                )
                duration = time.time() - start_time
                st.caption(f"⏱️ Answer generated in {duration:.2f} seconds")

                # Save assistant response to chat history
                st.session_state["messages"].append(
                    {
                        "role": "assistant",
                        "content": answer,
                        "duration": duration,
                    }
                )
            except Exception as e:
                if is_503_error(e):
                    st.error(
                        "The server is currently experiencing high demand and could not process your request "
                        "after retries and attempting the backup model. Please try asking your question again in a moment."
                    )
                else:
                    st.error(f"An error occurred while generating the answer: {e}")

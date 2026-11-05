import sys
from pathlib import Path

# Ensure project root is in sys.path so utils can always be imported
PROJECT_ROOT = Path(__file__).resolve().parent.parent
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

import streamlit as st
from utils import apply_custom_styles

# Apply custom styling
apply_custom_styles()

st.title("ℹ️ About Study Buddy")
st.subheader("Intelligent, Reliable PDF Question Answering")

st.markdown(
    """
    **Study Buddy** is an interactive, AI-driven study tool engineered to help students,
    researchers, and lifelong learners quickly extract knowledge from complex PDF documents.
    """
)

st.divider()

st.markdown("### 🌟 Key Features & Architecture")

col1, col2 = st.columns(2)

with col1:
    st.markdown(
        """
        <div class="study-card">
            <h4>⚡ Real-Time Streaming</h4>
            <p>Answers stream word-by-word directly to your screen using <code>st.write_stream</code>, dramatically reducing perceived latency.</p>
            <h4>🛡️ 503 Retry & Exponential Backoff</h4>
            <p>Network spikes are smoothly handled with a 3-retry backoff schedule (2s, 4s, 8s) before failing.</p>
            <h4>🔀 Smart Model Failover</h4>
            <p>Fast primary model (<code>gemini-3.5-flash-lite</code>) automatically fails over to <code>gemini-3.8-flash</code> if demand surges.</p>
        </div>
        """,
        unsafe_allow_html=True,
    )

with col2:
    st.markdown(
        """
        <div class="study-card">
            <h4>💾 In-Memory PDF Caching</h4>
            <p>Built with <code>@st.cache_data</code> to ensure documents are parsed only once per session.</p>
            <h4>💬 Conversational Chat Interface</h4>
            <p>Uses <code>st.chat_message</code> to maintain full conversational context and question history.</p>
            <h4>⏱️ Per-Answer Latency Tracking</h4>
            <p>A real-time timer tracks and displays the exact duration required to generate each answer.</p>
        </div>
        """,
        unsafe_allow_html=True,
    )

st.divider()

st.markdown("### 🛠️ Technology Stack")

col_tech1, col_tech2 = st.columns(2)

with col_tech1:
    st.markdown(
        """
        <div class="study-card">
            <h4>Frontend & Interactive UI</h4>
            <p>• <strong>Streamlit 1.66</strong> (<code>st.navigation</code>, <code>st.chat_message</code>, <code>st.write_stream</code>)</p>
            <p>• Custom CSS with radial gradients, glassmorphism & glowing hover effects</p>
        </div>
        """,
        unsafe_allow_html=True,
    )

with col_tech2:
    st.markdown(
        """
        <div class="study-card">
            <h4>AI & Document Processing</h4>
            <p>• <strong>Google GenAI Python SDK</strong> (<code>google-genai</code>)</p>
            <p>• <strong>pypdf</strong> for fast text extraction & parsing</p>
            <p>• <strong>python-dotenv</strong> for secure credential management</p>
        </div>
        """,
        unsafe_allow_html=True,
    )

st.divider()

st.markdown("### 💡 Tips for Best Results")
st.markdown(
    """
    1. **Text-Based Documents**: Study Buddy works best with digital or OCR'd PDFs where text can be selected.
    2. **Specific Questions**: For the most accurate answers, ask specific questions referencing topics or sections within your document.
    3. **Model Selection**: Use `gemini-3.5-flash-lite` for lightning-fast answers, or switch to `gemini-3.8-flash` for complex reasoning.
    """
)

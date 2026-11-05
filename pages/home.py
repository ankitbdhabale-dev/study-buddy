import sys
from pathlib import Path

# Ensure project root is in sys.path so utils can always be imported
PROJECT_ROOT = Path(__file__).resolve().parent.parent
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

import streamlit as st
from utils import apply_custom_styles

# Ensure custom styles are active
apply_custom_styles()

st.title("📚 Study Buddy")
st.subheader("Your AI-Powered Academic & PDF Companion")

st.markdown(
    """
    **Study Buddy** turns your study materials—lecture slides, textbooks, research papers,
    and course outlines—into an interactive conversation. Ask questions in natural language and
    receive concise, accurate answers sourced exclusively from your documents.
    """
)

st.divider()

st.markdown("### 🛠️ How It Works")

col1, col2, col3 = st.columns(3)

with col1:
    st.markdown(
        """
        <div class="study-card">
            <h4>1. 📄 Upload PDF</h4>
            <p>Upload lecture notes, textbooks, or research papers. In-memory caching ensures instant processing.</p>
        </div>
        """,
        unsafe_allow_html=True,
    )

with col2:
    st.markdown(
        """
        <div class="study-card">
            <h4>2. ⚡ Choose Model</h4>
            <p>Pick ultra-fast Gemini models. Automatic 503 retry and smart model fallback keep answers flowing smoothly.</p>
        </div>
        """,
        unsafe_allow_html=True,
    )

with col3:
    st.markdown(
        """
        <div class="study-card">
            <h4>3. 💬 Interactive Chat</h4>
            <p>Chat conversationally with real-time streaming, answer generation timers, and persistent question history.</p>
        </div>
        """,
        unsafe_allow_html=True,
    )

st.divider()

st.markdown("### 🚀 Ready to study?")

if st.button("👉 Go to Chat & Upload PDF", type="primary", use_container_width=True):
    st.switch_page("pages/chat.py")

st.markdown("---")
st.info("💡 **Pro-Tip:** Check out the **About** page from the sidebar to view technical architecture, model performance, and study tips.")

import sys
from pathlib import Path

# Ensure project root is in sys.path so utils can always be imported
PROJECT_ROOT = Path(__file__).resolve().parent
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

import streamlit as st
from utils import apply_custom_styles

# ---------------------------------------------------------
# Application Configuration & Navigation
# ---------------------------------------------------------
# Set browser tab title, favicon, and layout
st.set_page_config(page_title="Study Buddy", page_icon="📚", layout="centered")

# Apply custom styles (gradient background, animations, glowing hover effects, rounded cards)
apply_custom_styles()

# Define pages for the multi-page navigation
home_page = st.Page("pages/home.py", title="Home", icon="🏠", default=True)
chat_page = st.Page("pages/chat.py", title="Chat", icon="💬")
about_page = st.Page("pages/about.py", title="About", icon="ℹ️")

# Initialize and execute navigation
pg = st.navigation([home_page, chat_page, about_page])
pg.run()

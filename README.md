# 📚 Study Buddy — AI PDF Assistant

A beginner-friendly Python application that allows you to upload any PDF document (lecture notes, textbooks, research papers) and ask questions about its content using AI.

---

## 🌟 Features

- **Upload PDFs**: Easily upload your study materials via a clean web interface.
- **Ask Questions**: Ask questions in natural language and receive answers sourced from your document.
- **Interactive Chat**: Conversational interface to follow up on previous answers.

---

## 📁 Project Structure

```text
Study Buddy/
├── README.md           # Project guide and instructions
├── requirements.txt    # List of required Python packages
├── .env.example        # Template for your environment variables (API keys)
└── app.py              # Main application code (to be created)
```

---

## 🚀 Getting Started

### 1. Prerequisites
- Python 3.10 or higher installed on your computer.

### 2. Create and Activate a Virtual Environment
A virtual environment keeps your project dependencies isolated from the rest of your system:

```bash
# Create a virtual environment named "venv"
python3 -m venv venv

# Activate the virtual environment
# On macOS / Linux:
source venv/bin/activate

# On Windows:
# venv\Scripts\activate
```

### 3. Install Dependencies
Install all required libraries using `pip`:

```bash
pip install -r requirements.txt
```

### 4. Configure API Key
Create a `.env` file in the project root to store your AI API key:

```bash
GEMINI_API_KEY="your_api_key_here"
```

### 5. Run the Application
Once `app.py` is created, launch the app with:

```bash
streamlit run app.py
```

---

## 🛠️ Built With

- **[Streamlit](https://streamlit.io/)** — Web interface and interactive components.
- **[pypdf](https://pypdf.readthedocs.io/)** — Fast and simple PDF text parsing.
- **[Google GenAI SDK](https://github.com/googleapis/python-genai)** — AI-driven question answering and summarization.
- **[python-dotenv](https://github.com/theskumar/python-dotenv)** — Secure environment variable management.

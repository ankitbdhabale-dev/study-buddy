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
├── backend/             # FastAPI backend server (main.py, services.py)
├── frontend/            # React + Vite frontend application
├── pages/               # Streamlit multi-page views
├── app.py               # Main Streamlit application entry point
├── utils.py             # Shared utility functions
├── list_models.py       # Script to list available Gemini models
├── requirements.txt     # List of required Python packages
├── .env.example         # Example environment variables file
├── .gitignore           # Git ignore rules
└── README.md            # Project guide and instructions
```

---

## 🚀 Getting Started

### 1. Prerequisites
- Python 3.10 or higher installed on your computer.
- Node.js and npm installed (if running the React frontend).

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
Install all required Python libraries using `pip`:

```bash
pip install -r requirements.txt
```

### 4. Configure API Key
Create a `.env` file in the project root to store your AI API key:

```bash
GEMINI_API_KEY=your_api_key_here
```

### 5. Run the Application

#### Option A: Streamlit Version
Launch the Streamlit app from the project root:

```bash
streamlit run app.py
```

#### Option B: React Frontend + FastAPI Backend
1. Start the FastAPI backend from the project root:

```bash
uvicorn backend.main:app --reload
```

2. In a separate terminal, install frontend dependencies and start the React development server:

```bash
cd frontend
npm install
npm run dev
```

---

## 🛠️ Built With

- **[Streamlit](https://streamlit.io/)** - Web interface and interactive components.
- **[pypdf](https://pypdf.readthedocs.io/)** - Fast and simple PDF text parsing.
- **[Google GenAI SDK](https://github.com/googleapis/python-genai)** - AI-driven question answering and summarization.
- **[python-dotenv](https://github.com/theskumar/python-dotenv)** - Secure environment variable management.

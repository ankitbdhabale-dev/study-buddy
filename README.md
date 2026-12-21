# Study Buddy

A full-stack PDF study workspace. Upload a text-based PDF, ask a question, and review matching passages from the document.

**Live demo:** [Study Buddy on Vercel](https://study-buddy-phi-wine.vercel.app/)

## Features

- PDF upload and text extraction
- Question-based passage matching
- Responsive React workspace
- FastAPI backend and Vercel deployment

## Stack

| Component | Technology |
| --- | --- |
| Frontend | React, Vite, Tailwind CSS |
| API | FastAPI, Python |
| PDF extraction | pypdf |
| Hosting | Vercel Services |

## Run locally

From the project root, create a Python environment and install the backend dependencies.

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt
uvicorn backend.vercel_app:app --reload --port 8000
```

In another terminal, start the frontend.

```bash
cd frontend
npm ci
VITE_BACKEND_URL=http://localhost:8000/api npm run dev
```

Open the local URL printed by Vite.

## Deployment

The root `vercel.json` defines the frontend and Python services. The frontend is served at `/` and the API at `/api`. The health endpoint is `/api/health`. The deployed search mode requires no AI API key.

## Limitations

Search ranks passages by shared words and can miss paraphrases. Scanned PDFs require OCR before upload. The repository also contains a separate Streamlit and Gemini integration for local experimentation.

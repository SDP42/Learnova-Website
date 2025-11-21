# Learnova Backend

This is a complete backend system featuring FastAPI, PostgreSQL, MongoDB, Redis, Celery, and advanced AI capabilities.

## Prerequisites

- Python 3.9+
- PostgreSQL
- MongoDB
- Redis
- Tesseract OCR (for OCR features)

## Installation

1. **Create a virtual environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Environment Setup:**
   Copy `.env.example` to `.env` and fill in your credentials.
   ```bash
   cp .env.example .env
   ```

## Running the Application

1. **Start the API Server:**
   ```bash
   uvicorn app.main:app --reload
   ```
   The API will be available at `http://localhost:8000`.
   Docs: `http://localhost:8000/docs`

2. **Start the Celery Worker:**
   Open a new terminal, activate the venv, and run:
   ```bash
   celery -A app.workers.celery_app worker --loglevel=info
   ```

## Testing

Run the test suite with pytest:
```bash
pytest
```

## Features

- **Auth**: JWT Authentication, Signup, Login.
- **Files**: Upload to S3/GCP/Local, Download presigned URLs.
- **AI**:
  - OCR (Tesseract)
  - Summarization (HuggingFace Transformers)
  - Image Generation (Stable Diffusion)
  - Document Parsing (PPTX/PDF)
- **Jobs**: Async background processing with status tracking.

## Project Structure

- `app/api`: API Routes
- `app/services`: Business Logic
- `app/repositories`: Data Access
- `app/models`: Database Models
- `app/ai_engine`: AI Pipelines
- `app/workers`: Celery Tasks
- `app/storage`: File Storage

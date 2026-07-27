# Pharma CCMS

AI-powered Customer Complaint Management System for pharmaceutical QMS workflows.

## Overview

Pharma CCMS is a starter full-stack application for logging, reviewing, and triaging customer complaints using AI-assisted analysis. It combines a FastAPI backend with a React frontend and is designed to support the workflow described in the implementation plan.

## Features

- Complaint CRUD endpoints
- AI analysis endpoint for complaint text
- React-based UI for complaint intake and review
- SQLite-backed starter database for local development
- Docker-based local setup option

## Project Structure

```text
pharma-ccms/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── config.py
│   │   ├── database.py
│   │   └── main.py
│   ├── tests/
│   └── requirements.txt
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
└── docker-compose.yml
```

## Prerequisites

- Python 3.11+
- Node.js 18+
- npm

## Backend Setup

```bash
cd backend
python -m venv .venv
source .venv/bin/activate   # On Windows use .venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

The API will be available at:

- http://localhost:8000/health
- http://localhost:8000/api/complaints/
- http://localhost:8000/api/ai/analyze

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at:

- http://localhost:5173

## Docker Setup

```bash
docker compose up --build
```

## Environment Variables

Copy the example file and update values as needed:

```bash
cp backend/.env.example backend/.env
```

Example values:

```env
PROJECT_NAME=Pharma CCMS
DATABASE_URL=sqlite:///./ccms.db
GROQ_API_KEY=replace-me
ALLOWED_ORIGINS=http://localhost:5173
```

## Testing

Backend tests:

```bash
cd backend
pytest -q
```

## Notes

This repository currently contains a functional starter implementation for the architecture and workflow described in the plan. The AI pipeline is scaffolded and can be expanded with LangGraph and Groq integration in future iterations.

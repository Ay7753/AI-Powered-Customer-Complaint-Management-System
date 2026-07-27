# Backend - Pharma CCMS

Quick instructions to run the backend locally (Windows / PowerShell):

PowerShell (recommended):

```powershell
cd backend
./start.ps1
```

Windows CMD:

```cmd
cd backend
start.bat
```

What the scripts do:
- create a virtual environment in `./.venv` if missing
- install packages from `requirements.txt`
- start `uvicorn` with `app.main:app --reload`

Health check: http://127.0.0.1:8000/health

Database drivers
 - For Postgres, install `psycopg2-binary` into your environment: `pip install psycopg2-binary`
 - For MySQL, install `pymysql`: `pip install pymysql` and use a URL like `mysql+pymysql://user:pass@host/db`

LangGraph and Groq
 - This repo contains scaffolding placeholders for LangGraph (`app/agents/langgraph_agent.py`) and a Groq client (`app/clients/groq_client.py`).
 - Set `GROQ_API_KEY` and `LANGGRAPH_API_KEY` in your `.env` before using real integrations.

@echo off
REM Start backend development server (Windows CMD)
cd /d %~dp0
IF NOT EXIST .venv (
  python -m venv .venv
)
echo Installing/ensuring dependencies...
.venv\Scripts\python.exe -m pip install --upgrade pip
.venv\Scripts\python.exe -m pip install -r requirements.txt

echo Starting Uvicorn (app.main:app)...
.venv\Scripts\python.exe -m uvicorn app.main:app --reload

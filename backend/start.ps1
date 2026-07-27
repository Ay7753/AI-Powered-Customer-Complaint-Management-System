# Start backend development server (PowerShell)
Set-Location -Path $PSScriptRoot

if (-Not (Test-Path ".venv")) {
    Write-Host "Creating virtual environment..."
    python -m venv .venv
}

Write-Host "Installing/ensuring dependencies..."
.\.venv\Scripts\python.exe -m pip install --upgrade pip
.\.venv\Scripts\python.exe -m pip install -r requirements.txt

Write-Host "Starting Uvicorn (app.main:app)..."
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload

@echo off
cd /d "%~dp0"

if not exist "..\.venv\Scripts\python.exe" (
    echo Python virtual environment not found!
    pause
    exit /b 1
)

"..\.venv\Scripts\python.exe" -m uvicorn mainL:app --reload --host 127.0.0.1 --port 8000

pause
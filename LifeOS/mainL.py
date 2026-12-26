
import os
import sqlite3
import uuid
from pathlib import Path
from datetime import datetime
from typing import Optional

from fastapi import (
    FastAPI,
    Request,
    UploadFile,
    File,
    HTTPException
)
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel


# ==========================================
# PATHS AND CONFIGURATION
# ==========================================

BASE_DIR = Path(__file__).resolve().parent

DB_PATH = BASE_DIR / "lifeosL.db"
TEMPLATE_DIR = BASE_DIR / "templatesL"
STATIC_DIR = BASE_DIR / "staticL"
UPLOAD_DIR = BASE_DIR / "uploadsL"

TEMPLATE_DIR.mkdir(exist_ok=True)
STATIC_DIR.mkdir(exist_ok=True)
UPLOAD_DIR.mkdir(exist_ok=True)

app = FastAPI(title="LifeOS", version="1.0.0")

app.mount(
    "/static",
    StaticFiles(directory=str(STATIC_DIR)),
    name="static"
)

app.mount(
    "/uploads",
    StaticFiles(directory=str(UPLOAD_DIR)),
    name="uploads"
)


# ==========================================
# DATABASE CONNECTION
# ==========================================

def get_db():
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def ensure_column(cursor, table, column, definition):
    cursor.execute(f"PRAGMA table_info({table})")
    existing = [row["name"] for row in cursor.fetchall()]

    if column not in existing:
        cursor.execute(
            f"ALTER TABLE {table} ADD COLUMN {column} {definition}"
        )


def initialize_database():
    connection = get_db()
    cursor = connection.cursor()

    # Tasks
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL DEFAULT '',
            date TEXT DEFAULT '',
            priority INTEGER DEFAULT 3,
            completed INTEGER DEFAULT 0,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # Migrate old tasks table without deleting existing records
    ensure_column(cursor, "tasks", "title", "TEXT DEFAULT ''")
    ensure_column(cursor, "tasks", "date", "TEXT DEFAULT ''")
    ensure_column(cursor, "tasks", "priority", "INTEGER DEFAULT 3")
    ensure_column(cursor, "tasks", "completed", "INTEGER DEFAULT 0")
    ensure_column(
        cursor,
        "tasks",
        "created_at",
        "TEXT DEFAULT CURRENT_TIMESTAMP"
    )

    # Files
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS files (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            filename TEXT DEFAULT '',
            original_name TEXT DEFAULT '',
            uploaded_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    """)

    ensure_column(cursor, "files", "filename", "TEXT DEFAULT ''")
    ensure_column(cursor, "files", "original_name", "TEXT DEFAULT ''")
    ensure_column(
        cursor,
        "files",
        "uploaded_at",
        "TEXT DEFAULT CURRENT_TIMESTAMP"
    )

    # Journal
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS journal (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT DEFAULT '',
            mood TEXT DEFAULT '',
            content TEXT DEFAULT '',
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    """)

    ensure_column(cursor, "journal", "title", "TEXT DEFAULT ''")
    ensure_column(cursor, "journal", "mood", "TEXT DEFAULT ''")
    ensure_column(cursor, "journal", "content", "TEXT DEFAULT ''")
    ensure_column(
        cursor,
        "journal",
        "created_at",
        "TEXT DEFAULT CURRENT_TIMESTAMP"
    )

    # Settings
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS settings (
            key TEXT PRIMARY KEY,
            value TEXT DEFAULT ''
        )
    """)

    ensure_column(cursor, "settings", "key", "TEXT DEFAULT ''")
    ensure_column(cursor, "settings", "value", "TEXT DEFAULT ''")

    connection.commit()
    connection.close()


initialize_database()


# ==========================================
# DATABASE HELPERS
# ==========================================

def rows_to_list(rows):
    return [dict(row) for row in rows]


def get_task(task_id):
    connection = get_db()
    row = connection.execute(
        "SELECT * FROM tasks WHERE id = ?",
        (task_id,)
    ).fetchone()
    connection.close()
    return row


def get_settings():
    connection = get_db()

    rows = connection.execute(
        "SELECT key, value FROM settings"
    ).fetchall()

    connection.close()

    result = {
        "language": "fa",
        "calendar": "jalali",
        "theme": "dark"
    }

    for row in rows:
        result[row["key"]] = row["value"]

    return result


# ==========================================
# REQUEST MODELS
# ==========================================

class TaskCreate(BaseModel):
    title: str
    date: Optional[str] = ""
    priority: Optional[int] = 3
    completed: Optional[bool] = False


class TaskUpdate(BaseModel):
    title: Optional[str] = None
    date: Optional[str] = None
    priority: Optional[int] = None
    completed: Optional[bool] = None


class JournalCreate(BaseModel):
    title: Optional[str] = ""
    mood: Optional[str] = ""
    content: Optional[str] = ""


class AssistantMessage(BaseModel):
    message: str


# ==========================================
# HOME PAGE
# ==========================================

@app.get("/", response_class=HTMLResponse)
async def home():
    html_file = TEMPLATE_DIR / "indexL.html"

    if not html_file.exists():
        raise HTTPException(
            status_code=500,
            detail="templatesL/indexL.html not found"
        )

    return HTMLResponse(
        html_file.read_text(encoding="utf-8")
    )


@app.get("/health")
async def health():
    return {"status": "ok", "app": "LifeOS"}


# ==========================================
# TASK ROUTES
# ==========================================

@app.get("/api/tasks")
async def list_tasks():
    connection = get_db()

    rows = connection.execute("""
        SELECT id, title, date, priority, completed, created_at
        FROM tasks
        ORDER BY
            CASE WHEN date = '' OR date IS NULL THEN 1 ELSE 0 END,
            date ASC,
            priority DESC
    """).fetchall()

    connection.close()

    return {"tasks": rows_to_list(rows)}


@app.post("/api/tasks")
async def create_task(task: TaskCreate):
    title = task.title.strip()

    if not title:
        raise HTTPException(
            status_code=400,
            detail="Task title cannot be empty"
        )

    priority = max(1, min(5, int(task.priority or 3)))

    connection = get_db()

    cursor = connection.execute("""
        INSERT INTO tasks (
            title,
            date,
            priority,
            completed
        )
        VALUES (?, ?, ?, ?)
    """, (
        title,
        task.date or "",
        priority,
        int(task.completed or False)
    ))

    task_id = cursor.lastrowid

    connection.commit()

    row = connection.execute(
        "SELECT * FROM tasks WHERE id = ?",
        (task_id,)
    ).fetchone()

    connection.close()

    return dict(row)


@app.put("/api/tasks/{task_id}")
@app.patch("/api/tasks/{task_id}")
async def update_task(task_id: int, task: TaskUpdate):
    connection = get_db()

    existing = connection.execute(
        "SELECT * FROM tasks WHERE id = ?",
        (task_id,)
    ).fetchone()

    if not existing:
        connection.close()
        raise HTTPException(status_code=404, detail="Task not found")

    updates = task.model_dump(exclude_unset=True)

    allowed = {"title", "date", "priority", "completed"}

    for key in list(updates.keys()):
        if key not in allowed:
            updates.pop(key)

    if "completed" in updates:
        updates["completed"] = int(bool(updates["completed"]))

    if "priority" in updates:
        updates["priority"] = max(
            1,
            min(5, int(updates["priority"]))
        )

    if "title" in updates and updates["title"] is not None:
        updates["title"] = updates["title"].strip()

    if updates:
        assignments = ", ".join(
            f"{column} = ?" for column in updates
        )

        values = list(updates.values())
        values.append(task_id)

        connection.execute(
            f"UPDATE tasks SET {assignments} WHERE id = ?",
            values
        )

    connection.commit()

    row = connection.execute(
        "SELECT * FROM tasks WHERE id = ?",
        (task_id,)
    ).fetchone()

    connection.close()

    return dict(row)


@app.delete("/api/tasks/{task_id}")
async def delete_task(task_id: int):
    connection = get_db()

    cursor = connection.execute(
        "DELETE FROM tasks WHERE id = ?",
        (task_id,)
    )

    connection.commit()
    connection.close()

    if cursor.rowcount == 0:
        raise HTTPException(status_code=404, detail="Task not found")

    return {"success": True}


# ==========================================
# FILE ROUTES
# ==========================================

@app.get("/api/files")
async def list_files():
    connection = get_db()

    rows = connection.execute("""
        SELECT * FROM files
        ORDER BY id DESC
    """).fetchall()

    connection.close()

    result = []

    for row in rows:
        item = dict(row)
        filename = item.get("filename", "")

        item["url"] = f"/uploads/{filename}" if filename else ""
        result.append(item)

    return {"files": result}


@app.post("/api/files")
async def upload_files(files: list[UploadFile] = File(...)):
    uploaded = []
    connection = get_db()

    try:
        for file in files:
            if not file.filename:
                continue

            extension = Path(file.filename).suffix
            stored_name = f"{uuid.uuid4().hex}{extension}"
            destination = UPLOAD_DIR / stored_name

            content = await file.read()

            if len(content) > 25 * 1024 * 1024:
                raise HTTPException(
                    status_code=413,
                    detail=f"{file.filename} is larger than 25 MB"
                )

            destination.write_bytes(content)

            cursor = connection.execute("""
                INSERT INTO files (filename, original_name)
                VALUES (?, ?)
            """, (
                stored_name,
                file.filename
            ))

            uploaded.append({
                "id": cursor.lastrowid,
                "filename": stored_name,
                "original_name": file.filename,
                "url": f"/uploads/{stored_name}"
            })

    except Exception:
        connection.rollback()
        connection.close()
        raise

    connection.commit()
    connection.close()

    return {"success": True, "files": uploaded}


@app.delete("/api/files/{file_id}")
async def delete_file(file_id: int):
    connection = get_db()

    row = connection.execute(
        "SELECT * FROM files WHERE id = ?",
        (file_id,)
    ).fetchone()

    if not row:
        connection.close()
        raise HTTPException(status_code=404, detail="File not found")

    filename = row["filename"]

    connection.execute(
        "DELETE FROM files WHERE id = ?",
        (file_id,)
    )

    connection.commit()
    connection.close()

    if filename:
        file_path = UPLOAD_DIR / filename

        if file_path.exists():
            file_path.unlink()

    return {"success": True}


# ==========================================
# JOURNAL ROUTES
# ==========================================

@app.get("/api/journal")
async def list_journal():
    connection = get_db()

    rows = connection.execute("""
        SELECT * FROM journal
        ORDER BY id DESC
    """).fetchall()

    connection.close()

    return {"entries": rows_to_list(rows)}


@app.post("/api/journal")
async def create_journal_entry(entry: JournalCreate):
    connection = get_db()

    cursor = connection.execute("""
        INSERT INTO journal (title, mood, content)
        VALUES (?, ?, ?)
    """, (
        entry.title or "",
        entry.mood or "",
        entry.content or ""
    ))

    entry_id = cursor.lastrowid

    connection.commit()

    row = connection.execute(
        "SELECT * FROM journal WHERE id = ?",
        (entry_id,)
    ).fetchone()

    connection.close()

    return dict(row)


@app.delete("/api/journal/{entry_id}")
async def delete_journal_entry(entry_id: int):
    connection = get_db()

    cursor = connection.execute(
        "DELETE FROM journal WHERE id = ?",
        (entry_id,)
    )

    connection.commit()
    connection.close()

    if cursor.rowcount == 0:
        raise HTTPException(status_code=404, detail="Entry not found")

    return {"success": True}


# ==========================================
# STATISTICS
# ==========================================

@app.get("/api/stats")
async def get_stats():
    connection = get_db()

    total = connection.execute(
        "SELECT COUNT(*) FROM tasks"
    ).fetchone()[0]

    completed = connection.execute(
        "SELECT COUNT(*) FROM tasks WHERE completed = 1"
    ).fetchone()[0]

    pending = total - completed

    connection.close()

    rate = round((completed / total) * 100) if total else 0

    return {
        "total": total,
        "completed": completed,
        "pending": pending,
        "rate": rate
    }


# ==========================================
# SETTINGS
# ==========================================

@app.get("/api/settings")
async def read_settings():
    return get_settings()


@app.put("/api/settings")
async def update_settings(request: Request):
    try:
        data = await request.json()
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid JSON")

    allowed = {"language", "calendar", "theme"}

    connection = get_db()

    for key, value in data.items():
        if key not in allowed:
            continue

        connection.execute("""
            INSERT INTO settings (key, value)
            VALUES (?, ?)
            ON CONFLICT(key)
            DO UPDATE SET value = excluded.value
        """, (key, str(value)))

    connection.commit()
    connection.close()

    return get_settings()


# ==========================================
# ASSISTANT
# ==========================================

@app.post("/api/assistant")
async def assistant(message: AssistantMessage):
    user_message = message.message.strip()

    if not user_message:
        raise HTTPException(
            status_code=400,
            detail="Message cannot be empty"
        )

    reply = (
        "پیامت دریافت شد. در نسخه فعلی LifeOS، "
        "دستیار هنوز به سرویس هوش مصنوعی متصل نشده است. "
        "فعلاً می‌توانی از بخش تسک‌ها برای مدیریت برنامه‌هایت استفاده کنی."
    )

    return {
        "reply": reply,
        "success": True
    }


# ==========================================
# STARTUP MESSAGE
# ==========================================

@app.on_event("startup")
async def startup_event():
    print("------------------------------------")
    print("LifeOS server started successfully")
    print(f"Database: {DB_PATH}")
    print(f"Uploads: {UPLOAD_DIR}")
    print("------------------------------------")

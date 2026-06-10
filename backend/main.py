from fastapi import FastAPI, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from database import get_pg_session, get_neo4j_driver
from celery_app import dummy_task

app = FastAPI(title="PALMS Backend API", description="Deterministic business logic API for PALMS")

@app.get("/")
async def root():
    return {"message": "Welcome to PALMS Backend API"}

@app.get("/health")
async def health_check():
    # Placeholder for database connectivity checks
    return {"status": "ok"}

@app.post("/trigger-dummy-task")
async def trigger_task(x: int, y: int):
    # Triggers a background celery task via Redis
    task = dummy_task.delay(x, y)
    return {"task_id": task.id, "status": "processing asynchronously"}

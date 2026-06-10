# PALMS (Personal Adaptive Learning Management System)

PALMS is a monorepo that strictly separates deterministic software engineering from adaptive AI logic. 

## Architecture Overview

The system is containerized using Docker and is composed of the following services:

### 1. Frontend (`/frontend`)
- **Tech Stack**: Next.js (React), Tailwind CSS.
- **Role**: Provides the user interface, including a persistent Split-Pane Sidebar (Markdown Notes, Live Chat, Code Playground) and a Video Player Interface.
- **Communication**: Interacts with the backend via REST/GraphQL/WebSockets.

### 2. Backend (`/backend`)
- **Tech Stack**: Python, FastAPI.
- **Role**: Handles deterministic business logic, user authentication, and data management.
- **Data Stores**:
  - **PostgreSQL**: For relational data (users, metadata).
  - **Neo4j**: For the neuro-symbolic Knowledge Graph.
  - **Redis**: As a message broker and caching layer.
- **Async Processing**: Uses Celery to handle background asynchronous tasks without blocking the UI.

### 3. AI Pipeline (`/ai-pipeline`)
- **Tech Stack**: Python.
- **Role**: The cognitive engine. Isolated from web engineering.
- **Components**:
  - Visual preprocessing pipeline (change-detection, OCR).
  - Inference engine wrapper for hosting localized, quantized Small Language Models (SLMs).

## Running the Application

Ensure Docker and Docker Compose are installed.

```bash
docker-compose up --build
```

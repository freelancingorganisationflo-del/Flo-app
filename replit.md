# HELIOS - Personal Assistant AI

Helios provides chat, memory, tasks, knowledge search, web research, coding,
vision, voice, and automation tools.

## Stack

- **Frontend:** React 18 + TypeScript + Tailwind CSS
- **Backend:** FastAPI + SQLAlchemy
- **Build tool:** Vite

## Running the app

```bash
./helios/start.sh
```

The frontend starts on port 5001 and the backend starts on port 8000. The
Replit workflow "Start application" runs both automatically.

## Required secrets

| Secret | Purpose |
|---|---|
| `USER_LLM_API_KEY` | API key for the configured OpenAI-compatible LLM provider |
| `USER_LLM_BASE_URL` | Provider API base URL |
| `USER_LLM_MODEL` | Default chat model |
| `JWT_SECRET` | Long random secret for signing authentication tokens |
| `DATABASE_URL` | Optional PostgreSQL URL; SQLite is used by default |

## Project structure

```text
helios/frontend/src/  React UI
helios/backend/app/   FastAPI API, auth, chat, memory, tasks, RAG, and workers
```

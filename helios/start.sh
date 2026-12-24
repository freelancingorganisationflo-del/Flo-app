#!/bin/bash
set -e

# Start Helios backend
(
  cd "$(dirname "$0")/backend"
  export USER_LLM_API_KEY="${USER_LLM_API_KEY:-}"
  if [ -z "${JWT_SECRET:-}" ]; then
    export JWT_SECRET="$(python3 -c 'import secrets; print(secrets.token_urlsafe(48))')"
  fi
  uvicorn app.main:app --host 0.0.0.0 --port 8000
) &
BACKEND_PID=$!

# Start frontend (exposed preview port)
(
  cd "$(dirname "$0")/frontend"
    npm run dev
) &
FRONTEND_PID=$!

cleanup() {
  kill $BACKEND_PID $FRONTEND_PID 2>/dev/null || true
}
trap cleanup EXIT

wait

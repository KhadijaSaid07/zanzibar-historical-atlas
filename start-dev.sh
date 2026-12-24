#!/usr/bin/env bash
set -e

echo "Starting Zanzibar Historical Atlas..."
echo "Frontend: http://127.0.0.1:5173/"
echo "Backend:  http://localhost:8080/api/v1/health"

if [ -z "$DB_PASSWORD" ]; then
  read -r -s -p "PostgreSQL password for postgres: " DB_PASSWORD
  echo ""
fi

(cd backend && DB_USERNAME="${DB_USERNAME:-postgres}" DB_PASSWORD="$DB_PASSWORD" mvn spring-boot:run) &
BACKEND_PID=$!

(cd frontend && npm run dev -- --host 127.0.0.1) &
FRONTEND_PID=$!

trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null || true" EXIT
wait

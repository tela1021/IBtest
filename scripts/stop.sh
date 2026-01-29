#!/bin/bash

# Configuration
PID_FILE=".app.pid"
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

cd "$PROJECT_DIR"

if [ -f "$PID_FILE" ]; then
    PID=$(cat "$PID_FILE")
    echo "Stopping application (PID: $PID)..."
    kill $PID
    rm "$PID_FILE"
    echo "Application stopped."
else
    echo "Application is not running (no PID file found)."
fi

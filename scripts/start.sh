#!/bin/bash

# Configuration
PID_FILE=".app.pid"
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

cd "$PROJECT_DIR"

if [ -f "$PID_FILE" ]; then
    PID=$(cat "$PID_FILE")
    if ps -p $PID > /dev/null; then
        echo "Application is already running (PID: $PID)"
        exit 1
    else
        rm "$PID_FILE"
    fi
fi

echo "Starting Elcoin IB Dashboard..."
# Use nohup to keep it running and redirect output to log
nohup npm run dev > app.log 2>&1 &
echo $! > "$PID_FILE"

echo "Application started in background (PID: $(cat $PID_FILE))"
echo "Logs available in app.log"

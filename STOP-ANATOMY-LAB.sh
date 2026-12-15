#!/bin/bash
# Anatomy Lab AI — Linux Stop Script

SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" &> /dev/null && pwd )"
cd "$SCRIPT_DIR"

echo "Stopping Anatomy Lab AI local servers..."

if [ -f pids/backend.pid ]; then
    kill -9 $(cat pids/backend.pid) 2>/dev/null
    rm -f pids/backend.pid
    echo "Stopped PHP Backend process"
fi

if [ -f pids/frontend.pid ]; then
    kill -9 $(cat pids/frontend.pid) 2>/dev/null
    rm -f pids/frontend.pid
    echo "Stopped Frontend process"
fi

echo "Anatomy Lab AI local servers stopped successfully!"

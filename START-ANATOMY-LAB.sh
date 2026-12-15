#!/bin/bash
# Anatomy Lab AI — Linux One-Click Launcher

SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" &> /dev/null && pwd )"
cd "$SCRIPT_DIR"

mkdir -p logs pids

echo "=========================================================="
echo "           ANATOMY LAB AI — LOCAL LAUNCHER               "
echo "=========================================================="
echo ""

# 1. Check Node & PHP
if ! command -v node &> /dev/null; then
    echo "[X] ERROR: Node.js is not installed."
    exit 1
fi

# 2. Check Frontend Node Modules
if [ ! -d "frontend/node_modules" ]; then
    echo "[!] Installing frontend dependencies..."
    cd frontend && npm install && cd ..
fi

# 3. Start PHP Backend on Port 8000 if PHP exists
if command -v php &> /dev/null; then
    php -S localhost:8000 backend/router.php > logs/backend.log 2>&1 &
    echo $! > pids/backend.pid
    echo "✓ PHP REST API Backend started on http://localhost:8000 (PID: $(cat pids/backend.pid))"
fi

# 4. Start React Frontend on Port 5173
cd frontend
npm run dev > ../logs/frontend.log 2>&1 &
echo $! > ../pids/frontend.pid
cd ..
echo "✓ React Vite Frontend started on http://localhost:5173 (PID: $(cat pids/frontend.pid))"

sleep 3

# 5. Open Browser
if command -v xdg-open &> /dev/null; then
    xdg-open "http://localhost:5173"
elif command -v open &> /dev/null; then
    open "http://localhost:5173"
fi

echo ""
echo "=========================================================="
echo "         ANATOMY LAB AI RUNNING SUCCESSFULLY!             "
echo "=========================================================="
echo "   Frontend URL : http://localhost:5173"
echo "   Backend API  : http://localhost:8000/api/v1/"
echo "   Log Dir      : ./logs/"
echo ""
echo " To stop the server, run ./STOP-ANATOMY-LAB.sh"
echo "=========================================================="

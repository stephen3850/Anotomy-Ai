# Anatomy Lab AI — One-Click Local Setup & Launcher Guide

This document explains how to launch and run **Anatomy Lab AI** locally with a single click.

---

## 1. Quick Launch (One-Click)

### Windows
1. Double-click `START-ANATOMY-LAB.bat` in the project root folder.
2. The launcher automatically:
   - Verifies Node.js, npm, PHP CLI, and MySQL service.
   - Starts the PHP REST API backend on `http://localhost:8000`.
   - Starts the React Vite frontend on `http://localhost:5173`.
   - Performs service health checks.
   - Opens your default web browser to `http://localhost:5173`.
3. To stop the application, double-click `STOP-ANATOMY-LAB.bat`.

### Syntax Validation
All PowerShell scripts (`start-local.ps1`, `check-environment.ps1`, `setup-local.ps1`) undergo mandatory AST parser validation via `[System.Management.Automation.Language.Parser]::ParseFile()` to ensure zero parser errors across PowerShell environments.

### Linux / macOS
1. Open a terminal in the project directory.
2. Make scripts executable (first time only):
   ```bash
   chmod +x START-ANATOMY-LAB.sh STOP-ANATOMY-LAB.sh
   ```
3. Run `./START-ANATOMY-LAB.sh` or double-click `START-ANATOMY-LAB.sh`.
4. To stop the application, run `./STOP-ANATOMY-LAB.sh`.

---

## 2. Ports & System Architecture

| Component | URL / Port | Script / Entry Point |
| :--- | :--- | :--- |
| **React Frontend** | `http://localhost:5173` | `cd frontend && npm run dev` |
| **PHP REST API** | `http://localhost:8000/api/v1/` | `php -S localhost:8000 backend/router.php` |
| **MySQL Database** | `127.0.0.1:3306` | `anatomy_lab_ai` database schema |
| **Log Files** | `./logs/` | `frontend.log`, `backend.log` |
| **Process PIDs** | `./pids/` | `frontend.pid`, `backend.pid` |

---

## 3. Configuring Gemini API Credentials

1. Open `.env` in the project root folder (or create it if absent).
2. Set your Google Gemini API key:
   ```env
   GEMINI_API_KEY=AIzaSy...your_gemini_api_key
   ```
3. If no API key is set, Anatomy Lab AI operates in **Demonstration Mode** with rich local sample datasets so all features remain fully functional.

---

## 4. Troubleshooting & FAQ

- **Port 5173 or 8000 in use**: Run `STOP-ANATOMY-LAB.bat` to terminate any previous instance.
- **MySQL Connection Failed**: Ensure XAMPP/WAMP or MySQL service is started. If MySQL is offline, the app operates seamlessly in Demonstration Persistence Mode.
- **PowerShell Execution Policy Error**: `START-ANATOMY-LAB.bat` uses `-ExecutionPolicy Bypass` to prevent policy blocks.

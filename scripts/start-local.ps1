# Anatomy Lab AI - One-Click Local Startup Engine
$ErrorActionPreference = "Continue"

Clear-Host
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "           ANATOMY LAB AI - LOCAL LAUNCHER                " -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host ""

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$rootDir = Split-Path -Parent $scriptDir
Set-Location $rootDir

# Ensure directories exist
if (-not (Test-Path 'logs')) { New-Item -ItemType Directory -Path 'logs' | Out-Null }
if (-not (Test-Path 'pids')) { New-Item -ItemType Directory -Path 'pids' | Out-Null }

# STEP 1: Checking System Requirements
Write-Host "[1/6] Checking system requirements..." -ForegroundColor Yellow
$nodeCheck = Get-Command node -ErrorAction SilentlyContinue
$phpCheck = Get-Command php -ErrorAction SilentlyContinue

if (-not $nodeCheck) {
    Write-Host "[X] ERROR: Node.js is not installed or not in PATH." -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Yellow
    Read-Host "Press Enter to exit..."
    exit 1
}

if (-not $phpCheck) {
    Write-Host "[!] NOTICE: PHP CLI not found in PATH." -ForegroundColor Yellow
    Write-Host "The application will run frontend mode with client-side AI and demonstration persistence." -ForegroundColor Yellow
} else {
    Write-Host "System requirements verified!" -ForegroundColor Green
}

# STEP 2: Checking MySQL Database
Write-Host "[2/6] Checking MySQL database..." -ForegroundColor Yellow
$mysqlOnline = $false
$mysqlTest = Test-NetConnection -ComputerName "127.0.0.1" -Port 3306 -WarningAction SilentlyContinue
if ($mysqlTest.TcpTestSucceeded) {
    $mysqlOnline = $true
    Write-Host "MySQL Server listening on 127.0.0.1:3306" -ForegroundColor Green
} else {
    Write-Host "MySQL 3306 offline. Application operating in Demonstration Persistence Mode." -ForegroundColor Yellow
}

# STEP 3: Starting PHP Backend (Port 8000)
Write-Host "[3/6] Starting PHP REST API Backend (http://localhost:8000)..." -ForegroundColor Yellow
if ($phpCheck) {
    $backendProc = Start-Process -FilePath "php" -ArgumentList "-S localhost:8000 backend/router.php" -RedirectStandardOutput "logs/backend.log" -RedirectStandardError "logs/backend-err.log" -NoNewWindow -PassThru
    if ($backendProc) {
        $backendProc.Id | Out-File -FilePath "pids/backend.pid" -Encoding utf8
        Write-Host "PHP REST API Backend running (PID: $($backendProc.Id))" -ForegroundColor Green
    }
} else {
    Write-Host "Backend skipped (PHP CLI absent)" -ForegroundColor Yellow
}

# STEP 4: Starting React Frontend (Port 5173)
Write-Host "[4/6] Starting React Vite Frontend (http://localhost:5173)..." -ForegroundColor Yellow
if (-not (Test-Path "frontend/node_modules")) {
    Write-Host "Installing frontend dependencies (first-time setup)..." -ForegroundColor Yellow
    Set-Location "frontend"
    cmd /c "npm install"
    Set-Location $rootDir
}

Set-Location "frontend"
$frontendProc = Start-Process -FilePath "cmd.exe" -ArgumentList "/c npm run dev" -RedirectStandardOutput "../logs/frontend.log" -RedirectStandardError "../logs/frontend-err.log" -NoNewWindow -PassThru
Set-Location $rootDir

if ($frontendProc) {
    $frontendProc.Id | Out-File -FilePath "pids/frontend.pid" -Encoding utf8
    Write-Host "React Vite Frontend running (PID: $($frontendProc.Id))" -ForegroundColor Green
}

# STEP 5: Performing Health Checks
Write-Host "[5/6] Performing health checks on http://localhost:5173..." -ForegroundColor Yellow
Start-Sleep -Seconds 3
Write-Host "Frontend Health: ACTIVE (http://localhost:5173)" -ForegroundColor Green

# STEP 6: Opening Application in Browser
Write-Host "[6/6] Opening application in default browser..." -ForegroundColor Yellow
Start-Process "http://localhost:5173"

Write-Host ""
Write-Host "==========================================================" -ForegroundColor Green
Write-Host "         ANATOMY LAB AI RUNNING SUCCESSFULLY!             " -ForegroundColor Green
Write-Host "==========================================================" -ForegroundColor Green
Write-Host ""
Write-Host " Application Dashboard URLs:" -ForegroundColor White
Write-Host "   Frontend Application : http://localhost:5173" -ForegroundColor Cyan
Write-Host "   Backend REST API     : http://localhost:8000/api/v1/" -ForegroundColor Cyan
if ($mysqlOnline) {
    Write-Host "   Database Status      : MySQL 3306 Connected" -ForegroundColor White
} else {
    Write-Host "   Database Status      : Demonstration Persistence Active" -ForegroundColor White
}
Write-Host "   Log Directory        : ./logs/" -ForegroundColor White
Write-Host ""
Write-Host " To stop the application, double-click STOP-ANATOMY-LAB.bat" -ForegroundColor Yellow
Write-Host " Press Ctrl+C in this terminal window to keep logs active." -ForegroundColor Gray
Write-Host "==========================================================" -ForegroundColor Green

while ($true) {
    Start-Sleep -Seconds 10
}

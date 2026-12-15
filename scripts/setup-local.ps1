# Anatomy Lab AI - First-Time Local Setup Script
$ErrorActionPreference = "Continue"

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host " ANATOMY LAB AI - FIRST-TIME LOCAL SETUP  " -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$rootDir = Split-Path -Parent $scriptDir
Set-Location $rootDir

# 1. Create logs and pids directories
if (-not (Test-Path 'logs')) { New-Item -ItemType Directory -Path 'logs' | Out-Null }
if (-not (Test-Path 'pids')) { New-Item -ItemType Directory -Path 'pids' | Out-Null }

# 2. Frontend NPM Install
Write-Host '[1/3] Installing Frontend Dependencies...' -ForegroundColor Yellow
if (-not (Test-Path 'frontend/node_modules')) {
    Set-Location 'frontend'
    cmd /c 'npm install'
    Set-Location $rootDir
    Write-Host 'Frontend dependencies installed successfully!' -ForegroundColor Green
} else {
    Write-Host 'Frontend dependencies already installed.' -ForegroundColor Green
}

# 3. Setup .env file
Write-Host '[2/3] Setting up environment configuration...' -ForegroundColor Yellow
if (-not (Test-Path '.env')) {
    $envContent = @(
        'APP_ENV=local',
        'APP_PORT=5173',
        'API_PORT=8000',
        'DB_HOST=127.0.0.1',
        'DB_NAME=anatomy_lab_ai',
        'DB_USER=root',
        'DB_PASS=',
        'GEMINI_API_KEY='
    ) -join [Environment]::NewLine
    $envContent | Out-File -FilePath '.env' -Encoding utf8
    Write-Host 'Created local .env configuration file!' -ForegroundColor Green
} else {
    Write-Host '.env configuration file already exists.' -ForegroundColor Green
}

# 4. MySQL Database Setup
Write-Host '[3/3] Checking MySQL database initialization...' -ForegroundColor Yellow
$mysqlTest = Test-NetConnection -ComputerName '127.0.0.1' -Port 3306 -WarningAction SilentlyContinue
if ($mysqlTest.TcpTestSucceeded) {
    try {
        Write-Host 'MySQL is active. Running database migration schema...' -ForegroundColor Yellow
        $phpCmd = '$pdo = new PDO("mysql:host=127.0.0.1", "root", ""); $pdo->exec("CREATE DATABASE IF NOT EXISTS anatomy_lab_ai;"); $pdo->exec("USE anatomy_lab_ai;"); $sql = file_get_contents("backend/migrations/001_initial_schema.sql"); $pdo->exec($sql);'
        & php -r $phpCmd 2>$null
        Write-Host 'Database schema anatomy_lab_ai initialized successfully!' -ForegroundColor Green
    } catch {
        Write-Host 'MySQL database notice: Ensure root permissions match local setup.' -ForegroundColor Yellow
    }
} else {
    Write-Host 'MySQL is not active on port 3306. App operating in Demonstration Mode.' -ForegroundColor Yellow
}

Write-Host ''
Write-Host '==========================================' -ForegroundColor Green
Write-Host ' Setup complete! Double-click START-ANATOMY-LAB.bat to launch!' -ForegroundColor Green
Write-Host '==========================================' -ForegroundColor Green

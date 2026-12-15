# Anatomy Lab AI - Environment Checker Script
$ErrorActionPreference = "Continue"

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host " ANATOMY LAB AI - SYSTEM ENVIRONMENT CHECK" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

$allPassed = $true

# 1. Check Node.js
Write-Host -NoNewline "[1/6] Checking Node.js installation... "
try {
    $nodeVer = & node -v 2>$null
    if ($nodeVer) {
        Write-Host "PASSED ($nodeVer)" -ForegroundColor Green
    } else {
        Write-Host "FAILED (Node.js not found in PATH)" -ForegroundColor Red
        $allPassed = $false
    }
} catch {
    Write-Host "FAILED (Node.js not found)" -ForegroundColor Red
    $allPassed = $false
}

# 2. Check npm
Write-Host -NoNewline "[2/6] Checking npm package manager... "
try {
    $npmVer = & npm -v 2>$null
    if ($npmVer) {
        Write-Host "PASSED ($npmVer)" -ForegroundColor Green
    } else {
        Write-Host "FAILED (npm not found)" -ForegroundColor Red
        $allPassed = $false
    }
} catch {
    Write-Host "FAILED (npm not found)" -ForegroundColor Red
    $allPassed = $false
}

# 3. Check PHP CLI
Write-Host -NoNewline "[3/6] Checking PHP CLI installation... "
try {
    $phpVer = & php -v 2>$null
    if ($phpVer) {
        $firstLine = ($phpVer -split "`n")[0]
        Write-Host "PASSED ($firstLine)" -ForegroundColor Green
    } else {
        Write-Host "FAILED (PHP CLI not found in PATH)" -ForegroundColor Red
        Write-Host "   -> Install PHP 8.2 or add PHP directory to PATH." -ForegroundColor Yellow
        $allPassed = $false
    }
} catch {
    Write-Host "FAILED (PHP CLI not found)" -ForegroundColor Red
    $allPassed = $false
}

# 4. Check MySQL Server Port 3306
Write-Host -NoNewline "[4/6] Checking MySQL Server on port 3306... "
$mysqlTest = Test-NetConnection -ComputerName "127.0.0.1" -Port 3306 -WarningAction SilentlyContinue
if ($mysqlTest.TcpTestSucceeded) {
    Write-Host "PASSED (MySQL Listening on 3306)" -ForegroundColor Green
} else {
    Write-Host "WARNING (MySQL Port 3306 not open)" -ForegroundColor Yellow
    Write-Host "   -> App will use Local Demonstration Mode for data persistence if MySQL is offline." -ForegroundColor Yellow
}

# 5. Check frontend/node_modules
Write-Host -NoNewline "[5/6] Checking Frontend node_modules directory... "
if (Test-Path "frontend/node_modules") {
    Write-Host "PASSED" -ForegroundColor Green
} else {
    Write-Host "WARNING (node_modules missing)" -ForegroundColor Yellow
    Write-Host "   -> Run npm install inside frontend directory" -ForegroundColor Yellow
}

# 6. Check Logs and PIDs directory
Write-Host -NoNewline "[6/6] Checking local logs and PIDs directories... "
if (-not (Test-Path "logs")) { New-Item -ItemType Directory -Path "logs" | Out-Null }
if (-not (Test-Path "pids")) { New-Item -ItemType Directory -Path "pids" | Out-Null }
Write-Host "PASSED" -ForegroundColor Green

Write-Host ""
if ($allPassed) {
    Write-Host "All core environment checks passed successfully!" -ForegroundColor Green
} else {
    Write-Host "Environment checks completed with warnings." -ForegroundColor Yellow
}

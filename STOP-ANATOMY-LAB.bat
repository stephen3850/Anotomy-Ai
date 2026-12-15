@echo off
title Anatomy Lab AI — Stop Local Server
cd /d "%~dp0"
echo Stopping Anatomy Lab AI local servers...

powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "^
  if (Test-Path 'pids/backend.pid') { ^
    \$pidNum = Get-Content 'pids/backend.pid'; ^
    Stop-Process -Id \$pidNum -Force -ErrorAction SilentlyContinue; ^
    Remove-Item 'pids/backend.pid' -Force -ErrorAction SilentlyContinue; ^
    Write-Host 'Stopped PHP Backend process (\$pidNum)'; ^
  }; ^
  if (Test-Path 'pids/frontend.pid') { ^
    \$pidNum = Get-Content 'pids/frontend.pid'; ^
    Stop-Process -Id \$pidNum -Force -ErrorAction SilentlyContinue; ^
    Remove-Item 'pids/frontend.pid' -Force -ErrorAction SilentlyContinue; ^
    Write-Host 'Stopped Frontend process (\$pidNum)'; ^
  }; ^
  Get-Process -Name 'php' -ErrorAction SilentlyContinue | Where-Object { \$_.CommandLine -like '*router.php*' } | Stop-Process -Force -ErrorAction SilentlyContinue; ^
  Write-Host 'Anatomy Lab AI local servers stopped successfully!'; ^
"

echo.
echo Application stopped.
pause

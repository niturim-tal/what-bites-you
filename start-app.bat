@echo off
title What Bites You - Dev Server
cd /d "%~dp0"
set "PATH=C:\Program Files\nodejs;%PATH%"

echo Starting "What Bites You?" app...
echo Your browser will open automatically. Keep this window open while using the app.
echo Close this window (or press Ctrl+C) when you want to stop the server.
echo.

if not exist "node_modules" (
    echo Installing dependencies for the first time...
    call npm.cmd install
    if errorlevel 1 (
        echo.
        echo Failed to install dependencies. Make sure Node.js is installed and you have internet access.
        pause
        exit /b 1
    )
)

call npm.cmd run dev -- --open

if errorlevel 1 (
    echo.
    echo Failed to start the server. Make sure Node.js is installed.
    pause
)

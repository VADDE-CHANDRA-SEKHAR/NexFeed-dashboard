@echo off
echo.
echo  NexFeed -- Setup and Launch
echo ==============================
echo.

node --version >nul 2>&1
IF %ERRORLEVEL% NEQ 0 (
  echo ERROR: Node.js not found. Install from https://nodejs.org (v18+)
  pause
  exit /b 1
)

echo Installing dependencies...
npm install --legacy-peer-deps

if not exist .env.local (
  copy .env.local.example .env.local
  echo Created .env.local
)

echo.
echo Starting NexFeed on http://localhost:3000
echo Press Ctrl+C to stop
echo.
npm run dev

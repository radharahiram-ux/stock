@echo off
REM StockTrader - Run Both Backend and Frontend
REM This script starts the backend and frontend automatically

echo.
echo ====================================================================
echo          STOCKTRADER - Starting Backend and Frontend
echo ====================================================================
echo.

REM Check if we're in the right directory
if not exist "package.json" (
    echo ERROR: Please run this file from the frontend directory
    echo Location: c:\Users\Kavya\OneDrive\Desktop\frontend\
    pause
    exit /b 1
)

echo [1/3] Installing dependencies (if needed)...
echo.

REM Install frontend dependencies if node_modules doesn't exist
if not exist "node_modules" (
    echo Installing frontend dependencies...
    call npm install
    if errorlevel 1 (
        echo ERROR: Failed to install frontend dependencies
        pause
        exit /b 1
    )
)

REM Install backend dependencies if backend/node_modules doesn't exist
if not exist "backend\node_modules" (
    echo Installing backend dependencies...
    cd backend
    call npm install
    if errorlevel 1 (
        echo ERROR: Failed to install backend dependencies
        cd ..
        pause
        exit /b 1
    )
    cd ..
)

echo.
echo [2/3] Starting Backend Server...
echo.

REM Start backend in a new window
start "StockTrader Backend" cmd /k "cd backend && npm start"

timeout /t 3

echo.
echo [3/3] Starting Frontend Server...
echo.

REM Start frontend in a new window
start "StockTrader Frontend" cmd /k "npm start"

echo.
echo ====================================================================
echo          ✅ Both servers are starting!
echo ====================================================================
echo.
echo Backend:  http://localhost:4000
echo Frontend: http://localhost:3000
echo.
echo Browser will open automatically when ready...
echo.
echo NOTE: Keep both windows open while using the app!
echo ====================================================================
echo.

pause

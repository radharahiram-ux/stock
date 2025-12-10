# StockTrader - Run Backend and Frontend
# This PowerShell script starts both servers automatically

Write-Host ""
Write-Host "====================================================================" -ForegroundColor Cyan
Write-Host "     STOCKTRADER - Starting Backend and Frontend" -ForegroundColor Green
Write-Host "====================================================================" -ForegroundColor Cyan
Write-Host ""

# Check if we're in the right directory
if (-not (Test-Path "package.json")) {
    Write-Host "ERROR: Please run this script from the frontend directory" -ForegroundColor Red
    Write-Host "Location: c:\Users\Kavya\OneDrive\Desktop\frontend\" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "[1/3] Installing dependencies (if needed)..." -ForegroundColor Yellow
Write-Host ""

# Install frontend dependencies if needed
if (-not (Test-Path "node_modules")) {
    Write-Host "Installing frontend dependencies..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERROR: Failed to install frontend dependencies" -ForegroundColor Red
        Read-Host "Press Enter to exit"
        exit 1
    }
}

# Install backend dependencies if needed
if (-not (Test-Path "backend\node_modules")) {
    Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
    Push-Location backend
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERROR: Failed to install backend dependencies" -ForegroundColor Red
        Pop-Location
        Read-Host "Press Enter to exit"
        exit 1
    }
    Pop-Location
}

Write-Host ""
Write-Host "[2/3] Starting Backend Server..." -ForegroundColor Yellow
Write-Host ""

# Start backend in a new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; npm start" -WindowStyle Normal

Start-Sleep -Seconds 3

Write-Host ""
Write-Host "[3/3] Starting Frontend Server..." -ForegroundColor Yellow
Write-Host ""

# Start frontend in a new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm start" -WindowStyle Normal

Write-Host ""
Write-Host "====================================================================" -ForegroundColor Cyan
Write-Host "     ✅ Both servers are starting!" -ForegroundColor Green
Write-Host "====================================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Backend:  http://localhost:4000" -ForegroundColor Magenta
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Magenta
Write-Host ""
Write-Host "Browser will open automatically when ready..." -ForegroundColor Yellow
Write-Host ""
Write-Host "NOTE: Keep both windows open while using the app!" -ForegroundColor Yellow
Write-Host "====================================================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Press Enter to continue..." -ForegroundColor Gray
Read-Host

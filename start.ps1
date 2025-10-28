# Book Inventory Management Application Startup Script
Write-Host "🚀 Starting Book Inventory Management Application..." -ForegroundColor Green
Write-Host ""

# Check if MongoDB is running
Write-Host "📍 Checking MongoDB status..." -ForegroundColor Yellow
$mongoService = Get-Service -Name "MongoDB" -ErrorAction SilentlyContinue

if ($mongoService -eq $null) {
    Write-Host "❌ MongoDB service not found. Please install MongoDB." -ForegroundColor Red
    Read-Host "Press Enter to continue anyway"
} elseif ($mongoService.Status -ne "Running") {
    Write-Host "🔄 Starting MongoDB service..." -ForegroundColor Yellow
    try {
        Start-Service -Name "MongoDB"
        Write-Host "✅ MongoDB started successfully" -ForegroundColor Green
    } catch {
        Write-Host "❌ Failed to start MongoDB. Please start it manually." -ForegroundColor Red
        Write-Host "💡 You can start MongoDB manually with: net start MongoDB" -ForegroundColor Cyan
    }
} else {
    Write-Host "✅ MongoDB is already running" -ForegroundColor Green
}

Write-Host ""

# Get the script directory
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path

# Start Backend
Write-Host "🗄️ Starting Backend Server..." -ForegroundColor Yellow
$backendPath = Join-Path $scriptDir "backend"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendPath'; Write-Host 'Installing backend dependencies...' -ForegroundColor Yellow; npm install; Write-Host 'Starting backend server...' -ForegroundColor Green; npm run dev"

# Wait for backend to start
Write-Host "⏳ Waiting for backend to initialize..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# Start Frontend
Write-Host "🖥️ Starting Frontend Application..." -ForegroundColor Yellow
$frontendPath = Join-Path $scriptDir "frontend"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$frontendPath'; Write-Host 'Installing frontend dependencies...' -ForegroundColor Yellow; npm install; Write-Host 'Starting frontend application...' -ForegroundColor Green; npm start"

Write-Host ""
Write-Host "✅ Application is starting up!" -ForegroundColor Green
Write-Host "📍 Backend will be available at: http://localhost:5000" -ForegroundColor Cyan
Write-Host "📍 Frontend will be available at: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "💡 Both applications will open in separate PowerShell windows." -ForegroundColor Yellow
Write-Host "💡 Close those windows to stop the applications." -ForegroundColor Yellow
Write-Host ""
Write-Host "Press any key to exit this script..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
@echo off
echo 🚀 Starting Book Inventory Management Application...
echo.

echo 📍 Checking if MongoDB is running...
net start | find "MongoDB" >nul
if %errorlevel% neq 0 (
    echo ❌ MongoDB is not running. Starting MongoDB...
    net start MongoDB
    if %errorlevel% neq 0 (
        echo ❌ Failed to start MongoDB. Please start it manually.
        pause
        exit /b 1
    )
) else (
    echo ✅ MongoDB is already running
)

echo.
echo 🗄️ Starting Backend Server...
start "Backend Server" cmd /k "cd /d %~dp0backend && npm install && npm run dev"

echo.
echo ⏳ Waiting for backend to start...
timeout /t 5 /nobreak >nul

echo.
echo 🖥️ Starting Frontend Application...
start "Frontend App" cmd /k "cd /d %~dp0frontend && npm install && npm start"

echo.
echo ✅ Application is starting up!
echo 📍 Backend will be available at: http://localhost:5000
echo 📍 Frontend will be available at: http://localhost:3000
echo.
echo 💡 Press any key to continue monitoring or close this window...
pause >nul
@echo off
echo 🚀 Starting Book Inventory Application...
echo.

echo 📍 Starting Backend Server...
start "Backend" cmd /k "cd /d %~dp0backend && node server-simple.js"

echo ⏳ Waiting 3 seconds for backend to start...
timeout /t 3 /nobreak >nul

echo 📍 Starting Frontend Application...
start "Frontend" cmd /k "cd /d %~dp0frontend && npm start"

echo.
echo ✅ Application starting!
echo 📍 Backend: http://localhost:5000
echo 📍 Frontend: http://localhost:3000
echo.
echo Press any key to exit...
pause >nul
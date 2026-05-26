@echo off
REM Setup script for Pasolini React project

echo.
echo 🏗️  Setting up Pasolini React Project...
echo.

REM Change to script directory
cd /d "%~dp0"

echo 📦 Running setup script...
node setup.mjs

if %ERRORLEVEL% NEQ 0 (
    echo ❌ Setup failed!
    pause
    exit /b 1
)

echo.
echo ✅ Setup complete!
echo Run: npm run dev
echo.
pause

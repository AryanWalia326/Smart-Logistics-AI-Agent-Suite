@echo off
REM Smart Logistics AI - Windows Quick Setup Script

echo ========================================
echo 🚀 Smart Logistics AI Setup for Windows
echo ========================================
echo.

REM Check Python
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python not found. Please install Python 3.11+
    exit /b 1
)

REM Check Node.js
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js not found. Please install Node.js 18+
    exit /b 1
)

echo ✅ Prerequisites check passed
echo.

REM Backend setup
echo 📦 Setting up Backend...
cd backend

REM Create virtual environment
python -m venv venv
echo ✅ Virtual environment created

REM Activate virtual environment
call venv\Scripts\activate.bat

REM Install dependencies
python -m pip install --upgrade pip
pip install -r requirements.txt
echo ✅ Backend dependencies installed

REM Create .env file
if not exist .env (
    copy .env.example .env
    echo ✅ Created .env file
)

cd ..

REM Frontend setup
echo.
echo 🎨 Setting up Frontend...
cd frontend

REM Install dependencies
call npm install
echo ✅ Frontend dependencies installed

REM Create .env.local file
if not exist .env.local (
    copy .env.example .env.local
    echo ✅ Created .env.local file
)

cd ..

REM Final instructions
echo.
echo ========================================
echo ✨ Setup Complete!
echo ========================================
echo.
echo 📝 Next Steps:
echo.
echo 1. Configure backend\.env with your settings
echo 2. Configure frontend\.env.local with API URL
echo.
echo 3. Start Backend:
echo    cd backend
echo    venv\Scripts\activate
echo    uvicorn app.main:app --reload
echo.
echo 4. Start Frontend (in a new terminal):
echo    cd frontend
echo    npm run dev
echo.
echo 5. Or use Docker:
echo    docker-compose up -d
echo.
echo 📚 Access:
echo    Frontend: http://localhost:3000
echo    API Docs: http://localhost:8000/docs
echo.
echo Happy coding! 🚀
pause

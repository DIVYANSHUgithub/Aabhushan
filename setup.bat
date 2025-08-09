@echo off
echo 🚀 Setting up Aabhushan Website Template...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js v18 or higher.
    pause
    exit /b 1
)

echo ✅ Node.js version: 
node --version

REM Install root dependencies
echo 📦 Installing root dependencies...
call npm install

REM Install backend dependencies
echo 📦 Installing backend dependencies...
cd backend
call npm install
cd ..

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
cd frontend
call npm install
cd ..

REM Create backend environment file
echo 🔧 Setting up backend environment...
if not exist "backend\.env" (
    copy "backend\env.example" "backend\.env"
    echo ✅ Created backend\.env file
    echo ⚠️  Please update backend\.env with your configuration
) else (
    echo ✅ backend\.env already exists
)

echo.
echo 🎉 Setup complete!
echo.
echo Next steps:
echo 1. Update backend\.env with your configuration
echo 2. Run 'npm run dev' to start both frontend and backend
echo 3. Frontend will be available at http://localhost:5173
echo 4. Backend will be available at http://localhost:3000
echo.
echo Happy coding! 🚀
pause 
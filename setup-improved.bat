@echo off
echo 🚀 Setting up Aabhushan Website Template (Improved Version)...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js v18 or higher.
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js version: 
node --version

REM Check if npm is working
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not working properly. Please reinstall Node.js.
    pause
    exit /b 1
)

echo ✅ npm version:
npm --version

REM Clear npm cache to avoid conflicts
echo 🧹 Clearing npm cache...
call npm cache clean --force

REM Install root dependencies with error handling
echo 📦 Installing root dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install root dependencies
    echo Trying with --legacy-peer-deps...
    call npm install --legacy-peer-deps
    if %errorlevel% neq 0 (
        echo ❌ Still failed. Please check your internet connection and try again.
        pause
        exit /b 1
    )
)

REM Install backend dependencies with error handling
echo 📦 Installing backend dependencies...
cd backend
if exist "node_modules" (
    echo 🗑️ Removing existing node_modules...
    rmdir /s /q node_modules
)
if exist "package-lock.json" (
    echo 🗑️ Removing existing package-lock.json...
    del package-lock.json
)
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install backend dependencies
    echo Trying with --legacy-peer-deps...
    call npm install --legacy-peer-deps
    if %errorlevel% neq 0 (
        echo ❌ Still failed. Please check your internet connection and try again.
        cd ..
        pause
        exit /b 1
    )
)
cd ..

REM Install frontend dependencies with error handling
echo 📦 Installing frontend dependencies...
cd frontend
if exist "node_modules" (
    echo 🗑️ Removing existing node_modules...
    rmdir /s /q node_modules
)
if exist "package-lock.json" (
    echo 🗑️ Removing existing package-lock.json...
    del package-lock.json
)
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install frontend dependencies
    echo Trying with --legacy-peer-deps...
    call npm install --legacy-peer-deps
    if %errorlevel% neq 0 (
        echo ❌ Still failed. Please check your internet connection and try again.
        cd ..
        pause
        exit /b 1
    )
)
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

REM Verify installations
echo 🔍 Verifying installations...
cd backend
if not exist "node_modules" (
    echo ❌ Backend node_modules not found
    cd ..
    pause
    exit /b 1
)
cd ..

cd frontend
if not exist "node_modules" (
    echo ❌ Frontend node_modules not found
    cd ..
    pause
    exit /b 1
)
cd ..

echo.
echo 🎉 Setup complete successfully!
echo.
echo Next steps:
echo 1. Update backend\.env with your configuration
echo 2. Run 'npm run dev' to start both frontend and backend
echo 3. Frontend will be available at http://localhost:5173
echo 4. Backend will be available at http://localhost:3000
echo.
echo If you encounter any issues:
echo - Try running 'npm cache clean --force'
echo - Delete node_modules and package-lock.json, then run npm install
echo - Check your Node.js version (should be 18+)
echo.
echo Happy coding! 🚀
pause 
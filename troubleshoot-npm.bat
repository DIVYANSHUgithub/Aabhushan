@echo off
echo 🔧 NPM Troubleshooting Tool for Aabhushan Project
echo ================================================

echo.
echo 📋 System Information:
echo Node.js version:
node --version
echo.
echo npm version:
npm --version
echo.
echo Current directory:
cd

echo.
echo 🧹 Step 1: Clearing npm cache...
call npm cache clean --force
echo ✅ Cache cleared

echo.
echo 🔍 Step 2: Checking for common issues...

REM Check if running as administrator
net session >nul 2>&1
if %errorlevel% neq 0 (
    echo ⚠️  Not running as administrator. Some operations might fail.
    echo Consider running this script as administrator.
) else (
    echo ✅ Running as administrator
)

REM Check disk space
for /f "tokens=3" %%a in ('dir /-c 2^>nul ^| find "bytes free"') do set free=%%a
echo Available disk space: %free% bytes

REM Check network connectivity
ping -n 1 registry.npmjs.org >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Cannot reach npm registry. Check your internet connection.
) else (
    echo ✅ Network connectivity to npm registry: OK
)

echo.
echo 🗑️ Step 3: Cleaning up existing installations...

REM Clean root
if exist "node_modules" (
    echo Removing root node_modules...
    rmdir /s /q node_modules
)
if exist "package-lock.json" (
    echo Removing root package-lock.json...
    del package-lock.json
)

REM Clean backend
if exist "backend\node_modules" (
    echo Removing backend node_modules...
    rmdir /s /q backend\node_modules
)
if exist "backend\package-lock.json" (
    echo Removing backend package-lock.json...
    del backend\package-lock.json
)

REM Clean frontend
if exist "frontend\node_modules" (
    echo Removing frontend node_modules...
    rmdir /s /q frontend\node_modules
)
if exist "frontend\package-lock.json" (
    echo Removing frontend package-lock.json...
    del frontend\package-lock.json
)

echo.
echo 📦 Step 4: Installing dependencies with different strategies...

echo.
echo Strategy 1: Normal installation...
call npm install
if %errorlevel% equ 0 (
    echo ✅ Root dependencies installed successfully
    goto :install_backend
) else (
    echo ❌ Normal installation failed, trying legacy peer deps...
    call npm install --legacy-peer-deps
    if %errorlevel% equ 0 (
        echo ✅ Root dependencies installed with --legacy-peer-deps
        goto :install_backend
    ) else (
        echo ❌ Legacy installation also failed, trying force...
        call npm install --force
        if %errorlevel% equ 0 (
            echo ✅ Root dependencies installed with --force
            goto :install_backend
        ) else (
            echo ❌ All installation strategies failed
            goto :error_exit
        )
    )
)

:install_backend
echo.
echo Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo Trying backend with --legacy-peer-deps...
    call npm install --legacy-peer-deps
    if %errorlevel% neq 0 (
        echo Trying backend with --force...
        call npm install --force
        if %errorlevel% neq 0 (
            echo ❌ Backend installation failed
            cd ..
            goto :error_exit
        )
    )
)
cd ..

echo.
echo Installing frontend dependencies...
cd frontend
call npm install
if %errorlevel% neq 0 (
    echo Trying frontend with --legacy-peer-deps...
    call npm install --legacy-peer-deps
    if %errorlevel% neq 0 (
        echo Trying frontend with --force...
        call npm install --force
        if %errorlevel% neq 0 (
            echo ❌ Frontend installation failed
            cd ..
            goto :error_exit
        )
    )
)
cd ..

echo.
echo 🎉 Installation completed successfully!
echo.
echo Verification:
if exist "node_modules" echo ✅ Root node_modules: OK
if exist "backend\node_modules" echo ✅ Backend node_modules: OK
if exist "frontend\node_modules" echo ✅ Frontend node_modules: OK

echo.
echo 🚀 You can now run 'npm run dev' to start the development servers
goto :end

:error_exit
echo.
echo ❌ Installation failed. Here are some additional troubleshooting steps:
echo.
echo 1. Check your Node.js version (should be 18+):
echo    node --version
echo.
echo 2. Try updating npm:
echo    npm install -g npm@latest
echo.
echo 3. Check your internet connection and firewall settings
echo.
echo 4. Try using a different npm registry:
echo    npm config set registry https://registry.npmjs.org/
echo.
echo 5. If using a corporate network, check proxy settings:
echo    npm config set proxy http://your-proxy:port
echo    npm config set https-proxy http://your-proxy:port
echo.
echo 6. Try using yarn instead of npm:
echo    npm install -g yarn
echo    yarn install
echo.
pause
exit /b 1

:end
echo.
echo Press any key to exit...
pause >nul 
#!/bin/bash

echo "🚀 Setting up Aabhushan Website Template (Improved Version)..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v18 or higher."
    echo "Download from: https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18 or higher is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Check if npm is working
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not working properly. Please reinstall Node.js."
    exit 1
fi

echo "✅ npm version: $(npm -v)"

# Clear npm cache to avoid conflicts
echo "🧹 Clearing npm cache..."
npm cache clean --force

# Install root dependencies with error handling
echo "📦 Installing root dependencies..."
if ! npm install; then
    echo "❌ Failed to install root dependencies"
    echo "Trying with --legacy-peer-deps..."
    if ! npm install --legacy-peer-deps; then
        echo "❌ Still failed. Please check your internet connection and try again."
        exit 1
    fi
fi

# Install backend dependencies with error handling
echo "📦 Installing backend dependencies..."
cd backend
if [ -d "node_modules" ]; then
    echo "🗑️ Removing existing node_modules..."
    rm -rf node_modules
fi
if [ -f "package-lock.json" ]; then
    echo "🗑️ Removing existing package-lock.json..."
    rm package-lock.json
fi
if ! npm install; then
    echo "❌ Failed to install backend dependencies"
    echo "Trying with --legacy-peer-deps..."
    if ! npm install --legacy-peer-deps; then
        echo "❌ Still failed. Please check your internet connection and try again."
        cd ..
        exit 1
    fi
fi
cd ..

# Install frontend dependencies with error handling
echo "📦 Installing frontend dependencies..."
cd frontend
if [ -d "node_modules" ]; then
    echo "🗑️ Removing existing node_modules..."
    rm -rf node_modules
fi
if [ -f "package-lock.json" ]; then
    echo "🗑️ Removing existing package-lock.json..."
    rm package-lock.json
fi
if ! npm install; then
    echo "❌ Failed to install frontend dependencies"
    echo "Trying with --legacy-peer-deps..."
    if ! npm install --legacy-peer-deps; then
        echo "❌ Still failed. Please check your internet connection and try again."
        cd ..
        exit 1
    fi
fi
cd ..

# Create backend environment file
echo "🔧 Setting up backend environment..."
if [ ! -f "backend/.env" ]; then
    cp backend/env.example backend/.env
    echo "✅ Created backend/.env file"
    echo "⚠️  Please update backend/.env with your configuration"
else
    echo "✅ backend/.env already exists"
fi

# Verify installations
echo "🔍 Verifying installations..."
if [ ! -d "node_modules" ]; then
    echo "❌ Root node_modules not found"
    exit 1
fi

if [ ! -d "backend/node_modules" ]; then
    echo "❌ Backend node_modules not found"
    exit 1
fi

if [ ! -d "frontend/node_modules" ]; then
    echo "❌ Frontend node_modules not found"
    exit 1
fi

echo ""
echo "🎉 Setup complete successfully!"
echo ""
echo "Next steps:"
echo "1. Update backend/.env with your configuration"
echo "2. Run 'npm run dev' to start both frontend and backend"
echo "3. Frontend will be available at http://localhost:5173"
echo "4. Backend will be available at http://localhost:3000"
echo ""
echo "If you encounter any issues:"
echo "- Try running 'npm cache clean --force'"
echo "- Delete node_modules and package-lock.json, then run npm install"
echo "- Check your Node.js version (should be 18+)"
echo "- See NPM_TROUBLESHOOTING.md for more help"
echo ""
echo "Happy coding! 🚀" 
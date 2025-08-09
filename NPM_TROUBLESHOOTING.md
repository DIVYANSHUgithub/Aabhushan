# NPM Troubleshooting Guide for Aabhushan Project

## Common NPM Errors and Solutions

### 1. **"A complete log of this run can be found in..." Error**

This error typically occurs due to:
- Dependency conflicts
- Network issues
- Corrupted npm cache
- Insufficient disk space
- Permission issues

### 2. **Quick Fix Commands**

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json
# (Windows: rmdir /s /q node_modules && del package-lock.json)

# Reinstall with legacy peer deps
npm install --legacy-peer-deps

# Or try with force
npm install --force
```

### 3. **Step-by-Step Troubleshooting**

#### Step 1: Check System Requirements
```bash
# Check Node.js version (should be 18+)
node --version

# Check npm version
npm --version

# Update npm if needed
npm install -g npm@latest
```

#### Step 2: Clear Everything
```bash
# Clear npm cache
npm cache clean --force

# Remove all node_modules and package-lock.json files
# Root directory
rm -rf node_modules package-lock.json

# Backend
cd backend
rm -rf node_modules package-lock.json
cd ..

# Frontend
cd frontend
rm -rf node_modules package-lock.json
cd ..
```

#### Step 3: Install Dependencies
```bash
# Install root dependencies
npm install --legacy-peer-deps

# Install backend dependencies
cd backend
npm install --legacy-peer-deps
cd ..

# Install frontend dependencies
cd frontend
npm install --legacy-peer-deps
cd ..
```

### 4. **Network Issues**

If you're behind a corporate firewall or proxy:

```bash
# Set npm registry
npm config set registry https://registry.npmjs.org/

# Set proxy (if needed)
npm config set proxy http://your-proxy:port
npm config set https-proxy http://your-proxy:port

# Check npm configuration
npm config list
```

### 5. **Permission Issues**

#### Windows:
- Run Command Prompt or PowerShell as Administrator
- Check if antivirus is blocking npm operations

#### Linux/Mac:
```bash
# Fix npm permissions
sudo chown -R $USER:$GROUP ~/.npm
sudo chown -R $USER:$GROUP ~/.config
```

### 6. **Alternative Package Managers**

If npm continues to fail, try using Yarn:

```bash
# Install Yarn
npm install -g yarn

# Install dependencies with Yarn
yarn install
```

### 7. **Using the Provided Scripts**

#### For Windows:
```bash
# Run the improved setup script
setup-improved.bat

# Or run the troubleshooting script
troubleshoot-npm.bat
```

#### For Linux/Mac:
```bash
# Make scripts executable
chmod +x setup.sh

# Run setup
./setup.sh
```

### 8. **Specific Error Solutions**

#### ENOENT (No such file or directory)
- Check if all directories exist
- Ensure you're in the correct directory
- Verify file paths in package.json

#### EACCES (Permission denied)
- Run as administrator/root
- Check file permissions
- Clear npm cache

#### ENOTFOUND (Package not found)
- Check internet connection
- Verify package names in package.json
- Try different npm registry

#### Peer dependency conflicts
- Use `--legacy-peer-deps` flag
- Update conflicting packages
- Check package versions compatibility

### 9. **Environment Setup**

Make sure you have the correct environment file:

```bash
# Copy environment example
cp backend/env.example backend/.env

# Edit the .env file with your configuration
```

### 10. **Verification**

After installation, verify everything works:

```bash
# Check if all node_modules exist
ls node_modules
ls backend/node_modules
ls frontend/node_modules

# Try running the development server
npm run dev
```

### 11. **Getting Help**

If none of the above solutions work:

1. Check the npm error log file mentioned in the error message
2. Search for the specific error code online
3. Check GitHub issues for similar problems
4. Ensure your Node.js version is compatible (18+ recommended)

### 12. **Prevention Tips**

- Keep Node.js and npm updated
- Use consistent package versions
- Avoid mixing package managers
- Regularly clear npm cache
- Use `.npmrc` file for consistent configuration

## Quick Reference Commands

```bash
# Complete reset and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps

# Check for outdated packages
npm outdated

# Update packages
npm update

# Check npm configuration
npm config list

# Reset npm configuration
npm config set registry https://registry.npmjs.org/
``` 
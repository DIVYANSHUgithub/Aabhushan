# Aabhushan Website Template

A modern full-stack website template with React frontend and Node.js backend.

## 🚀 Features

- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS
- **Backend**: Node.js + Express + TypeScript
- **Database**: SQLite (easily configurable for PostgreSQL/MySQL)
- **Authentication**: JWT-based authentication
- **Modern UI**: Responsive design with Tailwind CSS
- **Type Safety**: Full TypeScript support
- **Development**: Hot reload for both frontend and backend

## 📁 Project Structure

```
aabhushan-website/
├── frontend/          # React frontend application
├── backend/           # Node.js backend API
├── package.json       # Root package.json for scripts
└── README.md         # This file
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

#### Option 1: Automated Setup (Recommended)

**For Linux/macOS:**
```bash
chmod +x setup.sh
./setup.sh
```

**For Windows:**
```cmd
setup.bat
```

#### Option 2: Manual Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd aabhushan-website
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

3. **Set up environment variables**
   ```bash
   # Copy backend environment file
   cp backend/env.example backend/.env
   
   # Edit backend/.env with your configuration
   ```

4. **Start development servers**
   ```bash
   npm run dev
   ```

This will start both frontend (http://localhost:5173) and backend (http://localhost:3000) servers.

## 📝 Available Scripts

- `npm run dev` - Start both frontend and backend in development mode
- `npm run dev:frontend` - Start only frontend development server
- `npm run dev:backend` - Start only backend development server
- `npm run build` - Build both frontend and backend for production
- `npm run start` - Start production backend server

## 🔧 Configuration

### Backend Environment Variables

Create a `.env` file in the `backend/` directory:

```env
PORT=3000
JWT_SECRET=your-secret-key-here
DATABASE_URL=./database.sqlite
NODE_ENV=development
```

### Frontend Configuration

The frontend is configured to proxy API requests to the backend during development. See `frontend/vite.config.ts` for details.

## 🗄️ Database

The template uses SQLite by default. To use a different database:

1. Update the database configuration in `backend/src/config/database.ts`
2. Install the appropriate database driver
3. Update the connection string in your `.env` file

## 🚀 Deployment

### Frontend Deployment

The frontend can be deployed to any static hosting service (Vercel, Netlify, etc.):

```bash
npm run build:frontend
```

### Backend Deployment

The backend can be deployed to any Node.js hosting service (Railway, Heroku, etc.):

```bash
npm run build:backend
npm start
```

## 📚 API Documentation

The backend includes a basic API with the following endpoints:

- `GET /api/health` - Health check
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/users/profile` - Get user profile (protected)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License. 
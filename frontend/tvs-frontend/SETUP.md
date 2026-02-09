# Quick Setup Guide

## Installation Steps

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend/tvs-frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment (optional):**
   - Create a `.env` file if you need to change the API URL
   - Default is `http://localhost:8000` (works with Vite proxy in dev)

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Access the application:**
   - Open `http://localhost:5173` in your browser
   - Make sure your backend API is running on `http://localhost:8000`

## Features Implemented

✅ **Authentication**
- Login with email/password
- OTP verification via email
- Session management with cookies

✅ **Marketplace**
- Browse all available agents
- Search functionality
- Agent cards with details

✅ **Agent Details**
- View agent information
- Subscribe to agents
- Check subscription status

✅ **My Agents**
- List of subscribed/owned agents
- Chat interface with agents
- Real-time messaging

✅ **Create Agent**
- Form to create new agents
- Configure model settings
- Set instructions and system messages

## Project Structure

```
src/
├── components/      # Navbar, ProtectedRoute
├── contexts/        # AuthContext for user state
├── pages/          # Login, Marketplace, MyAgents, etc.
├── services/       # API integration (authService, agentService)
└── types/          # TypeScript definitions
```

## API Integration

The frontend communicates with your FastAPI backend:
- `/api/auth/*` - Authentication endpoints
- `/api/agents/*` - Agent management endpoints

All requests include credentials automatically via cookies.

## Troubleshooting

**CORS Issues:**
- Make sure your backend allows credentials and your frontend origin
- Check backend CORS settings in `main.py`

**API Connection:**
- Verify backend is running on port 8000
- Check browser console for API errors
- Ensure cookies are enabled in your browser

**Build Issues:**
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version (18+ required)

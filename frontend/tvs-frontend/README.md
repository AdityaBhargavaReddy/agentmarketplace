# AI Marketplace Frontend

A React-based frontend for the Kore.ai marketplace replica application.

## Features

- 🔐 Authentication with OTP verification
- 🏪 Agent Marketplace - Browse and discover AI agents
- 💬 My Agents - Chat interface with subscribed agents
- ➕ Create Agent - Build custom AI agents
- 🎨 Modern UI with Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- Backend API running on `http://localhost:8000` (or configure via `.env`)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

3. Update `.env` with your backend API URL if different from default:
```
VITE_API_URL=http://localhost:8000
```

### Development

Run the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or the port Vite assigns).

### Build

Build for production:
```bash
npm run build
```

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Navbar.tsx
│   └── ProtectedRoute.tsx
├── contexts/         # React contexts
│   └── AuthContext.tsx
├── pages/           # Page components
│   ├── Login.tsx
│   ├── Marketplace.tsx
│   ├── AgentDetail.tsx
│   ├── MyAgents.tsx
│   └── CreateAgent.tsx
├── services/        # API service layer
│   ├── api.ts
│   ├── authService.ts
│   └── agentService.ts
├── types/           # TypeScript type definitions
│   └── index.ts
├── App.tsx          # Main app component with routing
└── main.tsx         # Entry point
```

## API Integration

The frontend communicates with the backend API through service modules:

- `authService` - Authentication (login, OTP verification, logout)
- `agentService` - Agent operations (marketplace, create, subscribe, run)

All API calls use axios with automatic cookie handling for session management.

## Authentication Flow

1. User enters email and password
2. Backend sends OTP to email
3. User enters OTP code
4. Backend validates and returns session token
5. Token stored in localStorage and used for subsequent requests

## Technologies

- React 19
- TypeScript
- React Router v6
- Axios
- Tailwind CSS
- Lucide React (icons)
- Vite

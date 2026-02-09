# Frontend Report - Cognefi AI Platform
**Date:** February 9, 2026  
**Project:** Cognefi Integrated AI Platform - Frontend (tvs-frontend)

---

## 📋 Executive Summary
The frontend is a modern React SPA (Single Page Application) built with TypeScript, Vite, and Tailwind CSS. It provides role-based access control with three user types (SUPER_ADMIN, TENANT_ADMIN, USER) and manages authentication via OTP verification.

---

## 🛠️ Technology Stack

### Core Framework
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.2.0 | UI framework |
| TypeScript | 5.9.3 | Type-safe development |
| React Router DOM | 6.28.0 | Client-side routing |
| Vite | 7.2.5 (rolldown) | Build tool & dev server |

### Styling & UI
| Technology | Version | Purpose |
|------------|---------|---------|
| Tailwind CSS | 3.4.17 | Utility-first CSS framework |
| PostCSS | 8.4.49 | CSS processing |
| Autoprefixer | 10.4.20 | Browser prefixes |
| Lucide React | 0.468.0 | Icon library (466+ icons) |

### HTTP & API
| Technology | Version | Purpose |
|------------|---------|---------|
| Axios | 1.7.7 | HTTP client with interceptors |

### Development Tools
| Technology | Version | Purpose |
|------------|---------|---------|
| ESLint | 9.39.1 | Code linting |
| TypeScript ESLint | 8.46.4 | TS linting |
| React Refresh | 0.4.24 | Fast refresh for HMR |

---

## 📁 Project Structure

```
frontend/tvs-frontend/
├── src/
│   ├── App.tsx                 # Main app with routing
│   ├── main.tsx               # Entry point
│   ├── index.css              # Global styles
│   ├── App.css                # App-specific styles
│   │
│   ├── pages/                 # Page components
│   │   ├── Login.tsx          # 2-step login (email+password, OTP)
│   │   ├── SetPassword.tsx    # Password setup for new users
│   │   ├── Home.tsx           # Intelligent redirect based on role
│   │   ├── Marketplace.tsx    # Agent marketplace (all users)
│   │   ├── AgentDetail.tsx    # Single agent details
│   │   ├── MyAgents.tsx       # User's created agents
│   │   ├── CreateAgent.tsx    # Create new agent
│   │   ├── UserDashboard.tsx  # USER role dashboard
│   │   ├── AdminDashboard.tsx # SUPER_ADMIN dashboard
│   │   ├── TenantAdminDashboard.tsx  # TENANT_ADMIN dashboard
│   │   ├── ManageTenants.tsx  # Create/manage tenants (SUPER_ADMIN)
│   │   └── ManageUsers.tsx    # Manage users (SUPER_ADMIN, TENANT_ADMIN)
│   │
│   ├── components/            # Reusable components
│   │   ├── Navbar.tsx         # Main navigation
│   │   ├── AdminNav.tsx       # Role-based navigation
│   │   ├── ProtectedRoute.tsx # Auth guard
│   │   └── RoleBasedRoute.tsx # Role guard
│   │
│   ├── contexts/              # Context providers
│   │   └── AuthContext.tsx    # Global auth state
│   │
│   ├── services/              # API services
│   │   ├── api.ts             # Axios instance with interceptors
│   │   ├── authService.ts     # Auth API calls
│   │   └── agentService.ts    # Agent API calls
│   │
│   ├── types/                 # TypeScript types
│   │   └── index.ts           # Shared type definitions
│   │
│   └── assets/                # Static assets
│
├── public/                    # Static files
├── index.html                 # HTML template
├── vite.config.ts            # Vite configuration
├── tsconfig.json             # TypeScript config
├── tailwind.config.js        # Tailwind configuration
├── postcss.config.js         # PostCSS plugins
├── eslint.config.js          # ESLint rules
└── package.json              # Dependencies
```

---

## 🔐 Authentication Flow

### 1. **Login (2-Step Process)**
```
User enters email + password
        ↓
Backend validates credentials
        ↓
Backend sends 6-digit OTP to email
        ↓
User enters OTP code
        ↓
Backend verifies OTP
        ↓
JWT token issued & stored in localStorage
        ↓
User redirected to dashboard based on role
```

### 2. **Password Setup**
```
Admin creates tenant
        ↓
Password setup email sent with token link
        ↓
New user clicks link → /auth/set-password?token=xyz
        ↓
User sets password (with validation rules)
        ↓
Clerk password updated
        ↓
Account activated
        ↓
User can now log in
```

### 3. **Authorization Levels**

| Role | Access | Dashboard |
|------|--------|-----------|
| **SUPER_ADMIN** | All system features | Admin Dashboard |
| **TENANT_ADMIN** | Manage own tenant users & agents | Tenant Admin Dashboard |
| **USER** | View & use agents | User Dashboard |

---

## 🎯 Key Features

### For SUPER_ADMIN
- ✅ Dashboard with system statistics
- ✅ Create & manage tenants
- ✅ View all users across tenants
- ✅ Create/edit users with role assignment
- ✅ Edit user roles & status
- ✅ Delete users
- ✅ Create & manage agents
- ✅ Access marketplace

### For TENANT_ADMIN
- ✅ Dashboard showing tenant stats
- ✅ Manage users within tenant
- ✅ Create/edit users with roles
- ✅ Create & manage agents
- ✅ Access marketplace

### For USER/REGULAR USER
- ✅ Access agent marketplace
- ✅ View agent details
- ✅ User dashboard
- ✅ View available agents

---

## 🔄 Routing Structure

### Protected Routes (require authentication)
```
/                           → Home (intelligent redirect)
/admin-dashboard            → Admin Dashboard (SUPER_ADMIN)
/manage-tenants             → Manage Tenants (SUPER_ADMIN)
/manage-users               → Manage Users (SUPER_ADMIN, TENANT_ADMIN)
/tenant-dashboard           → Tenant Dashboard (TENANT_ADMIN)
/user-dashboard             → User Dashboard (USER)
/marketplace                → Marketplace (all authenticated)
/agent/:agentId             → Agent Details (all authenticated)
/my-agents                  → My Agents (SUPER_ADMIN, TENANT_ADMIN)
/create-agent               → Create Agent (SUPER_ADMIN, TENANT_ADMIN)
```

### Public Routes (no auth required)
```
/login                      → Login Page
/auth/set-password          → Password Setup Page
```

---

## 🌐 API Integration

### Axios Configuration
```typescript
// Base URL: http://localhost:8000
// Request Interceptor: Adds Bearer token from localStorage
// Response Interceptor: Redirects to login on 401 (unauthorized)
// Credentials: Included (cookies)
```

### API Endpoints Used
- `POST /api/auth/login` - Email + password verification
- `POST /api/auth/verify-otp` - OTP verification
- `POST /api/auth/set-password` - New user password setup
- `POST /api/auth/logout` - Logout
- `GET /api/tenants` - List all tenants
- `POST /api/tenants` - Create tenant
- `GET /api/users` - List users (with optional tenant_id filter)
- `POST /api/users` - Create user
- `PATCH /api/users/{id}/role` - Update user role
- `PATCH /api/users/{id}/status` - Update user status
- `DELETE /api/users/{id}` - Delete user
- `GET /api/agents` - List agents
- `POST /api/agents` - Create agent
- `GET /api/agents/{id}` - Get agent details

---

## 📦 Setup & Installation

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm or yarn package manager
- Backend API running on `http://localhost:8000`

### Installation Steps
```bash
# Navigate to frontend directory
cd frontend/tvs-frontend

# Install dependencies
npm install

# Start development server
npm run dev
# Frontend runs on http://localhost:5173

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

### Environment Variables
None required for development (uses hardcoded localhost URLs).

For production, create `.env`:
```
VITE_API_URL=https://api.production.com
```

---

## 🎨 Styling & Design

### Tailwind CSS
- **Utility-first approach** - rapid prototyping
- **Responsive design** - mobile, tablet, desktop
- **Color scheme** - primary (blue), secondary (purple), danger (red)
- **Component patterns** - modals, buttons, cards, tables

### Icon System
- **Lucide React** - consistent, scalable icons
- Used for navigation, actions, status indicators

---

## 🔌 Component Architecture

### Smart Components (Containers)
- Pages that fetch data and manage state
- Connected to API services
- Handle complex logic

### Presentational Components
- Reusable UI components
- Receive props and render UI
- No API calls

### Context Providers
- **AuthContext** - global authentication state
- User info, login/logout functions, loading state

### Route Guards
- **ProtectedRoute** - redirects to login if not authenticated
- **RoleBasedRoute** - additional role validation

---

## 📝 Development Workflow

### 1. **Authentication First**
All protected routes check authentication via `ProtectedRoute` wrapper

### 2. **Role-Based Access**
Pages further validate roles using `RoleBasedRoute` component

### 3. **Error Handling**
- Try/catch blocks in async operations
- User-friendly error messages
- API error interceptor for 401s

### 4. **State Management**
- React hooks (useState, useContext, useEffect)
- Context API for global auth state
- Component-level state for local UI

### 5. **Type Safety**
- Full TypeScript coverage
- Interface definitions for all API responses
- Props validation

---

## 🚀 Performance Optimizations

1. **Vite** - Fast HMR (Hot Module Replacement) during development
2. **React 19** - Latest optimizations & concurrent features
3. **Code Splitting** - Automatic via Vite
4. **Tree Shaking** - Unused code removal in builds
5. **Lazy Loading** - Route-based code splitting ready

---

## 🐛 Known Issues & Status

| Issue | Status | Notes |
|-------|--------|-------|
| Frontend compilation | ✅ Fixed | All errors resolved |
| Routing permissions | ✅ Fixed | SUPER_ADMIN can access Manage Users |
| Navigation links | ✅ Fixed | Navbar shows correct links per role |
| User management actions | ✅ Fixed | Edit, Delete, Status update working |
| Password setup page | ✅ Added | New users can set password via email link |

---

## 📊 Build Output

### Development Server
- Port: `5173`
- Mode: HMR enabled for instant updates

### Production Build
- Output: `dist/` folder
- Format: Minified, optimized JavaScript
- Command: `npm run build`

---

## 🔗 Related Documentation

- Backend API Docs: See `cognefi/README.md`
- Database Schema: See `cognefi/prisma/schema.prisma`
- Setup Guide: See `QUICK_SETUP_GUIDE.md`

---

## 👥 Team Notes

### For Frontend Developers
- Follow TypeScript strict mode
- Use Tailwind utilities for styling
- Keep components small and focused
- Use context for global state only

### For DevOps/Deployment
- Build command: `npm run build`
- Serve `dist/` folder as static files
- Backend must be accessible at API_URL
- Ensure CORS is enabled on backend

### For QA/Testing
- Test all three roles (SUPER_ADMIN, TENANT_ADMIN, USER)
- Verify all navigation links work per role
- Test auth flow: login → OTP → dashboard
- Test password setup flow for new users
- Test all CRUD operations (Create, Read, Update, Delete)

---

**Report Generated:** February 9, 2026  
**Last Updated:** Frontend fixes completed & verified

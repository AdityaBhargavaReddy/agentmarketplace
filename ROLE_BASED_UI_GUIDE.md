# Role-Based UI Implementation Guide

## Overview

This document outlines the role-based UI implementation for your cognitive AI marketplace application. The system supports three distinct user roles with granular access control and dedicated interfaces for each role.

## User Roles & Permissions

### 1. **SUPER_ADMIN**
- **Access**: Full system access
- **Capabilities**:
  - ✅ Create new tenants
  - ✅ View all tenants
  - ✅ View all users across all tenants
  - ✅ Create and manage agents (global)
  - ✅ Access Admin Dashboard
  - ✅ View system statistics and analytics
  - ✅ Manage all system settings

### 2. **TENANT_ADMIN**
- **Access**: Tenant-specific access
- **Capabilities**:
  - ✅ Create and manage users within their tenant
  - ✅ Create and manage agents for their tenant
  - ✅ View tenant users and agents
  - ✅ Access Tenant Admin Dashboard
  - ✅ View tenant statistics
  - ❌ Cannot create new tenants
  - ❌ Cannot access other tenants' data

### 3. **USER**
- **Access**: Read-only access
- **Capabilities**:
  - ✅ Browse the AI marketplace
  - ✅ View agent details
  - ✅ Use shared agents
  - ✅ Access User Dashboard (informational)
  - ❌ Cannot create agents
  - ❌ Cannot manage users
  - ❌ Cannot create tenants

---

## Frontend Structure

### New Components Created

#### 1. **RoleBasedRoute** (`src/components/RoleBasedRoute.tsx`)
A protected route component that enforces role-based access control.

```tsx
<RoleBasedRoute allowedRoles={['SUPER_ADMIN', 'TENANT_ADMIN']}>
  <YourComponent />
</RoleBasedRoute>
```

#### 2. **AdminNav** (`src/components/AdminNav.tsx`)
Enhanced navigation component that displays different menu items based on user role.

**Menu Items by Role:**
- **All Users**: Marketplace
- **SUPER_ADMIN**: Admin Panel, Manage Tenants, View All Agents/Users
- **TENANT_ADMIN**: Create Agent, My Agents, Manage Users
- **USER**: Marketplace (view-only)

---

## Pages Created

### Admin Pages

#### 1. **AdminDashboard** (`src/pages/AdminDashboard.tsx`)
- **Route**: `/admin-dashboard`
- **Allowed Roles**: `SUPER_ADMIN`
- **Features**:
  - System-wide statistics (tenants, users, agents)
  - Quick action buttons for common tasks
  - System overview and capabilities

#### 2. **ManageTenants** (`src/pages/ManageTenants.tsx`)
- **Route**: `/manage-tenants`
- **Allowed Roles**: `SUPER_ADMIN`
- **Features**:
  - Create new tenants
  - View all tenants
  - Edit/delete tenant operations
  - Tenant subscription management

#### 3. **ManageUsers** (`src/pages/ManageUsers.tsx`)
- **Route**: `/manage-users`
- **Allowed Roles**: `TENANT_ADMIN`
- **Features**:
  - Add new users to tenant
  - Assign roles (USER, TENANT_ADMIN)
  - View tenant users
  - Delete/deactivate users
  - Update user status

### Dashboard Pages

#### 1. **TenantAdminDashboard** (`src/pages/TenantAdminDashboard.tsx`)
- **Route**: `/tenant-dashboard`
- **Allowed Roles**: `TENANT_ADMIN`
- **Features**:
  - Tenant-specific statistics
  - User management links
  - Agent management links
  - Quick action buttons

#### 2. **UserDashboard** (`src/pages/UserDashboard.tsx`)
- **Route**: `/user-dashboard`
- **Allowed Roles**: `USER`
- **Features**:
  - Overview of user permissions
  - Available actions (browse, view agents)
  - Information about limitations
  - Instructions for requesting more access

#### 3. **Home** (`src/pages/Home.tsx`)
- **Route**: `/`
- **Features**:
  - Smart role-based redirect
  - SUPER_ADMIN → `/admin-dashboard`
  - TENANT_ADMIN → `/tenant-dashboard`
  - USER → `/marketplace`

---

## Updated Components

### App.tsx
The main routing file has been updated to include:
- All new routes with role-based protection
- Smart home route with role-based redirection
- Proper route nesting with ProtectedRoute and RoleBasedRoute

**Routing Flow:**
```
/login → Login Page
/ → Home (Redirects based on role)
├── /admin-dashboard → Admin Dashboard (SUPER_ADMIN)
├── /manage-tenants → Manage Tenants (SUPER_ADMIN)
├── /manage-users → Manage Users (TENANT_ADMIN)
├── /tenant-dashboard → Tenant Admin Dashboard (TENANT_ADMIN)
├── /user-dashboard → User Dashboard (USER)
├── /marketplace → Marketplace (All authenticated)
├── /my-agents → My Agents (SUPER_ADMIN, TENANT_ADMIN)
├── /create-agent → Create Agent (SUPER_ADMIN, TENANT_ADMIN)
└── /agent/:agentId → Agent Detail (All authenticated)
```

---

## How Role-Based Access Works

### 1. **Authentication Flow**
```
Login → Verify OTP → Token Stored → User Info Stored (with role)
```

### 2. **Authorization Check**
```
Route Accessed → ProtectedRoute (checks auth) → RoleBasedRoute (checks role) → Component Rendered
```

### 3. **Navbar Visibility**
The AdminNav component checks the user's role and conditionally displays:
- Navigation links
- Action buttons
- Menu items

---

## Backend Integration

The frontend integrates with these existing backend endpoints:

### Tenant Management
- `GET /api/tenants` - List all tenants (SUPER_ADMIN)
- `POST /api/tenants` - Create tenant (SUPER_ADMIN)

### User Management
- `GET /api/users` - List users (SUPER_ADMIN only)
- `GET /api/users?tenant_id=xxx` - List tenant users (TENANT_ADMIN)
- `POST /api/users` - Create user (SUPER_ADMIN, TENANT_ADMIN)
- `DELETE /api/users/{user_id}` - Delete user (TENANT_ADMIN)

### Agent Management
- `GET /api/agents` - List agents
- `POST /api/agents` - Create agent (SUPER_ADMIN, TENANT_ADMIN)

---

## Usage Examples

### For Super Admin
1. Log in with SUPER_ADMIN role
2. Automatically redirected to `/admin-dashboard`
3. Can:
   - View system statistics
   - Create new tenants via `/manage-tenants`
   - View all users
   - Create and manage agents

### For Tenant Admin
1. Log in with TENANT_ADMIN role
2. Automatically redirected to `/tenant-dashboard`
3. Can:
   - View tenant statistics
   - Manage users via `/manage-users`
   - Create agents via `/create-agent`
   - View agents via `/my-agents`

### For Regular User
1. Log in with USER role
2. Automatically redirected to `/marketplace`
3. Can:
   - Browse agents in marketplace
   - View agent details
   - Use agents assigned to them

---

## Security Features

1. **ProtectedRoute**: Ensures user is authenticated
2. **RoleBasedRoute**: Ensures user has required role
3. **Backend Validation**: All API endpoints validate user role
4. **Token Validation**: JWT tokens validated on every request
5. **User Info Validation**: User role verified before rendering components

---

## Customization Guide

### Adding a New Role
1. Update backend Prisma schema with new role
2. Add role check in API endpoints
3. Create new page/component for the role
4. Add route in App.tsx with RoleBasedRoute
5. Update AdminNav to show/hide items based on role

### Adding a New Feature for a Role
1. Create new page component
2. Add route in App.tsx wrapped with appropriate RoleBasedRoute
3. Add navigation link in AdminNav (conditionally based on role)
4. Implement backend API endpoints with role checks

### Styling & Customization
- All components use Tailwind CSS
- Colors are customizable via gradient classes
- Icons from lucide-react can be replaced
- Component styling follows the existing design system

---

## Testing Role-Based Access

### Super Admin Testing
```
1. Log in as SUPER_ADMIN user
2. Verify redirect to /admin-dashboard
3. Test access to /manage-tenants
4. Verify access denied to /manage-users (TENANT_ADMIN only)
5. Test creating a tenant
```

### Tenant Admin Testing
```
1. Log in as TENANT_ADMIN user
2. Verify redirect to /tenant-dashboard
3. Test access to /manage-users
4. Test creating agents
5. Verify access denied to /manage-tenants (SUPER_ADMIN only)
```

### User Testing
```
1. Log in as USER
2. Verify redirect to /marketplace
3. Verify access denied to /admin-dashboard
4. Verify access denied to /manage-users
5. Verify access denied to /create-agent
```

---

## Best Practices

1. **Always use RoleBasedRoute**: Wrap all role-specific pages with RoleBasedRoute
2. **Conditional UI**: Use role checks in components to show/hide UI elements
3. **Clear Error Messages**: Show helpful messages when access is denied
4. **Backend Validation**: Always validate roles on backend (already implemented)
5. **User Feedback**: Show user's role in navbar for clarity

---

## Troubleshooting

### User sees "Access Denied"
- Check user's role in database
- Verify admin is assigning correct role when creating users
- Check browser console for JWT token validation errors

### Routes not redirecting properly
- Verify user is authenticated (check localStorage for token)
- Check if user role matches allowed roles in RoleBasedRoute
- Test with browser DevTools → Application → LocalStorage

### Navbar not showing the right items
- Verify AuthContext is providing user role correctly
- Check if AdminNav is rendering with proper role conditions
- Clear browser cache and localStorage

---

## File Summary

### Created Files
```
src/components/
  ├── RoleBasedRoute.tsx (NEW)
  └── AdminNav.tsx (NEW)

src/pages/
  ├── AdminDashboard.tsx (NEW)
  ├── TenantAdminDashboard.tsx (NEW)
  ├── ManageTenants.tsx (NEW)
  ├── ManageUsers.tsx (NEW)
  ├── UserDashboard.tsx (NEW)
  └── Home.tsx (NEW)

Modified Files:
  └── App.tsx (Updated with new routes and components)
```

### Deprecated Files
- `src/components/Navbar.tsx` - Replaced by `AdminNav.tsx`
- Keep for backwards compatibility if needed, or remove after testing

---

## Next Steps

1. **Test all routes** with different user roles
2. **Test API endpoints** to ensure backend validation works
3. **Customize styling** to match your brand
4. **Add more features** specific to each role
5. **Implement analytics** to track role-based access
6. **Add audit logging** for admin actions

---

## Support

For questions or issues with role-based UI implementation, refer to:
- Backend API documentation in `/api` folder
- Prisma schema in `/prisma/schema.prisma`
- React Router documentation
- Tailwind CSS documentation


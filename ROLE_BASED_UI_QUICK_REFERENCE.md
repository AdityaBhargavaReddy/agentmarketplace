# Role-Based UI - Quick Reference

## Routes by Role

### SUPER_ADMIN Routes
| Route | Component | Purpose |
|-------|-----------|---------|
| `/admin-dashboard` | AdminDashboard | System overview and statistics |
| `/manage-tenants` | ManageTenants | Create and manage tenants |
| `/manage-users` | ManageUsers | View all users |
| `/my-agents` | MyAgents | Manage all agents |
| `/create-agent` | CreateAgent | Create global agents |
| `/marketplace` | Marketplace | Browse agents |

### TENANT_ADMIN Routes
| Route | Component | Purpose |
|-------|-----------|---------|
| `/tenant-dashboard` | TenantAdminDashboard | Tenant overview |
| `/manage-users` | ManageUsers | Manage tenant users |
| `/my-agents` | MyAgents | Manage tenant agents |
| `/create-agent` | CreateAgent | Create agents |
| `/marketplace` | Marketplace | Browse agents |

### USER Routes
| Route | Component | Purpose |
|-------|-----------|---------|
| `/marketplace` | Marketplace | Browse agents |
| `/agent/:agentId` | AgentDetail | View agent details |
| `/user-dashboard` | UserDashboard | View permissions |

### Public Routes
| Route | Component | Purpose |
|-------|-----------|---------|
| `/login` | Login | Sign in |
| `/` | Home | Smart redirect based on role |

---

## Component Usage

### RoleBasedRoute
```tsx
<RoleBasedRoute allowedRoles={['SUPER_ADMIN']}>
  <MyComponent />
</RoleBasedRoute>
```

### Check User Role in Component
```tsx
import { useAuth } from '../contexts/AuthContext';

export default function MyComponent() {
  const { user } = useAuth();
  
  if (user?.role === 'SUPER_ADMIN') {
    return <AdminFeature />;
  }
  
  return <UserFeature />;
}
```

### Conditional Navigation Links
```tsx
const isSuperAdmin = user?.role === 'SUPER_ADMIN';
const isTenantAdmin = user?.role === 'TENANT_ADMIN';
const isUser = user?.role === 'USER';

{isSuperAdmin && <Link to="/manage-tenants">Manage Tenants</Link>}
{isTenantAdmin && <Link to="/manage-users">Manage Users</Link>}
{isUser && <Link to="/user-dashboard">My Dashboard</Link>}
```

---

## Testing Checklist

- [ ] SUPER_ADMIN can access `/admin-dashboard`
- [ ] SUPER_ADMIN can access `/manage-tenants`
- [ ] SUPER_ADMIN cannot access `/manage-users` (shows error)
- [ ] TENANT_ADMIN can access `/manage-users`
- [ ] TENANT_ADMIN cannot access `/admin-dashboard` (shows error)
- [ ] USER cannot access any admin pages (shows error)
- [ ] USER can access `/marketplace`
- [ ] Navbar shows correct menu items for each role
- [ ] Home route redirects to correct dashboard based on role

---

## Common Issues & Solutions

### Issue: User sees access denied
**Solution**: Check user's role in database, verify RoleBasedRoute allowedRoles

### Issue: Navbar not updating after role change
**Solution**: Clear localStorage and re-login, or refresh the page

### Issue: API call returns 403 Forbidden
**Solution**: Check backend route has role check, verify user token

### Issue: Components not showing correct role
**Solution**: Verify AuthContext is properly storing user role from login response

---

## API Integration Points

### Get Users (for TENANT_ADMIN)
```tsx
const response = await api.get(`/api/users?tenant_id=${user.tenant_id}`);
```

### Create User (for TENANT_ADMIN)
```tsx
const response = await api.post('/api/users', {
  tenant_id: user.tenant_id,
  full_name: formData.full_name,
  email: formData.email,
  role: formData.role
});
```

### Get Tenants (for SUPER_ADMIN)
```tsx
const response = await api.get('/api/tenants');
```

### Create Tenant (for SUPER_ADMIN)
```tsx
const response = await api.post('/api/tenants', {
  tenant_name: formData.tenant_name,
  tenant_code: formData.tenant_code,
  industry: formData.industry,
  subscription_plan: formData.subscription_plan,
  admin_name: formData.admin_name,
  admin_email: formData.admin_email
});
```

---

## File Structure
```
src/
├── components/
│   ├── RoleBasedRoute.tsx (Role-based access control)
│   ├── AdminNav.tsx (Role-aware navigation)
│   ├── Navbar.tsx (legacy, can be removed)
│   └── ProtectedRoute.tsx (Authentication check)
├── pages/
│   ├── AdminDashboard.tsx (SUPER_ADMIN)
│   ├── TenantAdminDashboard.tsx (TENANT_ADMIN)
│   ├── ManageTenants.tsx (SUPER_ADMIN)
│   ├── ManageUsers.tsx (TENANT_ADMIN)
│   ├── UserDashboard.tsx (USER)
│   ├── Home.tsx (Role-based redirect)
│   ├── Marketplace.tsx (All roles)
│   ├── AgentDetail.tsx (All roles)
│   ├── MyAgents.tsx (SUPER_ADMIN, TENANT_ADMIN)
│   └── CreateAgent.tsx (SUPER_ADMIN, TENANT_ADMIN)
├── contexts/
│   └── AuthContext.tsx (User state + role)
├── services/
│   ├── api.ts (HTTP client)
│   ├── authService.ts (Auth operations)
│   └── agentService.ts (Agent operations)
└── App.tsx (Main routing)
```

---

## Environment Variables
Ensure `.env` has:
```
VITE_API_URL=http://localhost:8000
```

---

## Deployment Checklist
- [ ] Test all routes with all roles
- [ ] Verify backend role validation
- [ ] Check UI updates correctly for all roles
- [ ] Test token refresh/expiration
- [ ] Verify error handling for access denied
- [ ] Test create/edit/delete operations by role
- [ ] Load test with multiple concurrent users


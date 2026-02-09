# 🚀 Quick Setup Guide - Role-Based UI

## 📋 Prerequisites

Before you start, make sure you have:
- Node.js (v16+)
- Python (v3.8+)
- PostgreSQL database running
- Git (optional)

---

## 🔧 Installation Steps

### Step 1: Backend Setup

```bash
# Navigate to backend directory
cd cognefi

# Create virtual environment (if not exists)
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env
# Edit .env with your database URL and API keys

# Run Prisma migrations
python -m prisma migrate deploy

# Start backend server
uvicorn app.main:app --reload --port 8000
```

**Expected output:**
```
INFO:     Uvicorn running on http://127.0.0.1:8000
```

### Step 2: Frontend Setup

```bash
# Navigate to frontend directory
cd frontend/tvs-frontend

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Or create .env with:
VITE_API_URL=http://localhost:8000

# Start frontend development server
npm run dev
```

**Expected output:**
```
  VITE v... dev server running at:
  ➜  Local:   http://localhost:5173/
```

---

## ✅ Verify Installation

### Check Backend
```bash
curl http://localhost:8000/docs
```
You should see FastAPI Swagger documentation.

### Check Frontend
Open browser and go to: `http://localhost:5173`

---

## 👤 Create Test Users

### Create Super Admin User
```bash
# Method 1: Use existing API endpoint (if available)
# POST http://localhost:8000/api/auth/register
# With role: SUPER_ADMIN

# Method 2: Use database directly
# INSERT INTO "UserProfile" (email, full_name, role, status)
# VALUES ('admin@test.com', 'Super Admin', 'SUPER_ADMIN', 'active')
```

### Create Tenant Admin User
```bash
# Method 1: As SUPER_ADMIN, create tenant first
POST http://localhost:8000/api/tenants
{
  "tenant_name": "Test Company",
  "tenant_code": "test-001",
  "industry": "Technology",
  "subscription_plan": "pro",
  "admin_name": "John Doe",
  "admin_email": "tenant@test.com"
}

# Method 2: Or use database directly
# First create tenant, then create user with TENANT_ADMIN role
```

### Create Regular User
```bash
# Method 1: As TENANT_ADMIN, create user
POST http://localhost:8000/api/users
{
  "tenant_id": "your-tenant-id",
  "full_name": "John User",
  "email": "user@test.com",
  "role": "USER"
}

# Method 2: Use database directly
# INSERT INTO "UserProfile" with role: USER
```

---

## 🧪 Test the Application

### Test Super Admin
1. Go to http://localhost:5173
2. Login with Super Admin credentials
3. Should see:
   - Admin Dashboard
   - Manage Tenants option in navbar
   - All admin features

### Test Tenant Admin
1. Login with Tenant Admin credentials
2. Should see:
   - Tenant Admin Dashboard
   - Manage Users option
   - Create Agent option

### Test Regular User
1. Login with User credentials
2. Should see:
   - Marketplace
   - No admin options
   - User Dashboard

---

## 🗂️ File Structure Verification

Check that these files exist and are not empty:

```
✅ cognefi/app/api/users.py
   - Should have DELETE endpoint at end

✅ frontend/tvs-frontend/src/components/
   - RoleBasedRoute.tsx (NEW)
   - AdminNav.tsx (NEW)

✅ frontend/tvs-frontend/src/pages/
   - AdminDashboard.tsx (NEW)
   - TenantAdminDashboard.tsx (NEW)
   - ManageTenants.tsx (NEW)
   - ManageUsers.tsx (NEW)
   - UserDashboard.tsx (NEW)
   - Home.tsx (NEW)

✅ frontend/tvs-frontend/src/
   - App.tsx (UPDATED)

✅ Root directory/
   - ROLE_BASED_UI_GUIDE.md (NEW)
   - ROLE_BASED_UI_QUICK_REFERENCE.md (NEW)
   - IMPLEMENTATION_SUMMARY.md (NEW)
   - USER_GUIDE_BY_ROLE.md (NEW)
   - TESTING_AND_DEPLOYMENT_CHECKLIST.md (NEW)
   - QUICK_SETUP_GUIDE.md (this file)
```

---

## 🔍 Troubleshooting

### Issue: Frontend won't start
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
npm run dev
```

### Issue: Backend won't start
```bash
# Check if port 8000 is in use
# On Windows:
netstat -ano | findstr :8000
# On macOS/Linux:
lsof -i :8000

# If in use, kill the process or use different port
uvicorn app.main:app --reload --port 8001
```

### Issue: Database connection error
```bash
# Check DATABASE_URL in .env
# Verify PostgreSQL is running
# Run migrations again
python -m prisma migrate deploy
```

### Issue: Can't login
```bash
# Check if user exists in database
# Verify user.role is set correctly
# Check JWT secret in .env
# Check backend logs for errors
```

### Issue: "Access Denied" even with correct role
```bash
# Clear browser localStorage
# Logout and login again
# Check browser DevTools -> Application -> LocalStorage -> user
# Verify token has correct role
```

---

## 🚀 Common Commands

### Backend Commands
```bash
# Start development server
uvicorn app.main:app --reload

# Run migrations
python -m prisma migrate deploy

# Create new migration
python -m prisma migrate dev --name migration_name

# View database
python -m prisma studio
```

### Frontend Commands
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

---

## 📚 Documentation Quick Links

After setup, refer to:
1. **ROLE_BASED_UI_GUIDE.md** - Complete implementation details
2. **ROLE_BASED_UI_QUICK_REFERENCE.md** - Quick command reference
3. **USER_GUIDE_BY_ROLE.md** - How to use the system for each role
4. **IMPLEMENTATION_SUMMARY.md** - What was built and why
5. **TESTING_AND_DEPLOYMENT_CHECKLIST.md** - Testing & deployment guide

---

## 🔐 Security Setup

### Generate JWT Secret (if needed)
```bash
# Python
import secrets
print(secrets.token_urlsafe(32))

# Then add to .env
JWT_SECRET_KEY=your-generated-key
```

### Set CORS Settings
```python
# In app/core/config.py
CORS_ORIGINS = [
    "http://localhost:5173",
    "http://localhost:3000",
    # Add your production URLs here
]
```

---

## 🌐 Access the Application

### Development URLs
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs
- **Database Studio**: http://localhost:5555 (if using prisma studio)

### Login Credentials (example)
```
Super Admin:
  Email: admin@test.com
  Password: (set during user creation)

Tenant Admin:
  Email: tenant@test.com
  Password: (sent via email after creation)

User:
  Email: user@test.com
  Password: (sent via email after creation)
```

---

## ✨ Next Steps

1. **Test all roles**: Login as each role and verify access
2. **Review documentation**: Read all guide documents
3. **Run test suite**: Execute testing checklist
4. **Customize UI**: Modify colors, fonts, layout as needed
5. **Deploy**: Follow deployment guidelines
6. **Monitor**: Set up logging and monitoring

---

## 📧 Verification Checklist

Before going to production:

- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] Can login with all role types
- [ ] Navigation works correctly for each role
- [ ] Create operations work (tenants, users, agents)
- [ ] Read operations work (list pages)
- [ ] Update operations work (edit forms)
- [ ] Delete operations work (with confirmations)
- [ ] Error handling shows proper messages
- [ ] Mobile responsive design works
- [ ] All TypeScript errors resolved
- [ ] No console errors in browser
- [ ] API endpoints validate roles correctly
- [ ] Database connections stable
- [ ] Logout clears session properly
- [ ] Can re-login after logout

---

## 🆘 Getting Help

If you encounter issues:

1. **Check Browser Console**: Press F12 to see any JavaScript errors
2. **Check Backend Logs**: Look at terminal where uvicorn is running
3. **Review Documentation**: Check relevant guide files
4. **Check Database**: Use `python -m prisma studio` to inspect data
5. **Clear Cache**: Clear browser cache and localStorage
6. **Restart Services**: Stop and restart both frontend and backend

---

## 🎉 You're Ready!

Once you've completed these steps, your role-based UI system is ready to use!

**Happy coding!** 🚀

---

## 📞 Support Resources

- **Frontend Issues**: Check `src/` folder structure
- **Backend Issues**: Check `cognefi/app/` folder structure
- **Database Issues**: Check `cognefi/prisma/` files
- **General Questions**: Read the comprehensive guides

---

**Last Updated**: February 2026
**Version**: 1.0
**Status**: Production Ready ✅


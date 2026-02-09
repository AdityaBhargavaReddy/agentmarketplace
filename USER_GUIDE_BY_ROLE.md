# Role-Based UI - User Guide by Role

## 👑 SUPER_ADMIN User Guide

### What is a Super Admin?
A Super Admin has complete system access and can manage everything - tenants, users, agents, and system settings.

### Getting Started

#### 1. Login
- Navigate to `/login`
- Enter your email and password
- Enter the OTP sent to your email
- You'll be redirected to **Admin Dashboard**

#### 2. Admin Dashboard Overview
After login, you land on `/admin-dashboard` which shows:
- **Total Tenants**: Number of organizations using the system
- **Total Users**: Number of users across all tenants
- **Total Agents**: Number of AI agents in the system
- **Quick Actions**: Buttons for common tasks

### Available Pages & Features

#### 📊 Admin Dashboard (`/admin-dashboard`)
**Purpose**: System-wide overview and statistics

**What you see:**
- System statistics cards
- Quick action buttons
- System overview information

**How to use:**
1. Click the Admin Dashboard link in navbar
2. View current system statistics
3. Use quick action buttons to navigate

#### 🏢 Manage Tenants (`/manage-tenants`)
**Purpose**: Create and manage all tenants (organizations)

**What you can do:**
- ✅ View all tenants in a table
- ✅ Create new tenants
- ✅ Edit tenant details
- ✅ Delete tenants
- ✅ View tenant status and subscription plan

**How to create a tenant:**
1. Go to Manage Tenants from navbar
2. Click "Add Tenant" button
3. Fill in the form:
   - **Tenant Name**: Name of the organization (e.g., "Acme Corp")
   - **Tenant Code**: Unique code (e.g., "acme-corp-001")
   - **Industry**: Industry type (e.g., "Technology")
   - **Subscription Plan**: free, pro, or enterprise
   - **Admin Name**: Name of the tenant admin
   - **Admin Email**: Email of the tenant admin
4. Click "Create"
5. A password setup email will be sent to the admin

#### 👥 View All Users (`/users`)
**Purpose**: See all users across all tenants

**What you can see:**
- User names and emails
- User roles (SUPER_ADMIN, TENANT_ADMIN, USER)
- User status (active, pending, disabled)
- User creation dates
- Which tenant they belong to

**How to manage users:**
1. Go to Manage Users from navbar
2. View user list
3. Use action buttons to:
   - View user details
   - Edit user information
   - Delete a user

#### 🤖 View All Agents (`/my-agents`)
**Purpose**: See and manage all agents in the system

**What you can do:**
- ✅ View all agents
- ✅ Create new global agents
- ✅ Edit agent details
- ✅ Manage agent access
- ✅ View agent usage statistics

#### 🎯 Marketplace (`/marketplace`)
**Purpose**: Browse available agents

**You can:**
- Browse all public agents
- View agent details
- Use available agents

---

## 🏢 TENANT_ADMIN User Guide

### What is a Tenant Admin?
A Tenant Admin manages everything within their organization: users and agents. They cannot manage other tenants or the system level settings.

### Getting Started

#### 1. Login
- Navigate to `/login`
- Enter your email and password (set during tenant creation)
- Enter the OTP sent to your email
- You'll be redirected to **Tenant Admin Dashboard**

#### 2. Tenant Admin Dashboard Overview
After login, you land on `/tenant-dashboard` which shows:
- **Total Users**: Number of users in your tenant
- **Active Users**: Number of active users in your tenant
- **Total Agents**: Number of agents in your tenant
- **Quick Actions**: Buttons for common tasks

### Available Pages & Features

#### 📊 Tenant Admin Dashboard (`/tenant-dashboard`)
**Purpose**: Your tenant's overview and statistics

**What you see:**
- Tenant-specific statistics
- Quick action buttons
- Tenant overview information

**How to use:**
1. After login, you're automatically on Tenant Dashboard
2. View your tenant's statistics
3. Use quick action buttons to navigate

#### 👥 Manage Users (`/manage-users`)
**Purpose**: Manage all users in your tenant

**What you can do:**
- ✅ View all users in your tenant
- ✅ Add new users
- ✅ Assign roles (USER or TENANT_ADMIN)
- ✅ Delete users
- ✅ View user status and creation date

**How to add a user:**
1. Go to Manage Users from navbar
2. Click "Add User" button
3. Fill in the form:
   - **Full Name**: User's full name (e.g., "John Doe")
   - **Email**: User's email (e.g., "john@example.com")
   - **Role**: USER or TENANT_ADMIN
4. Click "Add User"
5. System will send password setup email to the new user

**Understanding Roles:**
- **USER**: Can only view and use agents
- **TENANT_ADMIN**: Can manage users and agents (make them co-admin)

#### 🤖 Create Agent (`/create-agent`)
**Purpose**: Create new AI agents for your tenant

**What you can do:**
- ✅ Create new agents
- ✅ Configure agent settings
- ✅ Set visibility (private/public)
- ✅ Add agent configurations

**How to create an agent:**
1. Go to Create Agent from navbar
2. Fill in the form:
   - **Agent Name**: Name of your agent
   - **Description**: What the agent does
   - **Model Provider**: Which AI provider (OpenAI, etc.)
   - **Model Name**: Specific model to use
   - **Temperature**: How creative (0-1)
   - **Instructions**: System instructions
3. Click "Create"

#### 🎯 My Agents (`/my-agents`)
**Purpose**: Manage agents your organization created

**What you can do:**
- ✅ View all your organization's agents
- ✅ Edit agent details
- ✅ Delete agents
- ✅ View agent usage
- ✅ Manage agent access/sharing

#### 📦 Marketplace (`/marketplace`)
**Purpose**: Browse agents from other organizations

**You can:**
- Browse agents from other organizations
- Subscribe to public agents
- View agent details
- Use subscribed agents

---

## 👤 USER (Regular User) Guide

### What is a User?
A User has view-only access. They can browse and use agents that have been shared with them, but cannot create or manage agents and users.

### Getting Started

#### 1. Login
- Navigate to `/login`
- Enter your email and password
- Enter the OTP sent to your email
- You'll be redirected to **Marketplace**

#### 2. Your Dashboard
After login, the system remembers your role:
- Regular users see limited options in the navbar
- Only "Marketplace" is available for action
- You have view-only access to everything

### Available Pages & Features

#### 📦 Marketplace (`/marketplace`)
**Purpose**: Browse and use available agents

**What you can do:**
- ✅ Browse available agents
- ✅ View agent details
- ✅ Use agents assigned to you
- ✅ View agent descriptions and capabilities
- ✅ Subscribe to public agents (if allowed)

**How to use an agent:**
1. Go to Marketplace from navbar
2. Browse available agents
3. Click on an agent to see details
4. If you have access, use the agent
5. Interact with the agent interface

#### 🔍 View Agent Details (`/agent/:agentId`)
**Purpose**: See detailed information about an agent

**What you can see:**
- Agent name and description
- Agent capabilities
- Model information
- Usage instructions
- Configuration details

#### 📊 User Dashboard (`/user-dashboard`)
**Purpose**: Understand your permissions and limitations

**What you see:**
- Overview of your permissions
- List of what you can do:
  - Browse marketplace
  - View agent details
  - Use agents
  - View-only access
- Information about limitations
- How to request more access

**How to request more permissions:**
1. Go to User Dashboard
2. Read "Need More Permissions?" section
3. Contact your tenant administrator
4. They can upgrade your role if needed

---

## 📱 Navigation Guide

### Navbar for All Users
The navbar appears at the top of every page and shows:
- **Logo/Home**: Click to refresh
- **Your Name**: Displays your full name
- **Your Role**: Badge showing your current role
- **Logout**: Sign out and return to login

### Role-Specific Navbar Items

#### If You're SUPER_ADMIN 👑
Navbar shows:
- Marketplace
- Create Agent
- My Agents
- Admin Panel
- Manage Tenants

#### If You're TENANT_ADMIN 🏢
Navbar shows:
- Marketplace
- Create Agent
- My Agents
- Manage Users

#### If You're USER 👤
Navbar shows:
- Marketplace Only

---

## 🆘 Common Tasks

### Super Admin
**How to create a tenant?**
1. Click "Tenants" in navbar
2. Click "Add Tenant"
3. Fill in form and submit

**How to view all users?**
1. Click "Admin Panel" in navbar
2. See total users count
3. Click "View All Users" button

**How to delete a user?**
1. Click "Admin Panel" in navbar
2. Click "View All Users"
3. Find the user and click delete button

### Tenant Admin
**How to add a user to my tenant?**
1. Click "Manage Users" in navbar
2. Click "Add User"
3. Fill in form with user details
4. Click "Add User"
5. User gets email with password setup link

**How to make someone a co-admin?**
1. Click "Manage Users" in navbar
2. Click edit on user
3. Change role to "TENANT_ADMIN"
4. Save changes

**How to create an agent?**
1. Click "Create Agent" in navbar
2. Fill in agent details
3. Click "Create"
4. Agent is ready to use

### Regular User
**How to use an agent?**
1. Click "Marketplace" in navbar
2. Browse available agents
3. Click on agent name
4. Click "Use" button (if available)
5. Interact with agent

**How to request admin access?**
1. Click "Marketplace" in navbar
2. Look for user dashboard link
3. Contact your tenant administrator
4. Request elevated permissions

---

## ⚙️ Account Settings

### Viewing Your Profile
1. Click your name in navbar
2. View your profile information
3. See your email and role

### Changing Your Password
*This is done during login process with OTP*

To reset password:
1. Log out
2. Go to login page
3. Click "Forgot Password"
4. Follow the reset link sent to your email

### Logging Out
1. Click "Logout" in navbar
2. You'll be returned to login page
3. All sessions end

---

## 🔐 Security Tips

1. **Keep passwords safe**: Never share your password
2. **Log out when done**: Always logout when finished
3. **Verify emails**: Only click setup links from official emails
4. **Report issues**: Tell admin if you see unauthorized access
5. **Use strong password**: When setting up account

---

## 📞 Getting Help

If you have issues:

1. **Can't login?**
   - Check email for OTP
   - Verify credentials are correct
   - Ask admin to reset your password

2. **Access Denied error?**
   - You might not have permission for that page
   - Ask your tenant admin to upgrade your role
   - Contact system admin for further help

3. **Want to add users (but can't)?**
   - You need TENANT_ADMIN role or higher
   - Ask your tenant admin to upgrade you

4. **Want to create tenants (but can't)?**
   - You need SUPER_ADMIN role
   - Contact system administrator

5. **General questions?**
   - Check the ROLE_BASED_UI_GUIDE.md file
   - Ask your tenant administrator
   - Contact system support

---

## 🎓 Quick Reference

| Task | SUPER_ADMIN | TENANT_ADMIN | USER |
|------|-------------|--------------|------|
| Create Tenant | ✅ | ❌ | ❌ |
| Add User | ✅ | ✅ | ❌ |
| Create Agent | ✅ | ✅ | ❌ |
| Browse Marketplace | ✅ | ✅ | ✅ |
| Use Agent | ✅ | ✅ | ✅ |
| View Dashboard | ✅ | ✅ | ✅ |

---

## 🚀 Ready to Start?

1. **Super Admin**: Go to `/admin-dashboard` after login
2. **Tenant Admin**: Go to `/tenant-dashboard` after login
3. **User**: Go to `/marketplace` after login

Happy using the AI Marketplace! 🎉


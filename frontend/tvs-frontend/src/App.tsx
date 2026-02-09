import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import RoleBasedRoute from './components/RoleBasedRoute';
import AdminNav from './components/AdminNav';
import Login from './pages/Login';
import SetPassword from './pages/SetPassword';
import Home from './pages/Home';
import Marketplace from './pages/Marketplace';
import AgentDetail from './pages/AgentDetail';
import MyAgents from './pages/MyAgents';
import CreateAgent from './pages/CreateAgent';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import TenantAdminDashboard from './pages/TenantAdminDashboard';
import ManageTenants from './pages/ManageTenants';
import ManageUsers from './pages/ManageUsers';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50">
          <AdminNav />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/auth/set-password" element={<SetPassword />} />

            {/* Home Route - Intelligent redirect */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            />

            {/* Super Admin Routes */}
            <Route
              path="/admin-dashboard"
              element={
                <ProtectedRoute>
                  <RoleBasedRoute allowedRoles={['SUPER_ADMIN']}>
                    <AdminDashboard />
                  </RoleBasedRoute>
                </ProtectedRoute>
              }
            />
            <Route
              path="/manage-tenants"
              element={
                <ProtectedRoute>
                  <RoleBasedRoute allowedRoles={['SUPER_ADMIN']}>
                    <ManageTenants />
                  </RoleBasedRoute>
                </ProtectedRoute>
              }
            />

            {/* Tenant Admin Routes */}
            <Route
              path="/tenant-dashboard"
              element={
                <ProtectedRoute>
                  <RoleBasedRoute allowedRoles={['TENANT_ADMIN']}>
                    <TenantAdminDashboard />
                  </RoleBasedRoute>
                </ProtectedRoute>
              }
            />
            <Route
              path="/manage-users"
              element={
                <ProtectedRoute>
                  <RoleBasedRoute allowedRoles={['SUPER_ADMIN', 'TENANT_ADMIN']}>
                    <ManageUsers />
                  </RoleBasedRoute>
                </ProtectedRoute>
              }
            />

            {/* User Dashboard */}
            <Route
              path="/user-dashboard"
              element={
                <ProtectedRoute>
                  <RoleBasedRoute allowedRoles={['USER']}>
                    <UserDashboard />
                  </RoleBasedRoute>
                </ProtectedRoute>
              }
            />

            {/* Shared Routes */}
            <Route
              path="/marketplace"
              element={
                <ProtectedRoute>
                  <Marketplace />
                </ProtectedRoute>
              }
            />
            <Route
              path="/agent/:agentId"
              element={
                <ProtectedRoute>
                  <AgentDetail />
                </ProtectedRoute>
              }
            />
            <Route
              path="/my-agents"
              element={
                <ProtectedRoute>
                  <RoleBasedRoute allowedRoles={['SUPER_ADMIN', 'TENANT_ADMIN']}>
                    <MyAgents />
                  </RoleBasedRoute>
                </ProtectedRoute>
              }
            />
            <Route
              path="/create-agent"
              element={
                <ProtectedRoute>
                  <RoleBasedRoute allowedRoles={['SUPER_ADMIN', 'TENANT_ADMIN']}>
                    <CreateAgent />
                  </RoleBasedRoute>
                </ProtectedRoute>
              }
            />

            {/* Catch-all - Redirect to login */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

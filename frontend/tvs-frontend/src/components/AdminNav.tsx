import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, User, Package, MessageSquare, Settings, Users, Building2 } from 'lucide-react';

export default function AdminNav() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (!isAuthenticated) return null;

  const isSuperAdmin = user?.role === 'SUPER_ADMIN';
  const isTenantAdmin = user?.role === 'TENANT_ADMIN';

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-xl font-bold text-primary-600">
              AI Marketplace
            </Link>
            <div className="flex gap-4">
              {/* All users can see marketplace */}
              <Link
                to="/marketplace"
                className="flex items-center gap-2 text-gray-700 hover:text-primary-600 transition-colors"
              >
                <Package className="w-4 h-4" />
                Marketplace
              </Link>

              {/* Create agent - available for admin and tenant admin */}
              {(isSuperAdmin || isTenantAdmin) && (
                <Link
                  to="/create-agent"
                  className="flex items-center gap-2 text-gray-700 hover:text-primary-600 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  Create Agent
                </Link>
              )}

              {/* My Agents - available for admin and tenant admin */}
              {(isSuperAdmin || isTenantAdmin) && (
                <Link
                  to="/my-agents"
                  className="flex items-center gap-2 text-gray-700 hover:text-primary-600 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  My Agents
                </Link>
              )}

              {/* Manage Users - for admin and tenant admin */}
              {(isSuperAdmin || isTenantAdmin) && (
                <Link
                  to="/manage-users"
                  className="flex items-center gap-2 text-gray-700 hover:text-primary-600 transition-colors"
                >
                  <Users className="w-4 h-4" />
                  Manage Users
                </Link>
              )}

              {/* Admin Panel - only for super admin */}
              {isSuperAdmin && (
                <Link
                  to="/admin-dashboard"
                  className="flex items-center gap-2 text-gray-700 hover:text-primary-600 transition-colors"
                >
                  <Settings className="w-4 h-4" />
                  Admin Panel
                </Link>
              )}

              {/* Manage Tenants - only for super admin */}
              {isSuperAdmin && (
                <Link
                  to="/manage-tenants"
                  className="flex items-center gap-2 text-gray-700 hover:text-primary-600 transition-colors"
                >
                  <Building2 className="w-4 h-4" />
                  Tenants
                </Link>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-gray-700">
              <User className="w-4 h-4" />
              <span className="text-sm font-medium">{user?.full_name}</span>
              <span className="text-xs bg-gray-200 px-2 py-1 rounded text-gray-600">
                {user?.role}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-gray-700 hover:text-red-600 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="text-sm">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Building2, Users, Zap, BarChart3 } from 'lucide-react';
import api from '../services/api';

interface DashboardStats {
  tenantsCount: number;
  usersCount: number;
  agentsCount: number;
}

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats>({
    tenantsCount: 0,
    usersCount: 0,
    agentsCount: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setIsLoading(true);
        // Fetch tenants count
        const tenantsRes = await api.get('http://localhost:8000/api/tenants');
        const usersRes = await api.get('http://localhost:8000/api/users');
        
        setStats({
          tenantsCount: tenantsRes.data.length || 0,
          usersCount: usersRes.data.length || 0,
          agentsCount: 0,
        });
        setError(null);
      } catch (err) {
        console.error('Error fetching stats:', err);
        setError('Failed to load dashboard stats');
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-600">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Super Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome, {user?.full_name}. Manage your entire system.</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <p className="text-red-700">{error}</p>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-600 text-sm font-semibold uppercase tracking-wide">Total Tenants</p>
              <p className="text-4xl font-bold text-blue-900 mt-2">{stats.tenantsCount}</p>
            </div>
            <Building2 className="w-12 h-12 text-blue-400 opacity-20" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-600 text-sm font-semibold uppercase tracking-wide">Total Users</p>
              <p className="text-4xl font-bold text-purple-900 mt-2">{stats.usersCount}</p>
            </div>
            <Users className="w-12 h-12 text-purple-400 opacity-20" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-600 text-sm font-semibold uppercase tracking-wide">Total Agents</p>
              <p className="text-4xl font-bold text-green-900 mt-2">{stats.agentsCount}</p>
            </div>
            <Zap className="w-12 h-12 text-green-400 opacity-20" />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="/manage-tenants"
            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center gap-2 justify-center"
          >
            <Building2 className="w-5 h-5" />
            Manage Tenants
          </a>
          <a
            href="/manage-users"
            className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center gap-2 justify-center"
          >
            <Users className="w-5 h-5" />
            View All Users
          </a>
          <a
            href="/my-agents"
            className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center gap-2 justify-center"
          >
            <Zap className="w-5 h-5" />
            View All Agents
          </a>
        </div>
      </div>

      {/* System Overview */}
      <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          System Overview
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-50 rounded p-4">
            <h3 className="font-semibold text-gray-900 mb-2">Tenant Management</h3>
            <p className="text-gray-600 text-sm">
              Create and manage tenants, view tenant-specific data, and oversee all tenant activities.
            </p>
          </div>
          <div className="bg-gray-50 rounded p-4">
            <h3 className="font-semibold text-gray-900 mb-2">User Management</h3>
            <p className="text-gray-600 text-sm">
              View all users across tenants, manage user roles, and handle user permissions.
            </p>
          </div>
          <div className="bg-gray-50 rounded p-4">
            <h3 className="font-semibold text-gray-900 mb-2">Agent Management</h3>
            <p className="text-gray-600 text-sm">
              Monitor all agents, view agent performance, and manage agent access permissions.
            </p>
          </div>
          <div className="bg-gray-50 rounded p-4">
            <h3 className="font-semibold text-gray-900 mb-2">System Control</h3>
            <p className="text-gray-600 text-sm">
              Full system control including tenant creation, user role management, and agent deployment.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

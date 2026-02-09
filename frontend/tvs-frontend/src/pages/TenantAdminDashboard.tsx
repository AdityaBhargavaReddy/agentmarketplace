import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Users, Zap, BarChart3 } from 'lucide-react';
import api from '../services/api';

interface TenantAdminStats {
  totalUsers: number;
  totalAgents: number;
  activeUsers: number;
}

export default function TenantAdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<TenantAdminStats>({
    totalUsers: 0,
    totalAgents: 0,
    activeUsers: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setIsLoading(true);
        // Fetch users for this tenant
        const usersRes = await api.get(`http://localhost:8000/api/users?tenant_id=${user?.tenant_id}`);
        
        setStats({
          totalUsers: usersRes.data.length || 0,
          totalAgents: 0,
          activeUsers: usersRes.data.filter((u: any) => u.status === 'active').length || 0,
        });
        setError(null);
      } catch (err) {
        console.error('Error fetching stats:', err);
        setError('Failed to load dashboard stats');
      } finally {
        setIsLoading(false);
      }
    };

    if (user?.tenant_id) {
      fetchStats();
    }
  }, [user?.tenant_id]);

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
        <h1 className="text-3xl font-bold text-gray-900">Tenant Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome, {user?.full_name}. Manage your tenant.</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <p className="text-red-700">{error}</p>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-600 text-sm font-semibold uppercase tracking-wide">Total Users</p>
              <p className="text-4xl font-bold text-purple-900 mt-2">{stats.totalUsers}</p>
            </div>
            <Users className="w-12 h-12 text-purple-400 opacity-20" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-600 text-sm font-semibold uppercase tracking-wide">Active Users</p>
              <p className="text-4xl font-bold text-green-900 mt-2">{stats.activeUsers}</p>
            </div>
            <Users className="w-12 h-12 text-green-400 opacity-20" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-600 text-sm font-semibold uppercase tracking-wide">Total Agents</p>
              <p className="text-4xl font-bold text-blue-900 mt-2">{stats.totalAgents}</p>
            </div>
            <Zap className="w-12 h-12 text-blue-400 opacity-20" />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="/manage-users"
            className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center gap-2 justify-center"
          >
            <Users className="w-5 h-5" />
            Manage Users
          </a>
          <a
            href="/create-agent"
            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center gap-2 justify-center"
          >
            <Zap className="w-5 h-5" />
            Create Agent
          </a>
          <a
            href="/my-agents"
            className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center gap-2 justify-center"
          >
            <Zap className="w-5 h-5" />
            View Agents
          </a>
        </div>
      </div>

      {/* Tenant Overview */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          Tenant Overview
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-50 rounded p-4">
            <h3 className="font-semibold text-gray-900 mb-2">User Management</h3>
            <p className="text-gray-600 text-sm">
              Add, remove, and manage users within your tenant. Control user access and permissions.
            </p>
          </div>
          <div className="bg-gray-50 rounded p-4">
            <h3 className="font-semibold text-gray-900 mb-2">Agent Management</h3>
            <p className="text-gray-600 text-sm">
              Create and manage AI agents for your tenant. Control who has access to each agent.
            </p>
          </div>
          <div className="bg-gray-50 rounded p-4">
            <h3 className="font-semibold text-gray-900 mb-2">Tenant Details</h3>
            <p className="text-gray-600 text-sm">
              View and manage tenant settings, subscription, and configuration options.
            </p>
          </div>
          <div className="bg-gray-50 rounded p-4">
            <h3 className="font-semibold text-gray-900 mb-2">Activity</h3>
            <p className="text-gray-600 text-sm">
              Monitor user activity, agent usage, and system events within your tenant.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Eye, Package, Zap, BarChart3 } from 'lucide-react';

export default function UserDashboard() {
  const { user } = useAuth();

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Welcome, {user?.full_name}!</h1>
        <p className="text-gray-600 mt-2">Browse and explore AI agents in the marketplace.</p>
      </div>

      {/* User Permissions Info */}
      <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-6 mb-8">
        <div className="flex items-start gap-4">
          <Eye className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
          <div>
            <h2 className="text-lg font-semibold text-blue-900 mb-2">Your Permissions</h2>
            <p className="text-blue-700 text-sm">
              As a regular user, you have view access to the AI Marketplace. You can browse available agents, 
              view their details, and use agents that have been shared with you.
            </p>
          </div>
        </div>
      </div>

      {/* Available Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">What You Can Do</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <Package className="w-8 h-8 text-blue-600 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Browse Marketplace</h3>
              <p className="text-sm text-gray-600">Explore available AI agents and view their capabilities.</p>
            </div>
          </div>
          <div className="flex gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <Zap className="w-8 h-8 text-green-600 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Use Agents</h3>
              <p className="text-sm text-gray-600">Access and use agents that have been shared with you.</p>
            </div>
          </div>
          <div className="flex gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <BarChart3 className="w-8 h-8 text-purple-600 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">View Agent Details</h3>
              <p className="text-sm text-gray-600">See detailed information about each agent and its capabilities.</p>
            </div>
          </div>
          <div className="flex gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <Eye className="w-8 h-8 text-orange-600 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">View-Only Access</h3>
              <p className="text-sm text-gray-600">All your access is read-only for security and control.</p>
            </div>
          </div>
        </div>
      </div>

      {/* For More Access */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
        <h3 className="font-semibold text-amber-900 mb-2">Need More Permissions?</h3>
        <p className="text-amber-700 text-sm mb-4">
          If you need to create agents or manage users, please contact your tenant administrator. 
          They can upgrade your permissions as needed.
        </p>
      </div>
    </main>
  );
}

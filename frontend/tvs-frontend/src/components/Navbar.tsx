import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, User, Package, MessageSquare } from 'lucide-react';

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (!isAuthenticated) return null;

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <Link to="/marketplace" className="text-xl font-bold text-primary-600">
              AI Marketplace
            </Link>
            <div className="flex gap-4">
              <Link
                to="/marketplace"
                className="flex items-center gap-2 text-gray-700 hover:text-primary-600 transition-colors"
              >
                <Package className="w-4 h-4" />
                Marketplace
              </Link>
              <Link
                to="/my-agents"
                className="flex items-center gap-2 text-gray-700 hover:text-primary-600 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                My Agents
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-gray-700">
              <User className="w-4 h-4" />
              <span className="text-sm">{user?.full_name}</span>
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

import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Layout = ({ children }) => {
  const { userData, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true); // Desktop sidebar state

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      // Error handled in context
    }
  };

  const isActive = (path) => location.pathname === path;

  const getMenuItems = () => {
    if (!userData) return [];

    const items = [
      { path: '/dashboard', label: 'Dashboard', icon: '📊' }
    ];

    if (userData.role === 'super_admin') {
      items.push({ path: '/users', label: 'User Management', icon: '👥' });
    }

    if (userData.role === 'admin' || userData.role === 'super_admin') {
      items.push(
        { path: '/beneficiaries', label: 'Beneficiaries', icon: '👤' },
        { path: '/register-beneficiary', label: 'Register Beneficiary', icon: '➕' },
        { path: '/schedule', label: 'Food Scheduling', icon: '📅' },
        { path: '/centers', label: 'Distribution Centers', icon: '📍' },
        // Make Distribution visible to admin and super_admin as it is for staff
        { path: '/distribution', label: 'Distribution', icon: '📦' }
      );
    }

    if (userData.role === 'staff') {
      items.push(
        { path: '/beneficiaries', label: 'View Beneficiaries', icon: '👤' },
        { path: '/distribution', label: 'Distribution', icon: '📦' }
      );
      // Allow staff to see register page unless explicitly disabled via canCreateBeneficiaries === false
      if (userData?.canCreateBeneficiaries !== false) {
        items.push({ path: '/register-beneficiary', label: 'Register Beneficiary', icon: '➕' });
      }
    }

    return items;
  };

  return (
    <div className="min-h-screen bg-app text-gray-800">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle menu"
        className="md:hidden fixed top-4 left-4 z-20 bg-primary text-white p-2 rounded-lg shadow-lg"
      >
        {mobileMenuOpen ? '✕' : '☰'}
      </button>

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 bg-surface border-r border-gray-100 z-10 transition-all duration-300 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 ${sidebarOpen ? 'md:w-72' : 'md:w-20'}`}>
        <div className="flex flex-col h-full">
          {/* Logo with Toggle Button */}
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-md bg-primary flex items-center justify-center text-white font-semibold text-lg">FD</div>
              <div className={`${sidebarOpen ? 'block' : 'hidden'}`}>
                <h1 className="text-lg font-semibold text-gray-900">Food Distribution</h1>
                <p className="text-xs text-muted mt-0.5">NGO System</p>
              </div>
            </div>

            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="hidden md:inline-flex items-center justify-center w-8 h-8 bg-surface border border-gray-200 text-muted rounded-md shadow-sm hover:bg-gray-50"
              title={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
            >
              {sidebarOpen ? '◀' : '▶'}
            </button>
          </div>

          {/* User Info */}
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold">{userData?.name?.charAt(0).toUpperCase() || 'U'}</div>
              <div className={`${sidebarOpen ? 'ml-3 block' : 'sr-only'}`}>
                <p className="text-sm font-medium text-gray-900 truncate">{userData?.name || 'User'}</p>
                <p className="text-xs text-muted capitalize">{userData?.role?.replace('_', ' ') || 'Role'}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
            {getMenuItems().map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center transition-colors rounded-md px-3 py-2 text-sm ${isActive(item.path) ? 'bg-primary text-white' : 'text-gray-700 hover:bg-gray-50'}`}
              >
                <div className="w-8 h-8 flex items-center justify-center text-lg icon icon-ghost">{item.icon}</div>
                <div className={`${sidebarOpen ? 'ml-3 font-medium' : 'hidden'}`}>{item.label}</div>
              </Link>
            ))}
          </nav>

          {/* Logout */}
          <div className="p-3 border-t border-gray-100">
            <button
              onClick={() => {
                handleLogout();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center px-3 py-2 rounded-md text-sm text-red-600 hover:bg-red-50"
            >
              <span className="w-8 h-8 flex items-center justify-center icon icon-ghost">🚪</span>
              <span className={`${sidebarOpen ? 'ml-3 font-medium' : 'hidden'}`}>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-[5] md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'md:ml-72' : 'md:ml-20'}`}>
        <div className="p-4 md:p-8">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;


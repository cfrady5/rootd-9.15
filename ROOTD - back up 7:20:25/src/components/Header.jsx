import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Leaf, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { toast } from '@/components/ui/use-toast';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const navItems = [
    { name: 'About Us', path: '/about' },
    { name: 'Dashboard', path: '/dashboard', requiresAuth: true, roles: ['athlete'] },
    { name: 'Athlete Profile', path: '/athlete-profile', requiresAuth: true, roles: ['athlete'] },
    { name: 'Personality Test', path: '/personality-test', requiresAuth: true, roles: ['athlete'] },
    { name: 'NIL Director Portal', path: '/nil-director-portal', requiresAuth: false },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
    toast({
      title: "Logged out successfully!",
    });
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-dark-green shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-3">
            <div className="bg-medium-green p-2 rounded-lg">
              <Leaf className="h-7 w-7 text-white" />
            </div>
            <span className="text-3xl font-bold text-cream">Rootd</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => {
              if (item.requiresAuth && !user) return null;
              if (item.roles && user && !item.roles.includes(user.role)) return null;
              
              if (item.path === '/nil-director-portal' && user?.role === 'athlete') return null;

              if (['/dashboard', '/athlete-profile', '/personality-test'].includes(item.path) && user?.role === 'admin') return null;

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 transform hover:scale-105 ${
                    isActive(item.path)
                      ? 'bg-cream text-dark-green shadow-md'
                      : 'text-cream hover:bg-medium-green'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            
            {user && (
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold text-cream hover:bg-red-500/80 transition-all duration-300 transform hover:scale-105"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            )}
          </nav>

          {!user && (
            <div className="hidden md:block">
              <Link to="/login" className="btn-primary inline-block">
                Login / Sign Up
              </Link>
            </div>
          )}

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-cream hover:text-medium-green hover:bg-cream/10"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden pb-4"
          >
            <div className="flex flex-col space-y-2 pt-2 pb-3">
              {navItems.map((item) => {
                if (item.requiresAuth && !user) return null;
                if (item.roles && user && !item.roles.includes(user.role)) return null;

                if (item.path === '/nil-director-portal' && user?.role === 'athlete') return null;

                if (['/dashboard', '/athlete-profile', '/personality-test'].includes(item.path) && user?.role === 'admin') return null;

                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                      isActive(item.path)
                        ? 'bg-cream text-dark-green'
                        : 'text-cream hover:bg-medium-green'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
              {user ? (
                <button
                  onClick={() => { handleLogout(); setIsMenuOpen(false); }}
                  className="flex items-center space-x-2 w-full text-left px-3 py-2 rounded-md text-base font-medium text-cream hover:bg-red-500/80"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Logout</span>
                </button>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="btn-primary inline-block mt-4 text-center"
                >
                  Login / Sign Up
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </header>
  );
};

export default Header;
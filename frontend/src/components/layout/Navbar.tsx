import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Car, Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isBrowseActive = location.pathname.startsWith('/browse') || location.pathname.startsWith('/vehicles');
  const isAboutActive = location.pathname.startsWith('/about');
  const isContactActive = location.pathname.startsWith('/contact');

  const getDesktopClass = (isActive: boolean) => 
    isActive
      ? "border-brand text-slate-900 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
      : "border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium";

  const getMobileClass = (isActive: boolean) => 
    isActive
      ? "block pl-3 pr-4 py-2 border-l-4 border-brand bg-brand-50 text-base font-semibold text-brand-700"
      : "block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-slate-600 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-800";

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex flex-shrink-0 items-center">
              <Car className="h-8 w-8 text-brand-dark" />
              <span className="ml-2 text-xl font-bold text-slate-900 tracking-tight">RideShare</span>
            </Link>
            <div className="hidden md:ml-6 md:flex md:space-x-8">
              <Link to="/browse" className={getDesktopClass(isBrowseActive)}>
                Browse Vehicles
              </Link>
              <Link to="/about" className={getDesktopClass(isAboutActive)}>
                About Us
              </Link>
              <Link to="/contact" className={getDesktopClass(isContactActive)}>
                Contact
              </Link>
            </div>
          </div>
          <div className="hidden md:ml-6 md:flex md:items-center space-x-4">
            {user ? (
              <>
                <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="text-slate-500 hover:text-slate-700 p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-brand">
                  <span className="sr-only">Dashboard</span>
                  <LayoutDashboard className="h-6 w-6" />
                </Link>
                <div className="relative flex items-center gap-3">
                  <div className="flex flex-col items-end">
                    <span className="text-sm font-medium text-slate-900">{user.name}</span>
                    <span className="text-xs text-slate-500 capitalize">{user.role}</span>
                  </div>
                  <img
                    className="h-8 w-8 rounded-full"
                    src={user.avatar}
                    alt={user.name}
                  />
                  <button
                    onClick={handleLogout}
                    className="ml-4 text-slate-500 hover:text-brand-dark p-2 rounded-full"
                    title="Logout"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-slate-500 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium">
                  Log in
                </Link>
                <Link to="/register" className="bg-brand hover:bg-brand-dark text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                  Sign up
                </Link>
              </>
            )}
          </div>
          <div className="-mr-2 flex items-center md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-slate-200">
          <div className="pt-2 pb-3 space-y-1">
            <Link to="/browse" className={getMobileClass(isBrowseActive)}>Browse Vehicles</Link>
            <Link to="/about" className={getMobileClass(isAboutActive)}>About Us</Link>
            <Link to="/contact" className={getMobileClass(isContactActive)}>Contact</Link>
          </div>
          <div className="pt-4 pb-3 border-t border-slate-200">
            {user ? (
              <>
                <div className="flex items-center px-4">
                  <div className="flex-shrink-0">
                    <img className="h-10 w-10 rounded-full" src={user.avatar} alt="" />
                  </div>
                  <div className="ml-3">
                    <div className="text-base font-medium text-slate-800">{user.name}</div>
                    <div className="text-sm font-medium text-slate-500">{user.email}</div>
                  </div>
                </div>
                <div className="mt-3 space-y-1">
                  <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="block px-4 py-2 text-base font-medium text-slate-500 hover:text-slate-800 hover:bg-slate-100">
                    Dashboard
                  </Link>
                  <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-base font-medium text-slate-500 hover:text-slate-800 hover:bg-slate-100">
                    Sign out
                  </button>
                </div>
              </>
            ) : (
              <div className="mt-3 space-y-1 flex flex-col px-4 gap-2">
                <Link to="/login" className="block text-center w-full bg-slate-100 text-slate-800 px-4 py-2 rounded-md font-medium">Log in</Link>
                <Link to="/register" className="block text-center w-full bg-brand text-white px-4 py-2 rounded-md font-medium">Sign up</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

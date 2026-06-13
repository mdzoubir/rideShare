import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Navbar from './Navbar';
import { 
  LayoutDashboard, 
  Calendar, 
  CarFront, 
  PlusCircle, 
  Heart, 
  MessageSquare, 
  Settings,
  Users,
  FileText
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface DashboardLayoutProps {
  isAdmin?: boolean;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ isAdmin = false }) => {
  const { user } = useAuth();
  const location = useLocation();

  const userLinks = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, exact: true },
    { name: 'My Bookings', href: '/dashboard/bookings', icon: Calendar },
    { name: 'My Listings', href: '/dashboard/listings', icon: CarFront },
    { name: 'Add Listing', href: '/dashboard/listings/new', icon: PlusCircle },
    { name: 'Wishlist', href: '/dashboard/wishlist', icon: Heart },
    { name: 'Messages', href: '/dashboard/messages', icon: MessageSquare },
    { name: 'Profile', href: '/dashboard/profile', icon: Settings },
  ];

  const adminLinks = [
    { name: 'Overview', href: '/admin', icon: LayoutDashboard, exact: true },
    { name: 'Manage Users', href: '/admin/users', icon: Users },
    { name: 'Manage Listings', href: '/admin/listings', icon: CarFront },
    { name: 'Manage Bookings', href: '/admin/bookings', icon: FileText },
  ];

  const links = isAdmin ? adminLinks : userLinks;

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Navbar />
      
      <div className="flex-1 flex flex-col md:flex-row max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 gap-8">
        {/* Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-200 bg-slate-50">
              <h2 className="text-lg font-semibold text-slate-800">
                {isAdmin ? 'Admin Panel' : 'User Dashboard'}
              </h2>
              <p className="text-sm text-slate-500">Welcome, {user?.name}</p>
            </div>
            <nav className="p-2 space-y-1">
              {links.map((link) => {
                const isActive = link.exact 
                  ? location.pathname === link.href 
                  : location.pathname.startsWith(link.href);
                  
                return (
                  <NavLink
                    key={link.name}
                    to={link.href}
                    className={cn(
                      isActive 
                        ? 'bg-brand-50 text-brand-700 bg-brand/10 text-brand-dark' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                      'group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors'
                    )}
                  >
                    <link.icon
                      className={cn(
                        isActive ? 'text-brand-dark' : 'text-slate-400 group-hover:text-slate-500',
                        'flex-shrink-0 -ml-1 mr-3 h-5 w-5'
                      )}
                      aria-hidden="true"
                    />
                    <span className="truncate">{link.name}</span>
                  </NavLink>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

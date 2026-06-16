import React from 'react';
import { Link } from 'react-router-dom';
import { Car, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center mb-4">
              <Car className="h-8 w-8 text-brand" />
              <span className="ml-2 text-xl font-bold text-white tracking-tight">RideShare</span>
            </Link>
            <p className="text-sm text-slate-400 mb-4">
              The premier peer-to-peer car and motorcycle rental marketplace. Rent the perfect vehicle or share your own to earn extra money.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors text-sm">
                Facebook
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors text-sm">
                Twitter
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors text-sm">
                Instagram
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Vehicles</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/browse?type=car" className="hover:text-brand transition-colors">Cars</Link></li>
              <li><Link to="/browse?type=motorcycle" className="hover:text-brand transition-colors">Motorcycles</Link></li>
              <li><Link to="/browse" className="hover:text-brand transition-colors">All Vehicles</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-brand transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-brand transition-colors">Contact</Link></li>
              <li><Link to="/terms" className="hover:text-brand transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy" className="hover:text-brand transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Subscribe</h3>
            <p className="text-sm text-slate-400 mb-4">Get the latest news and offers.</p>
            <form className="flex" onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter email"
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-l-md text-white focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand sm:text-sm"
              />
              <button
                type="submit"
                className="bg-brand hover:bg-brand-dark px-3 py-2 border border-transparent rounded-r-md text-white flex items-center justify-center transition-colors"
              >
                <Mail className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-800 text-sm text-center text-slate-500">
          <p>&copy; {new Date().getFullYear()} RideShare. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

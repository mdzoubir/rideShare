import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Car, Calendar, MapPin, Shield, Zap } from 'lucide-react';
import Button from '../../components/common/Button';
import VehicleCard from '../../components/vehicle/VehicleCard';
import { api } from '../../utils/api';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [featuredVehicles, setFeaturedVehicles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchFeatured = async () => {
      setLoading(true);
      try {
        const data = await api.vehicles.getAll({ sort_by: 'rating', per_page: 3 });
        setFeaturedVehicles(data);
      } catch (e) {
        console.error('Failed to fetch featured vehicles:', e);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/browse?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/browse');
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* ... Hero Section unchanged ... */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1920&q=80" 
            alt="Hero background" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 md:pt-40 md:pb-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
              Find your perfect ride, or share yours to earn.
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl">
              Join the world's largest peer-to-peer car and motorcycle sharing marketplace.
              Book the vehicle you want, wherever you want it, from local hosts.
            </p>
            
            <div className="bg-white p-4 rounded-xl shadow-2xl">
              <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 flex items-center bg-slate-50 border border-slate-200 rounded-lg px-4 py-2">
                  <MapPin className="text-slate-400 h-5 w-5 mr-3" />
                  <input 
                    type="text" 
                    placeholder="Where to?" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-transparent border-none focus:ring-0 w-full text-slate-900 outline-none placeholder-slate-500"
                  />
                </div>
                <div className="flex-1 flex items-center bg-slate-50 border border-slate-200 rounded-lg px-4 py-2">
                  <Calendar className="text-slate-400 h-5 w-5 mr-3" />
                  <input 
                    type="date" 
                    className="bg-transparent border-none focus:ring-0 w-full text-slate-900 outline-none"
                  />
                </div>
                <Button type="submit" size="lg" className="md:w-auto w-full">
                  <Search className="h-5 w-5 mr-2" />
                  Search
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Vehicles Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Featured Vehicles</h2>
              <p className="text-slate-600">Discover top-rated cars and motorcycles from our community.</p>
            </div>
            <Link to="/browse" className="hidden md:flex text-brand hover:text-brand-dark font-medium items-center transition-colors">
              View all
              <span aria-hidden="true" className="ml-1">&rarr;</span>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
              [1, 2, 3].map(i => (
                <div key={i} className="bg-white rounded-xl h-80 animate-pulse border border-slate-200"></div>
              ))
            ) : (
              featuredVehicles.map(vehicle => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))
            )}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Button variant="outline" onClick={() => navigate('/browse')} className="w-full">
              View all vehicles
            </Button>
          </div>
        </div>
      </section>

      {/* ... Rest of components ... */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-16">How RideShare Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center">
              <div className="bg-brand-50 p-6 rounded-2xl mb-6">
                <Search className="h-10 w-10 text-brand" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">1. Find a vehicle</h3>
              <p className="text-slate-600">Enter your location and dates to browse thousands of cars and motorcycles shared by local hosts.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-brand-50 p-6 rounded-2xl mb-6">
                <Calendar className="h-10 w-10 text-brand" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">2. Book your trip</h3>
              <p className="text-slate-600">Book online instantly. Choose from daily or weekly rentals with flexible cancellation policies.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-brand-50 p-6 rounded-2xl mb-6">
                <Car className="h-10 w-10 text-brand" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">3. Hit the road</h3>
              <p className="text-slate-600">Meet the host, grab the keys, and enjoy your adventure. Return the vehicle when you're done.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-brand relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-y-0 right-0 w-1/2 bg-brand-dark/20 clip-path-slant" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">
          <div className="text-white max-w-xl mb-10 md:mb-0">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Got a car or motorcycle gathering dust?</h2>
            <p className="text-brand-50 text-lg mb-8">
              Turn your depreciating asset into an earning engine. Join thousands of hosts who are paying off their loans or earning extra income on RideShare.
            </p>
            <Button variant="secondary" size="lg" onClick={() => navigate('/register')}>
              Become a Host Today
            </Button>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 text-white">
              <Shield className="h-8 w-8 mb-3 text-brand-100" />
              <h4 className="font-bold text-lg mb-1">$1M Liability Insurance</h4>
              <p className="text-sm text-brand-50">You're covered every time you share.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 text-white mt-8">
              <Zap className="h-8 w-8 mb-3 text-brand-100" />
              <h4 className="font-bold text-lg mb-1">Total Control</h4>
              <p className="text-sm text-brand-50">Set your own prices and schedule.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

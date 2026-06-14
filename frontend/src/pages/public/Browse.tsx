import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../../utils/api';
import VehicleCard from '../../components/vehicle/VehicleCard';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { Filter, Search, X } from 'lucide-react';

const Browse: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Local state for filters (initialized from URL)
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [typeFilter, setTypeFilter] = useState<string>(searchParams.get('type') || 'all');
  const [minPrice, setMinPrice] = useState<number>(Number(searchParams.get('min_price')) || 0);
  const [maxPrice, setMaxPrice] = useState<number>(Number(searchParams.get('max_price')) || 1000);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const fetchFilteredVehicles = async () => {
    setLoading(true);
    try {
      const filters: any = {};
      if (searchTerm) filters.brand = searchTerm; // backend uses brand like search
      if (typeFilter !== 'all') filters.type = typeFilter;
      if (minPrice > 0) filters.min_price = minPrice;
      if (maxPrice < 1000) filters.max_price = maxPrice;
      
      const data = await api.vehicles.getAll(filters);
      setVehicles(data);
    } catch (e) {
      console.error('Failed to fetch filtered vehicles:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFilteredVehicles();
  }, [searchTerm, typeFilter, minPrice, maxPrice]);

  const handleReset = () => {
    setSearchTerm('');
    setTypeFilter('all');
    setMinPrice(0);
    setMaxPrice(1000);
    setSearchParams({});
  };

  return (
    <div className="bg-slate-50 min-h-screen pt-8 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Find your ride</h1>
          
          <div className="flex gap-4">
            <div className="flex-1 max-w-xl">
              <Input
                placeholder="Search by brand..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                leftIcon={<Search className="h-5 w-5" />}
              />
            </div>
            <Button 
              variant="outline" 
              className="md:hidden"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
            >
              <Filter className="h-5 w-5 mr-2" />
              Filters
            </Button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Filter Sidebar */}
          <div className={`
            md:w-64 flex-shrink-0 bg-white p-6 rounded-xl border border-slate-200 h-fit
            ${isFilterOpen ? 'block' : 'hidden md:block'}
          `}>
            <div className="flex justify-between items-center mb-6 md:hidden">
              <h2 className="text-lg font-semibold text-slate-800">Filters</h2>
              <button onClick={() => setIsFilterOpen(false)} className="p-2 text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-8">
              {/* Vehicle Type */}
              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-4">Vehicle Type</h3>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input 
                      type="radio" 
                      name="type" 
                      className="text-brand focus:ring-brand h-4 w-4" 
                      checked={typeFilter === 'all'}
                      onChange={() => setTypeFilter('all')}
                    />
                    <span className="ml-2 text-slate-700">All Vehicles</span>
                  </label>
                  <label className="flex items-center">
                    <input 
                      type="radio" 
                      name="type" 
                      className="text-brand focus:ring-brand h-4 w-4" 
                      checked={typeFilter === 'car'}
                      onChange={() => setTypeFilter('car')}
                    />
                    <span className="ml-2 text-slate-700">Cars Only</span>
                  </label>
                  <label className="flex items-center">
                    <input 
                      type="radio" 
                      name="type" 
                      className="text-brand focus:ring-brand h-4 w-4" 
                      checked={typeFilter === 'motorcycle'}
                      onChange={() => setTypeFilter('motorcycle')}
                    />
                    <span className="ml-2 text-slate-700">Motorcycles Only</span>
                  </label>
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-4">Price per day</h3>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <label className="text-xs text-slate-500 mb-1 block">Min ($)</label>
                    <input 
                      type="number" 
                      className="w-full border-slate-300 rounded-md text-sm focus:ring-brand focus:border-brand"
                      value={minPrice}
                      onChange={(e) => setMinPrice(Number(e.target.value))}
                      min={0}
                    />
                  </div>
                  <div className="flex-1">
                    <label className="text-xs text-slate-500 mb-1 block">Max ($)</label>
                    <input 
                      type="number" 
                      className="w-full border-slate-300 rounded-md text-sm focus:ring-brand focus:border-brand"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      min={0}
                    />
                  </div>
                </div>
              </div>
              
              <Button 
                variant="outline" 
                className="w-full"
                onClick={handleReset}
              >
                Reset Filters
              </Button>

            </div>
          </div>

          {/* Results Grid */}
          <div className="flex-1">
            <div className="mb-4 text-sm text-slate-500">
              {loading ? 'Searching...' : (
                <>Showing <span className="font-semibold text-slate-900">{vehicles.length}</span> vehicles</>
              )}
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="bg-white rounded-xl h-80 animate-pulse border border-slate-200"></div>
                ))}
              </div>
            ) : vehicles.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {vehicles.map(vehicle => (
                  <VehicleCard key={vehicle.id} vehicle={vehicle} />
                ))}
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
                <div className="bg-slate-100 rounded-full h-16 w-16 flex items-center justify-center mx-auto mb-4">
                  <Search className="h-8 w-8 text-slate-400" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">No vehicles found</h3>
                <p className="text-slate-500 max-w-md mx-auto mb-6">
                  We couldn't find any vehicles matching your current filters. Try adjusting your search criteria.
                </p>
                <Button onClick={handleReset}>
                  Clear all filters
                </Button>
              </div>
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Browse;

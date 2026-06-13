import React, { useState, useMemo } from 'react';
import { useData } from '../../context/DataContext';
import VehicleCard from '../../components/vehicle/VehicleCard';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { Filter, Search, X } from 'lucide-react';

const Browse: React.FC = () => {
  const { vehicles } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'car' | 'motorcycle'>('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const activeVehicles = vehicles.filter(v => v.status === 'active');

  const filteredVehicles = useMemo(() => {
    return activeVehicles.filter(v => {
      // Type filter
      if (typeFilter !== 'all' && v.type !== typeFilter) return false;
      
      // Search term filter (brand, model, location)
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        if (
          !v.brand.toLowerCase().includes(searchLower) && 
          !v.model.toLowerCase().includes(searchLower) && 
          !v.location.toLowerCase().includes(searchLower)
        ) {
          return false;
        }
      }

      // Price filter
      if (v.pricePerDay < priceRange[0] || v.pricePerDay > priceRange[1]) return false;

      return true;
    });
  }, [activeVehicles, typeFilter, searchTerm, priceRange]);

  return (
    <div className="bg-slate-50 min-h-screen pt-8 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Find your ride</h1>
          
          <div className="flex gap-4">
            <div className="flex-1 max-w-xl">
              <Input
                placeholder="Search by brand, model, or city..."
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
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                      min={0}
                    />
                  </div>
                  <div className="flex-1">
                    <label className="text-xs text-slate-500 mb-1 block">Max ($)</label>
                    <input 
                      type="number" 
                      className="w-full border-slate-300 rounded-md text-sm focus:ring-brand focus:border-brand"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      min={0}
                    />
                  </div>
                </div>
              </div>
              
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => {
                  setTypeFilter('all');
                  setSearchTerm('');
                  setPriceRange([0, 500]);
                }}
              >
                Reset Filters
              </Button>

            </div>
          </div>

          {/* Results Grid */}
          <div className="flex-1">
            <div className="mb-4 text-sm text-slate-500">
              Showing <span className="font-semibold text-slate-900">{filteredVehicles.length}</span> vehicles
            </div>

            {filteredVehicles.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredVehicles.map(vehicle => (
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
                <Button onClick={() => {
                  setTypeFilter('all');
                  setSearchTerm('');
                  setPriceRange([0, 500]);
                }}>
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

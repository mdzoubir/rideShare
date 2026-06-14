import React, { useState, useEffect } from 'react';
import { Heart, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';
import VehicleCard from '../../components/vehicle/VehicleCard';
import { api, type Vehicle } from '../../utils/api';
import toast from 'react-hot-toast';

const Wishlist: React.FC = () => {
  const [wishlistItems, setWishlistItems] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchWishlist = async () => {
    setLoading(true);
    try {
      const items = await api.wishlist.get();
      setWishlistItems(items);
    } catch (e) {
      console.error('Failed to load wishlist:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const handleRemove = async (vehicleId: string) => {
    try {
      await api.wishlist.remove(vehicleId);
      setWishlistItems(prev => prev.filter(v => v.id !== vehicleId));
      toast.success('Removed from wishlist');
    } catch (e) {
      console.error('Failed to remove from wishlist:', e);
      toast.error('Failed to remove from wishlist');
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Wishlist</h1>
      
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : wishlistItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistItems.map(vehicle => (
            <VehicleCard 
              key={vehicle.id} 
              vehicle={vehicle} 
              action={
                <Button 
                  variant="outline" 
                  className="w-full text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                  onClick={(e) => {
                    e.preventDefault();
                    handleRemove(vehicle.id);
                  }}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Remove from Wishlist
                </Button>
              }
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
          <Heart className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-slate-900 mb-2">Your wishlist is empty</h3>
          <p className="text-slate-500 mb-6">Save vehicles you like by clicking the heart icon while browsing.</p>
          <Link to="/browse">
            <Button>Explore Vehicles</Button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Wishlist;


import React from 'react';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';

const Wishlist: React.FC = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Wishlist</h1>
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
        <Heart className="h-12 w-12 text-slate-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-slate-900 mb-2">Your wishlist is empty</h3>
        <p className="text-slate-500 mb-6">Save vehicles you like by clicking the heart icon while browsing.</p>
        <Link to="/browse">
          <Button>Explore Vehicles</Button>
        </Link>
      </div>
    </div>
  );
};

export default Wishlist;

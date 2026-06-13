import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Link } from 'react-router-dom';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { CarFront, Edit, Trash2, PlusCircle } from 'lucide-react';

const MyListings: React.FC = () => {
  const { user } = useAuth();
  const { vehicles, deleteVehicle } = useData();

  if (!user) return null;

  const myListings = vehicles.filter(v => v.ownerId === user.id);

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this listing? This action cannot be undone.')) {
      deleteVehicle(id);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-900">My Listings</h1>
        <Link to="/dashboard/listings/new">
          <Button leftIcon={<PlusCircle className="h-4 w-4" />}>
            Add Vehicle
          </Button>
        </Link>
      </div>

      {myListings.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
          <CarFront className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-slate-900 mb-2">No listings yet</h3>
          <p className="text-slate-500 mb-6">You haven't listed any vehicles to share. Start earning today!</p>
          <Link to="/dashboard/listings/new">
            <Button>Create your first listing</Button>
          </Link>
        </div>
      ) : (
        <div className="bg-white shadow-sm rounded-xl border border-slate-200 overflow-hidden">
          <ul className="divide-y divide-slate-200">
            {myListings.map(vehicle => (
              <li key={vehicle.id} className="p-6 hover:bg-slate-50 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="flex flex-col sm:flex-row gap-6 flex-1">
                    <div className="h-24 w-32 flex-shrink-0 overflow-hidden rounded-lg bg-slate-100">
                      <img src={vehicle.images[0]} alt={vehicle.brand} className="h-full w-full object-cover" />
                    </div>
                    
                    <div className="flex flex-col justify-center flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-lg font-bold text-slate-900">
                          <Link to={`/vehicle/${vehicle.id}`} className="hover:text-brand">
                            {vehicle.brand} {vehicle.model} ({vehicle.year})
                          </Link>
                        </h3>
                        <Badge variant={
                          vehicle.status === 'active' ? 'success' : 
                          vehicle.status === 'pending' ? 'warning' : 'danger'
                        } className="capitalize">
                          {vehicle.status}
                        </Badge>
                      </div>
                      
                      <div className="text-sm text-slate-500 mb-1">
                        ${vehicle.pricePerDay} / day
                      </div>
                      <div className="text-sm text-slate-500">
                        {vehicle.location}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 border-t sm:border-t-0 sm:border-l border-slate-200 pt-4 sm:pt-0 sm:pl-6">
                    <Link to={`/dashboard/listings/edit/${vehicle.id}`}>
                      <Button variant="outline" size="sm" leftIcon={<Edit className="h-4 w-4" />}>
                        Edit
                      </Button>
                    </Link>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                      onClick={() => handleDelete(vehicle.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default MyListings;

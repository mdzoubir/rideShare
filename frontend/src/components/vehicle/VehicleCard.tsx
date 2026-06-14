import React from 'react';
import { Link } from 'react-router-dom';
import type { Vehicle } from '../../data/mockData';
import { Star, MapPin, Users, Fuel, Gauge } from 'lucide-react';
import Badge from '../common/Badge';

interface VehicleCardProps {
  vehicle: Vehicle;
  action?: React.ReactNode;
}

const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle, action }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col h-full group">
      <Link to={`/vehicle/${vehicle.id}`} className="relative h-48 overflow-hidden block">
        <img 
          src={vehicle.images[0] || 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80'} 
          alt={`${vehicle.brand} ${vehicle.model}`} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge variant={vehicle.type === 'car' ? 'info' : 'warning'}>
            {vehicle.type === 'car' ? 'Car' : 'Motorcycle'}
          </Badge>
          {vehicle.status !== 'active' && (
            <Badge variant="default" className="capitalize">{vehicle.status}</Badge>
          )}
        </div>
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md flex items-center shadow-sm">
          <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
          <span className="ml-1 text-sm font-semibold text-slate-800">{vehicle.rating}</span>
        </div>
      </Link>
      
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand transition-colors">
              <Link to={`/vehicle/${vehicle.id}`}>{vehicle.brand} {vehicle.model}</Link>
            </h3>
            <p className="text-sm text-slate-500">{vehicle.year}</p>
          </div>
          <div className="text-right">
            <span className="text-xl font-bold text-slate-900">${vehicle.pricePerDay}</span>
            <span className="text-sm text-slate-500">/day</span>
          </div>
        </div>

        <div className="flex items-center text-sm text-slate-500 mb-4 mt-1">
          <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
          <span className="truncate">{vehicle.location}</span>
        </div>

        <div className="grid grid-cols-3 gap-2 mt-auto pt-4 border-t border-slate-100">
          <div className="flex flex-col items-center justify-center p-2 bg-slate-50 rounded-lg">
            <Users className="h-4 w-4 text-slate-400 mb-1" />
            <span className="text-xs font-medium text-slate-700">{vehicle.seats || 2} Seats</span>
          </div>
          <div className="flex flex-col items-center justify-center p-2 bg-slate-50 rounded-lg">
            <Gauge className="h-4 w-4 text-slate-400 mb-1" />
            <span className="text-xs font-medium text-slate-700">{vehicle.transmission || 'Auto'}</span>
          </div>
          <div className="flex flex-col items-center justify-center p-2 bg-slate-50 rounded-lg">
            <Fuel className="h-4 w-4 text-slate-400 mb-1" />
            <span className="text-xs font-medium text-slate-700">{vehicle.fuelType || 'Gas'}</span>
          </div>
        </div>
        
        {action && (
          <div className="mt-4 border-t border-slate-100 pt-4">
            {action}
          </div>
        )}
      </div>
    </div>
  );
};

export default VehicleCard;

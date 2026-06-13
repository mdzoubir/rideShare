import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Link } from 'react-router-dom';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { Calendar, MapPin } from 'lucide-react';

const MyBookings: React.FC = () => {
  const { user } = useAuth();
  const { bookings, vehicles, updateBooking } = useData();

  if (!user) return null;

  const myBookings = bookings
    .filter(b => b.renterId === user.id)
    .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());

  const handleCancel = (bookingId: string) => {
    if (confirm('Are you sure you want to cancel this booking?')) {
      updateBooking(bookingId, { status: 'cancelled' });
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-6">My Bookings</h1>

      {myBookings.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
          <Calendar className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-slate-900 mb-2">No bookings yet</h3>
          <p className="text-slate-500 mb-6">You haven't booked any vehicles yet. Start exploring!</p>
          <Link to="/browse">
            <Button>Find a ride</Button>
          </Link>
        </div>
      ) : (
        <div className="bg-white shadow-sm rounded-xl border border-slate-200 overflow-hidden">
          <ul className="divide-y divide-slate-200">
            {myBookings.map(booking => {
              const vehicle = vehicles.find(v => v.id === booking.vehicleId);
              if (!vehicle) return null;

              return (
                <li key={booking.id} className="p-6 hover:bg-slate-50 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <div className="flex flex-col sm:flex-row gap-6 flex-1">
                      <div className="h-24 w-32 flex-shrink-0 overflow-hidden rounded-lg bg-slate-100">
                        <img src={vehicle.images[0]} alt={vehicle.brand} className="h-full w-full object-cover" />
                      </div>
                      
                      <div className="flex flex-col justify-center flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="text-lg font-bold text-slate-900">
                            <Link to={`/vehicle/${vehicle.id}`} className="hover:text-brand">
                              {vehicle.brand} {vehicle.model}
                            </Link>
                          </h3>
                          <Badge variant={
                            booking.status === 'upcoming' ? 'info' : 
                            booking.status === 'active' ? 'success' :
                            booking.status === 'cancelled' ? 'danger' : 'default'
                          } className="capitalize">
                            {booking.status}
                          </Badge>
                        </div>
                        
                        <div className="text-sm text-slate-500 flex items-center mb-1">
                          <Calendar className="h-4 w-4 mr-1" />
                          {booking.startDate} to {booking.endDate}
                        </div>
                        <div className="text-sm text-slate-500 flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {vehicle.location}
                        </div>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 sm:border-l border-slate-200 pt-4 sm:pt-0 sm:pl-6 sm:w-48">
                      <div className="text-lg font-bold text-slate-900 sm:mb-2">
                        ${booking.totalPrice}
                      </div>
                      {booking.status === 'upcoming' && (
                        <Button variant="outline" size="sm" onClick={() => handleCancel(booking.id)} className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200">
                          Cancel
                        </Button>
                      )}
                      {booking.status === 'completed' && (
                        <Button variant="outline" size="sm">
                          Leave Review
                        </Button>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};

export default MyBookings;

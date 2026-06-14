import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Link } from 'react-router-dom';
import { CarFront, CalendarCheck, CreditCard, Bell } from 'lucide-react';
import { api } from '../../utils/api';

const DashboardHome: React.FC = () => {
  const { user } = useAuth();
  const { bookings } = useData();
  const [userStats, setUserStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      if (!user) return;
      try {
        const data = await api.stats.getUserStats();
        setUserStats(data);
      } catch (e) {
        console.error('Failed to fetch user stats', e);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [user]);

  if (!user) return null;

  const myBookings = bookings.filter(b => b.renterId === user.id);
  const activeBookings = myBookings.filter(b => b.status === 'pending' || b.status === 'approved' || b.status === 'active');

  const stats = [
    { name: 'Active Bookings', value: userStats?.active_bookings?.toString() || '0', icon: CalendarCheck, color: 'text-blue-500', bg: 'bg-blue-100' },
    { name: 'My Listings', value: userStats?.total_listings?.toString() || '0', icon: CarFront, color: 'text-emerald-500', bg: 'bg-emerald-100' },
    { name: 'Total Earnings', value: `$${userStats?.total_earnings || 0}`, icon: CreditCard, color: 'text-amber-500', bg: 'bg-amber-100' },
    { name: 'Unread Messages', value: userStats?.unread_messages?.toString() || '0', icon: Bell, color: 'text-purple-500', bg: 'bg-purple-100' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Overview</h1>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {stats.map((item) => (
          <div key={item.name} className="bg-white overflow-hidden shadow-sm rounded-xl border border-slate-200">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className={`${item.bg} rounded-md p-3`}>
                    <item.icon className={`h-6 w-6 ${item.color}`} aria-hidden="true" />
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-slate-500 truncate">{item.name}</dt>
                    <dd>
                      {loading ? (
                        <div className="h-6 w-16 bg-slate-200 animate-pulse rounded mt-1"></div>
                      ) : (
                        <div className="text-lg font-bold text-slate-900">{item.value}</div>
                      )}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <div className="bg-white shadow-sm rounded-xl border border-slate-200">
          <div className="p-6 border-b border-slate-200 flex justify-between items-center">
            <h2 className="text-lg font-medium text-slate-900">Upcoming Trips</h2>
            <Link to="/dashboard/bookings" className="text-sm font-medium text-brand hover:text-brand-dark">View all</Link>
          </div>
          <div className="p-6">
            {activeBookings.length > 0 ? (
              <ul className="divide-y divide-slate-100 -mt-6">
                {activeBookings.slice(0, 3).map(booking => {
                  const vehicle = booking.vehicle;
                  return (
                    <li key={booking.id} className="py-6 flex">
                      <div className="h-16 w-24 flex-shrink-0 overflow-hidden rounded-md border border-slate-200 bg-slate-100">
                        {vehicle && (
                          <img
                            src={vehicle.images[0]}
                            alt={vehicle.brand}
                            className="h-full w-full object-cover object-center"
                          />
                        )}
                      </div>
                      <div className="ml-4 flex flex-1 flex-col justify-center">
                        <div>
                          <div className="flex justify-between text-base font-medium text-slate-900">
                            <h3>{vehicle ? `${vehicle.brand} ${vehicle.model}` : 'Vehicle'}</h3>
                            <p className="ml-4">${booking.totalPrice}</p>
                          </div>
                          <p className="mt-1 text-sm text-slate-500">
                            {booking.startDate} to {booking.endDate}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="text-center py-6 text-slate-500">
                <p>No upcoming trips.</p>
                <Link to="/browse" className="text-brand hover:underline mt-2 inline-block">Find a ride</Link>
              </div>
            )}
          </div>
        </div>

        {/* Action Center */}
        <div className="bg-white shadow-sm rounded-xl border border-slate-200">
          <div className="p-6 border-b border-slate-200">
            <h2 className="text-lg font-medium text-slate-900">Action Center</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="bg-brand-50 rounded-lg p-4 flex items-start">
                <div className="flex-shrink-0">
                  <CarFront className="h-6 w-6 text-brand" />
                </div>
                <div className="ml-3 flex-1">
                  <h3 className="text-sm font-medium text-brand-700">Ready to earn?</h3>
                  <p className="text-sm text-brand-700/80 mt-1">List your car or motorcycle and start earning money today.</p>
                  <Link to="/dashboard/listings/new" className="mt-2 inline-block text-sm font-medium text-brand hover:text-brand-dark">Create Listing &rarr;</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;

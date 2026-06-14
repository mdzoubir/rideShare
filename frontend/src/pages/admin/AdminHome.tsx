import React, { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import { Users, CarFront, CalendarCheck, DollarSign } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

interface AdminStats {
  total_users: number;
  total_vehicles: number;
  pending_listings: number;
  total_bookings: number;
  active_bookings: number;
  total_revenue: number;
}

interface RevenueOverTime {
  revenue: number;
  month: string;
}

interface VehiclesByType {
  type: string;
  count: number;
}

const AdminHome: React.FC = () => {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [revenueData, setRevenueData] = useState<any[]>([]);
  const [categoryData, setCategoryData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const formatMonthName = (monthStr: string) => {
    try {
      const [year, month] = monthStr.split('-');
      const date = new Date(Number(year), Number(month) - 1);
      return date.toLocaleString('default', { month: 'short' });
    } catch (e) {
      return monthStr;
    }
  };

  useEffect(() => {
    const fetchAllStats = async () => {
      setLoading(true);
      try {
        const [statsRes, revenueRes, vehiclesRes] = await Promise.all([
          api.stats.getAdminStats(),
          api.stats.getAdminRevenueOverTime(),
          api.stats.getAdminVehiclesByType()
        ]);

        setStats(statsRes);

        // Map revenue over time
        const mappedRevenue = (revenueRes || []).map((r: RevenueOverTime) => ({
          name: formatMonthName(r.month),
          revenue: Number(r.revenue)
        }));
        
        // If empty, provide a default layout
        if (mappedRevenue.length === 0) {
          setRevenueData([
            { name: 'No Data', revenue: 0 }
          ]);
        } else {
          setRevenueData(mappedRevenue);
        }

        // Map vehicles by type
        const mappedCategories = (vehiclesRes || []).map((v: VehiclesByType) => ({
          name: v.type === 'car' ? 'Cars' : v.type === 'motorcycle' ? 'Motorcycles' : v.type,
          value: Number(v.count)
        }));

        setCategoryData(mappedCategories);
      } catch (e) {
        console.error('Failed to load admin stats:', e);
      } finally {
        setLoading(false);
      }
    };

    fetchAllStats();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const statItems = [
    { 
      name: 'Total Users', 
      value: (stats?.total_users || 0).toString(), 
      icon: Users, 
      color: 'text-blue-500', 
      bg: 'bg-blue-100' 
    },
    { 
      name: 'Total Listings', 
      value: (stats?.total_vehicles || 0).toString(), 
      icon: CarFront, 
      color: 'text-emerald-500', 
      bg: 'bg-emerald-100' 
    },
    { 
      name: 'Active Bookings', 
      value: (stats?.active_bookings || 0).toString(), 
      icon: CalendarCheck, 
      color: 'text-purple-500', 
      bg: 'bg-purple-100' 
    },
    { 
      name: 'Total Revenue', 
      value: `$${stats?.total_revenue || 0}`, 
      icon: DollarSign, 
      color: 'text-amber-500', 
      bg: 'bg-amber-100' 
    },
  ];

  const COLORS = ['#0ea5e9', '#f59e0b', '#10b981', '#8b5cf6'];

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Platform Overview</h1>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {statItems.map((item) => (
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
                      <div className="text-lg font-bold text-slate-900">{item.value}</div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Revenue Chart */}
        <div className="bg-white shadow-sm rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-medium text-slate-900 mb-6">Revenue Overview</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                  cursor={{ fill: '#f1f5f9' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="revenue" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Chart */}
        <div className="bg-white shadow-sm rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-medium text-slate-900 mb-6">Listings by Category</h2>
          <div className="h-80 flex flex-col items-center justify-center">
            {categoryData.length === 0 ? (
              <div className="text-slate-500 text-sm">No vehicles found</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={120}
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                  >
                    {categoryData.map((_entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminHome;


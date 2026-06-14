import React, { useState, useEffect } from 'react';
import { api, type Booking } from '../../utils/api';
import DataTable from '../../components/common/DataTable';
import Badge from '../../components/common/Badge';

const ManageBookings: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const data = await api.admin.bookings.getAll();
      setBookings(data);
    } catch (e) {
      console.error('Failed to load admin bookings:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // Map to flat format for easy searching in DataTable
  const displayData = bookings.map(booking => ({
    ...booking,
    vehicleName: booking.vehicle ? `${booking.vehicle.brand} ${booking.vehicle.model}` : 'Unknown',
    renterName: booking.renter ? booking.renter.name : `User #${booking.renterId}`
  }));

  const columns = [
    {
      key: 'id',
      header: 'Booking ID',
      sortable: true,
      render: (booking: any) => <span className="text-slate-500 font-mono text-xs">{booking.id}</span>
    },
    {
      key: 'vehicleName',
      header: 'Vehicle',
      sortable: true,
      render: (booking: any) => (
        <span className="font-medium text-slate-900">{booking.vehicleName}</span>
      )
    },
    {
      key: 'renterName',
      header: 'Renter',
      sortable: true,
      render: (booking: any) => (
        <div>
          <div className="font-medium text-slate-900">{booking.renterName}</div>
          <div className="text-xs text-slate-500">{booking.renter?.email || ''}</div>
        </div>
      )
    },
    {
      key: 'dates',
      header: 'Dates',
      render: (booking: any) => <span className="text-slate-600">{booking.startDate} to {booking.endDate}</span>
    },
    {
      key: 'totalPrice',
      header: 'Amount',
      sortable: true,
      render: (booking: any) => <span className="font-semibold text-slate-900">${booking.totalPrice}</span>
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (booking: any) => (
        <Badge variant={
          booking.status === 'pending' ? 'info' : 
          booking.status === 'approved' || booking.status === 'active' ? 'success' :
          booking.status === 'cancelled' || booking.status === 'rejected' ? 'danger' : 'default'
        } className="capitalize">
          {booking.status}
        </Badge>
      )
    }
  ];

  return (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">Manage Bookings</h1>
      </div>
      
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <DataTable 
          data={displayData}
          columns={columns}
          searchPlaceholder="Search by ID, vehicle, or renter..."
          searchKeys={['id', 'vehicleName', 'renterName']}
        />
      )}
    </div>
  );
};

export default ManageBookings;


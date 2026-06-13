import React from 'react';
import { useData } from '../../context/DataContext';
import type { Booking } from '../../data/mockData';
import DataTable from '../../components/common/DataTable';
import Badge from '../../components/common/Badge';

const ManageBookings: React.FC = () => {
  const { bookings, vehicles } = useData();

  const columns = [
    {
      key: 'id',
      header: 'Booking ID',
      sortable: true,
      render: (booking: Booking) => <span className="text-slate-500 font-mono text-xs">{booking.id}</span>
    },
    {
      key: 'vehicleId',
      header: 'Vehicle',
      render: (booking: Booking) => {
        const vehicle = vehicles.find(v => v.id === booking.vehicleId);
        return vehicle ? <span className="font-medium text-slate-900">{vehicle.brand} {vehicle.model}</span> : <span className="text-slate-400">Unknown</span>;
      }
    },
    {
      key: 'renterId',
      header: 'Renter ID',
      render: (booking: Booking) => <span className="text-slate-500 font-mono text-xs">{booking.renterId}</span>
    },
    {
      key: 'dates',
      header: 'Dates',
      render: (booking: Booking) => <span className="text-slate-600">{booking.startDate} to {booking.endDate}</span>
    },
    {
      key: 'totalPrice',
      header: 'Amount',
      sortable: true,
      render: (booking: Booking) => <span className="font-semibold text-slate-900">${booking.totalPrice}</span>
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (booking: Booking) => (
        <Badge variant={
          booking.status === 'completed' ? 'success' : 
          booking.status === 'upcoming' ? 'info' : 
          booking.status === 'active' ? 'warning' : 'danger'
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
      
      <DataTable 
        data={bookings}
        columns={columns}
        searchPlaceholder="Search by ID..."
        searchKeys={['id', 'renterId', 'ownerId']}
      />
    </div>
  );
};

export default ManageBookings;

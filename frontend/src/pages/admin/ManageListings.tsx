import React, { useState, useEffect } from 'react';
import { api, type Vehicle } from '../../utils/api';
import DataTable from '../../components/common/DataTable';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import toast from 'react-hot-toast';

const ManageListings: React.FC = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchListings = async () => {
    setLoading(true);
    try {
      const data = await api.admin.vehicles.getAll();
      setVehicles(data);
    } catch (e) {
      console.error('Failed to load admin listings:', e);
      toast.error('Failed to load listings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  const handleApprove = async (id: string) => {
    try {
      const updated = await api.admin.vehicles.approve(id);
      setVehicles(prev => prev.map(v => v.id === id ? updated : v));
      toast.success('Listing approved successfully');
    } catch (e) {
      console.error('Failed to approve listing:', e);
      toast.error('Could not approve listing');
    }
  };

  const handleReject = async (id: string) => {
    try {
      const updated = await api.admin.vehicles.reject(id);
      setVehicles(prev => prev.map(v => v.id === id ? updated : v));
      toast.success('Listing rejected successfully');
    } catch (e) {
      console.error('Failed to reject listing:', e);
      toast.error('Could not reject listing');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this listing?')) {
      try {
        await api.admin.vehicles.delete(id);
        setVehicles(prev => prev.filter(v => v.id !== id));
        toast.success('Listing deleted successfully');
      } catch (e) {
        console.error('Failed to delete listing:', e);
        toast.error('Could not delete listing. Make sure it has no active bookings.');
      }
    }
  };

  const columns = [
    {
      key: 'brand',
      header: 'Vehicle',
      sortable: true,
      render: (vehicle: Vehicle) => (
        <div className="flex items-center gap-3">
          <img src={vehicle.images[0]} alt={vehicle.brand} className="h-10 w-14 rounded object-cover" />
          <div>
            <div className="font-medium text-slate-900">{vehicle.brand} {vehicle.model}</div>
            <div className="text-xs text-slate-500">{vehicle.year}</div>
          </div>
        </div>
      )
    },
    {
      key: 'type',
      header: 'Type',
      sortable: true,
      render: (vehicle: Vehicle) => (
        <span className="capitalize text-slate-600">{vehicle.type}</span>
      )
    },
    {
      key: 'pricePerDay',
      header: 'Price/Day',
      sortable: true,
      render: (vehicle: Vehicle) => `$${vehicle.pricePerDay}`
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (vehicle: Vehicle) => (
        <Badge variant={
          vehicle.status === 'active' ? 'success' : 
          vehicle.status === 'pending' ? 'warning' : 'danger'
        } className="capitalize">
          {vehicle.status}
        </Badge>
      )
    }
  ];

  const renderActions = (vehicle: Vehicle) => (
    <div className="flex justify-end gap-2">
      {vehicle.status === 'pending' && (
        <>
          <Button variant="outline" size="sm" onClick={() => handleApprove(vehicle.id)} className="text-emerald-600 hover:bg-emerald-50 border-emerald-200">Approve</Button>
          <Button variant="outline" size="sm" onClick={() => handleReject(vehicle.id)} className="text-amber-600 hover:bg-amber-50 border-amber-200">Reject</Button>
        </>
      )}
      <Button 
        variant="outline" 
        size="sm" 
        className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
        onClick={() => handleDelete(vehicle.id)}
      >
        Delete
      </Button>
    </div>
  );

  return (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">Manage Listings</h1>
      </div>
      
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <DataTable 
          data={vehicles}
          columns={columns}
          searchPlaceholder="Search vehicles by brand or model..."
          searchKeys={['brand', 'model']}
          actions={renderActions}
        />
      )}
    </div>
  );
};

export default ManageListings;


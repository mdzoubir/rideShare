import React from 'react';
import { useData } from '../../context/DataContext';
import type { Vehicle } from '../../data/mockData';
import DataTable from '../../components/common/DataTable';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';

const ManageListings: React.FC = () => {
  const { vehicles, updateVehicle, deleteVehicle } = useData();

  const handleApprove = (id: string) => {
    updateVehicle(id, { status: 'active' });
  };

  const handleReject = (id: string) => {
    updateVehicle(id, { status: 'rejected' });
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this listing?')) {
      deleteVehicle(id);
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
      
      <DataTable 
        data={vehicles}
        columns={columns}
        searchPlaceholder="Search vehicles by brand or model..."
        searchKeys={['brand', 'model']}
        actions={renderActions}
      />
    </div>
  );
};

export default ManageListings;

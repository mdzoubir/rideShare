import React, { useState, useEffect } from 'react';
import { api, type User } from '../../utils/api';
import DataTable from '../../components/common/DataTable';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';

const ManageUsers: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await api.admin.users.getAll();
      setUsers(data);
    } catch (e) {
      console.error('Failed to load users:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this user?')) {
      try {
        await api.admin.users.delete(id);
        setUsers(users.filter(u => u.id !== id));
      } catch (e) {
        console.error('Failed to delete user:', e);
        alert('Could not delete user. Make sure they have no active bookings/listings.');
      }
    }
  };

  const columns = [
    {
      key: 'name',
      header: 'User',
      sortable: true,
      render: (user: User) => (
        <div className="flex items-center gap-3">
          <img src={user.avatar} alt={user.name} className="h-8 w-8 rounded-full" />
          <div className="font-medium text-slate-900">{user.name}</div>
        </div>
      )
    },
    {
      key: 'email',
      header: 'Email',
      sortable: true
    },
    {
      key: 'role',
      header: 'Role',
      sortable: true,
      render: (user: User) => (
        <Badge variant={user.role === 'admin' ? 'info' : 'default'} className="capitalize">
          {user.role}
        </Badge>
      )
    },
    {
      key: 'joinedDate',
      header: 'Joined Date',
      sortable: true
    }
  ];

  const renderActions = (user: User) => (
    <div className="flex justify-end gap-2">
      <Button 
        variant="outline" 
        size="sm" 
        className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
        onClick={() => handleDelete(user.id)}
        disabled={user.role === 'admin'}
      >
        Delete
      </Button>
    </div>
  );

  return (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">Manage Users</h1>
      </div>
      
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <DataTable 
          data={users}
          columns={columns}
          searchPlaceholder="Search users by name or email..."
          searchKeys={['name', 'email']}
          actions={renderActions}
        />
      )}
    </div>
  );
};

export default ManageUsers;


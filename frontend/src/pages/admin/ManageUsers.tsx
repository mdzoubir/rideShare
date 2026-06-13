import React, { useState } from 'react';
import { mockUsers, type User } from '../../data/mockData';
import DataTable from '../../components/common/DataTable';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';

const ManageUsers: React.FC = () => {
  const [users, setUsers] = useState<User[]>(mockUsers);

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(u => u.id !== id));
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
      <Button variant="outline" size="sm">Edit</Button>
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
        <Button>Add User</Button>
      </div>
      
      <DataTable 
        data={users}
        columns={columns}
        searchPlaceholder="Search users by name or email..."
        searchKeys={['name', 'email']}
        actions={renderActions}
      />
    </div>
  );
};

export default ManageUsers;

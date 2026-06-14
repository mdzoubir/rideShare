import React, { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import DataTable from '../../components/common/DataTable';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import toast from 'react-hot-toast';
import { Mail, MailOpen } from 'lucide-react';

const AdminContacts: React.FC = () => {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const data = await api.admin.contacts.getAll();
      setMessages(data);
    } catch (e) {
      console.error('Failed to load contact messages:', e);
      toast.error('Failed to load messages');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleMarkRead = async (id: string) => {
    try {
      const updated = await api.admin.contacts.markRead(id);
      setMessages(prev => prev.map(m => m.id === Number(id) ? { ...m, is_read: true } : m));
      toast.success('Message marked as read');
    } catch (e) {
      console.error('Failed to mark message as read:', e);
      toast.error('Could not update message');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this message?')) {
      try {
        await api.admin.contacts.delete(id);
        setMessages(prev => prev.filter(m => m.id !== Number(id)));
        toast.success('Message deleted');
      } catch (e) {
        console.error('Failed to delete message:', e);
        toast.error('Could not delete message');
      }
    }
  };

  const columns = [
    {
      key: 'name',
      header: 'Sender',
      sortable: true,
      render: (msg: any) => (
        <div>
          <div className="font-medium text-slate-900">{msg.name}</div>
          <div className="text-xs text-slate-500">{msg.email}</div>
        </div>
      )
    },
    {
      key: 'subject',
      header: 'Subject & Message',
      sortable: false,
      render: (msg: any) => (
        <div className="max-w-md">
          <div className="font-medium text-slate-900 truncate">{msg.subject}</div>
          <div className="text-sm text-slate-500 truncate">{msg.message}</div>
        </div>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (msg: any) => (
        <Badge variant={msg.is_read ? 'default' : 'warning'} className="capitalize flex items-center gap-1 w-fit">
          {msg.is_read ? <MailOpen className="h-3 w-3" /> : <Mail className="h-3 w-3" />}
          {msg.is_read ? 'Read' : 'Unread'}
        </Badge>
      )
    },
    {
      key: 'created_at',
      header: 'Date',
      sortable: true,
      render: (msg: any) => {
        const date = new Date(msg.created_at);
        return <div className="text-sm text-slate-600">{date.toLocaleDateString()}</div>;
      }
    }
  ];

  const renderActions = (msg: any) => (
    <div className="flex justify-end gap-2">
      {!msg.is_read && (
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => handleMarkRead(String(msg.id))}
          className="text-brand hover:text-brand-dark hover:bg-brand-50 border-brand-200"
        >
          Mark Read
        </Button>
      )}
      <Button 
        variant="outline" 
        size="sm" 
        className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
        onClick={() => handleDelete(String(msg.id))}
      >
        Delete
      </Button>
    </div>
  );

  return (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">Contact Messages</h1>
      </div>
      
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <DataTable 
          data={messages}
          columns={columns}
          searchPlaceholder="Search messages by name or email..."
          searchKeys={['name', 'email', 'subject']}
          actions={renderActions}
        />
      )}
    </div>
  );
};

export default AdminContacts;

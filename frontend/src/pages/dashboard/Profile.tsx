import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const Profile: React.FC = () => {
  const { user } = useAuth();
  const [isSaving, setIsSaving] = useState(false);

  if (!user) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setIsSaving(false);
    alert('Profile updated successfully!');
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Profile Settings</h1>
      
      <div className="bg-white shadow-sm rounded-xl border border-slate-200 overflow-hidden mb-8">
        <div className="p-6 md:p-8">
          <div className="flex items-center gap-6 mb-8 pb-8 border-b border-slate-100">
            <div className="relative">
              <img src={user.avatar} alt={user.name} className="h-24 w-24 rounded-full object-cover border-4 border-white shadow-md" />
              <button className="absolute bottom-0 right-0 bg-white rounded-full p-1.5 shadow border border-slate-200 hover:bg-slate-50">
                <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
              </button>
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">{user.name}</h2>
              <p className="text-slate-500 capitalize">{user.role} Account</p>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="Full Name" defaultValue={user.name} />
              <Input label="Email Address" type="email" defaultValue={user.email} />
              <Input label="Phone Number" type="tel" placeholder="+1 (555) 000-0000" />
              <Input label="Location" placeholder="San Francisco, CA" />
            </div>

            <div className="pt-4 flex justify-end">
              <Button type="submit" isLoading={isSaving}>Save Changes</Button>
            </div>
          </form>
        </div>
      </div>

      <div className="bg-white shadow-sm rounded-xl border border-slate-200 overflow-hidden">
        <div className="p-6 md:p-8">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Change Password</h2>
          <form className="space-y-6">
            <Input label="Current Password" type="password" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="New Password" type="password" />
              <Input label="Confirm New Password" type="password" />
            </div>
            <div className="pt-4 flex justify-end">
              <Button type="button" variant="outline">Update Password</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;

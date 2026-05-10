import React from 'react';
import Sidebar from '../layout/Sidebar';
import { User, Bell, Shield, LogOut } from 'lucide-react';

const Settings = () => {
  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <div className="flex min-h-screen bg-[#F8F9FD]">
      <Sidebar />
      <main className="flex-1 ml-64 p-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-10">Account Settings</h1>
        <div className="max-w-2xl space-y-4">
          <div className="bg-white p-4 rounded-xl shadow-sm border flex items-center justify-between">
             <div className="flex items-center gap-4">
               <div className="p-3 bg-slate-100 rounded-lg"><User /></div>
               <div><p className="font-bold">Profile Information</p><p className="text-xs text-slate-500">Edit name and email</p></div>
             </div>
             <button className="text-blue-600 font-bold text-sm">Edit</button>
          </div>
          <button onClick={handleLogout} className="w-full bg-red-50 text-red-600 p-4 rounded-xl border border-red-100 font-bold flex items-center justify-center gap-2">
            <LogOut size={18}/> Logout Session
          </button>
        </div>
      </main>
    </div>
  );
};
export default Settings;
import React, { useState } from 'react';
import Sidebar from '../layout/Sidebar';
import { Plus, Search, Filter, MoreVertical } from 'lucide-react';

const Rooms = () => {
  const [rooms] = useState([
    { id: '101', type: 'Single', status: 'Occupied', tenant: 'Lucas M.', price: '8,000' },
    { id: '102', type: 'Double', status: 'Vacant', tenant: '-', price: '12,000' },
    { id: '103', type: 'Single', status: 'Maintenance', tenant: '-', price: '8,000' },
  ]);

  return (
    <div className="flex min-h-screen bg-[#F8F9FD]">
      <Sidebar />
      <main className="flex-1 ml-64 p-10">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Room Management</h1>
            <p className="text-slate-500 mt-1">Manage and monitor all hostel units.</p>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-blue-200">
            <Plus size={20} /> Add New Room
          </button>
        </header>

        {/* Filters & Search */}
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm mb-8 flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search room number or tenant..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50">
            <Filter size={18} /> Filter
          </button>
        </div>

        {/* Rooms Table */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 text-xs uppercase font-bold">
              <tr>
                <th className="px-6 py-4">Room No.</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Current Tenant</th>
                <th className="px-6 py-4">Monthly Rent</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {rooms.map((room) => (
                <tr key={room.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-700">#{room.id}</td>
                  <td className="px-6 py-4 text-slate-600">{room.type}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                      room.status === 'Occupied' ? 'bg-emerald-100 text-emerald-700' :
                      room.status === 'Vacant' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {room.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600 font-medium">{room.tenant}</td>
                  <td className="px-6 py-4 text-slate-900 font-bold">KSH {room.price}</td>
                  <td className="px-6 py-4 text-center">
                    <button className="text-slate-400 hover:text-slate-600 p-1">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default Rooms;
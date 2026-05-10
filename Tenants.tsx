import React, { useState } from 'react';
import { Search, Filter, MoreVertical, UserPlus, Mail, Phone } from 'lucide-react';

const Tenants = () => {
  // Mock data - we will connect this to Neon DB next
  const [tenants] = useState([
    { id: 1, name: "James Mwangi", email: "james@example.com", room: "101", status: "Active", phone: "+254 712 345 678" },
    { id: 2, name: "Mary Wanjiku", email: "mary@example.com", room: "204", status: "Active", phone: "+254 722 987 654" },
    { id: 3, name: "Brian Otieno", room: "305", status: "In Arrears", phone: "+254 733 111 222" },
    { id: 4, name: "Esther Njeri", email: "esther@example.com", room: "102", status: "Active", phone: "+254 700 444 555" },
  ]);

  return (
    <div className="flex min-h-screen bg-[#F8F9FD]">
      {/* Sidebar would go here (same as dashboard) */}
      
      <main className="flex-1 ml-64 p-10">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Tenants Management</h1>
            <p className="text-slate-500 mt-1">Total of {tenants.length} residents currently registered.</p>
          </div>
          <button className="bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-800 transition-all shadow-lg shadow-blue-100">
            <UserPlus size={18}/> Add New Tenant
          </button>
        </header>

        {/* Filters and Search */}
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm mb-8 flex flex-col md:flex-row gap-4 justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18}/>
            <input 
              type="text" 
              placeholder="Search by name, room, or email..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-slate-600 font-medium hover:bg-slate-50">
              <Filter size={18}/> Filter
            </button>
          </div>
        </div>

        {/* Tenants Table */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Tenant Name</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Room</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Contact</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {tenants.map((tenant) => (
                <tr key={tenant.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold text-sm">
                        {tenant.name.charAt(0)}
                      </div>
                      <span className="font-bold text-slate-800">{tenant.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-600">Room {tenant.room}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-xs text-slate-500"><Mail size={12}/> {tenant.email || 'N/A'}</div>
                      <div className="flex items-center gap-2 text-xs text-slate-500"><Phone size={12}/> {tenant.phone}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                      tenant.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                    }`}>
                      {tenant.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-slate-600 p-1">
                      <MoreVertical size={18}/>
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

export default Tenants;
import React from 'react';
import Sidebar from '../layout/Sidebar';
import { BarChart3, TrendingUp, Users } from 'lucide-react';

const Reports = () => {
  return (
    <div className="flex min-h-screen bg-[#F8F9FD]">
      <Sidebar />
      <main className="flex-1 ml-64 p-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-6">Financial Reports</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="font-bold flex items-center gap-2"><TrendingUp size={20} className="text-emerald-500"/> Monthly Growth</h3>
            <div className="h-40 flex items-end gap-2 mt-4">
              {[40, 70, 45, 90, 65].map((h, i) => (
                <div key={i} className="bg-blue-500 w-full rounded-t" style={{ height: `${h}%` }}></div>
              ))}
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="font-bold flex items-center gap-2"><Users size={20} className="text-blue-500"/> Occupancy Rate</h3>
            <p className="text-4xl font-black mt-4">88%</p>
            <p className="text-slate-400 text-sm">Consistent growth over 3 months</p>
          </div>
        </div>
      </main>
    </div>
  );
};
export default Reports;
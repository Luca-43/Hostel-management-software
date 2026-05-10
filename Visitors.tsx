import React from 'react';
import Sidebar from '../layout/Sidebar';
import { UserPlus, Clock } from 'lucide-react';

const Visitors = () => {
  return (
    <div className="flex min-h-screen bg-[#F8F9FD]">
      <Sidebar />
      <main className="flex-1 ml-64 p-10">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold text-slate-900">Visitor Logs</h1>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold text-sm">+ Log Visitor</button>
        </div>
        <div className="bg-white p-10 rounded-2xl border-2 border-dashed border-slate-200 text-center">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
             <Clock className="text-slate-400" />
          </div>
          <p className="text-slate-500 font-medium">No visitors currently logged in today.</p>
        </div>
      </main>
    </div>
  );
};

export default Visitors;
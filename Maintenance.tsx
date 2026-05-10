import React from 'react';
import { Wrench, Clock, CheckCircle2 } from 'lucide-react';

const Maintenance = () => {
  return (
    <div className="flex min-h-screen bg-[#F8F9FD]">
      <main className="flex-1 ml-64 p-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-10">Work Orders</h1>
        
        <div className="flex gap-6 mb-8">
           <button className="px-6 py-2 bg-blue-700 text-white rounded-xl font-bold">All Requests</button>
           <button className="px-6 py-2 bg-white text-slate-500 rounded-xl font-bold hover:bg-slate-50 transition-all">Pending</button>
           <button className="px-6 py-2 bg-white text-slate-500 rounded-xl font-bold hover:bg-slate-50 transition-all">Resolved</button>
        </div>

        <div className="grid grid-cols-1 gap-4">
           {/* List of full maintenance cards with descriptions, room photos, and "Mark as Resolved" buttons */}
           <div className="bg-white p-6 rounded-2xl border-l-4 border-l-red-500 shadow-sm flex justify-between items-center">
              <div className="flex gap-4">
                 <div className="p-4 bg-red-50 text-red-600 rounded-2xl h-fit"><Wrench /></div>
                 <div>
                    <h4 className="font-bold text-slate-900">Burst Pipe - Room 12A</h4>
                    <p className="text-sm text-slate-500 max-w-md">Tenant reported water leaking from the ceiling since 2:00 PM. Requires urgent plumber attention.</p>
                    <div className="flex gap-3 mt-2">
                       <span className="text-xs font-bold text-slate-400 flex items-center gap-1"><Clock size={14}/> 2 hours ago</span>
                    </div>
                 </div>
              </div>
              <button className="bg-slate-900 text-white px-4 py-2 rounded-lg font-bold text-sm">Assign Staff</button>
           </div>
        </div>
      </main>
    </div>
  );
};
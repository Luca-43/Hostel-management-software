import React from 'react';
import Sidebar from '../layout/Sidebar';
import { DollarSign, Download, Filter } from 'lucide-react';

const Payments = () => {
  const history = [
    { id: 'TX-991', tenant: 'James Mwangi', room: '12A', amount: '8,500', date: '05/05/2026', method: 'M-Pesa' },
    { id: 'TX-990', tenant: 'Sarah Druscilla', room: '04B', amount: '12,000', date: '04/05/2026', method: 'Bank Transfer' },
  ];

  return (
    <div className="flex min-h-screen bg-[#F8F9FD]">
      <Sidebar />
      <main className="flex-1 ml-64 p-10">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Rent Payments</h1>
            <p className="text-slate-500 mt-1">Track incoming revenue and payment history.</p>
          </div>
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-emerald-100">
            <Download size={18} /> Export Statement
          </button>
        </header>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold">
              <tr>
                <th className="px-6 py-4">Transaction ID</th>
                <th className="px-6 py-4">Tenant</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Method</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {history.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-blue-600">{tx.id}</td>
                  <td className="px-6 py-4 font-bold text-slate-700">{tx.tenant} <span className="block text-[10px] text-slate-400 font-normal">Room {tx.room}</span></td>
                  <td className="px-6 py-4 font-black text-slate-900 font-mono">KSH {tx.amount}</td>
                  <td className="px-6 py-4 text-slate-500 text-sm">{tx.date}</td>
                  <td className="px-6 py-4"><span className="bg-slate-100 px-3 py-1 rounded-md text-xs font-medium">{tx.method}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default Payments;
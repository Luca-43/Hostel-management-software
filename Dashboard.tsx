import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API = 'http://localhost:5000/api';

const getToken = () => localStorage.getItem('token');
const authHeaders = () => ({
  'Authorization': `Bearer ${getToken()}`,
  'Content-Type': 'application/json',
});

// ─── MODAL COMPONENT ──────────────────────────────────────────────────────────
const Modal = ({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 relative">
      <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 text-2xl font-bold">&times;</button>
      <h3 className="text-xl font-bold text-slate-800 mb-6">{title}</h3>
      {children}
    </div>
  </div>
);

// ─── SIDEBAR ──────────────────────────────────────────────────────────────────
const Sidebar = ({ active, onNavigate, onLogout }: any) => {
  const items = [
    { key: 'dashboard', icon: '📊', label: 'Dashboard' },
    { key: 'rooms', icon: '🚪', label: 'Rooms' },
    { key: 'tenants', icon: '👤', label: 'Tenants' },
    { key: 'payments', icon: '💳', label: 'Payments' },
    { key: 'maintenance', icon: '🔧', label: 'Maintenance' },
  ];

  return (
    <aside className="w-64 bg-[#1A1C2E] text-white flex flex-col fixed h-full shadow-xl z-10">
      <div className="p-6 border-b border-slate-700 flex items-center gap-3">
        <div className="w-8 h-8 bg-[#39FF14] rounded shadow-[0_0_10px_#39FF14]"></div>
        <h1 className="text-xl font-bold tracking-tight">HostelManage</h1>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-1">
        {items.map((item) => (
          <button
            key={item.key}
            onClick={() => onNavigate(item.key)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition text-sm ${
              active === item.key
                ? 'bg-[#39FF14]/10 text-[#39FF14] border border-[#39FF14]/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            {item.icon} {item.label}
          </button>
        ))}
      </nav>
      <div className="p-4">
        <button
          onClick={onLogout}
          className="w-full p-3 text-sm text-rose-400 border border-rose-400/30 rounded-xl hover:bg-rose-500 hover:text-white transition"
        >
          🚪 Logout
        </button>
      </div>
    </aside>
  );
};

// ═════════════════════════════════════════════════════════════════════════════
//  VIEWS
// ═════════════════════════════════════════════════════════════════════════════

// ─── DASHBOARD VIEW ───────────────────────────────────────────────────────────
const DashboardView = ({ adminName }: { adminName: string }) => {
  const [stats, setStats] = useState<any>(null);
  const [rooms, setRooms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [statsRes, roomsRes] = await Promise.all([
          fetch(`${API}/stats`, { headers: authHeaders() }),
          fetch(`${API}/rooms`, { headers: authHeaders() }),
        ]);
        if (!statsRes.ok || !roomsRes.ok) throw new Error('Failed to load data');
        setStats(await statsRes.json());
        setRooms(await roomsRes.json());
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <div className="flex h-full items-center justify-center text-slate-400 text-lg">Loading dashboard...</div>;

  return (
    <div>
      <header className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-[#1A1C2E]">Welcome, {adminName} 👋</h2>
          <p className="text-slate-500 mt-1">Here's what's happening at your hostel today.</p>
        </div>
        <div className="text-right text-sm text-slate-400">{new Date().toDateString()}</div>
      </header>

      {error && (
        <div className="mb-6 p-4 bg-rose-50 border border-rose-200 text-rose-600 rounded-xl">
          ⚠️ {error} — Make sure your backend is running: <code>node server.js</code>
        </div>
      )}

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-10">
        {[
          { label: 'Total Rooms', value: stats?.rooms?.total ?? rooms.length, color: 'border-l-slate-400' },
          { label: 'Available', value: stats?.rooms?.available ?? rooms.filter((r: any) => r.status === 'available').length, color: 'border-l-[#39FF14]' },
          { label: 'Occupied', value: stats?.rooms?.occupied ?? rooms.filter((r: any) => r.status === 'occupied').length, color: 'border-l-rose-400' },
          { label: 'Active Tenants', value: stats?.activeTenants ?? '–', color: 'border-l-blue-400' },
        ].map((s) => (
          <div key={s.label} className={`bg-white p-5 rounded-2xl shadow-sm border border-slate-100 border-l-4 ${s.color}`}>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">{s.label}</p>
            <h3 className="text-4xl font-black text-slate-800 mt-1">{s.value}</h3>
          </div>
        ))}
      </div>

      {/* Revenue card */}
      {stats && (
        <div className="bg-[#1A1C2E] text-white p-6 rounded-2xl mb-8 flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-sm font-semibold uppercase tracking-wider">Monthly Revenue</p>
            <h3 className="text-4xl font-black text-[#39FF14] mt-1">
              KSH {Number(stats.monthlyRevenue || 0).toLocaleString()}
            </h3>
          </div>
          <div className="text-right">
            <p className="text-slate-400 text-sm">Pending Maintenance</p>
            <p className="text-2xl font-bold text-amber-400">{stats.pendingMaintenance} issues</p>
          </div>
        </div>
      )}

      {/* ROOM GRID */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h4 className="text-lg font-bold text-slate-800 mb-5">Room Overview</h4>
        {rooms.length === 0 ? (
          <p className="text-slate-400 text-center py-8">No rooms yet — go to Rooms tab to add some.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {rooms.map((room: any) => (
              <div key={room.id} className="p-4 bg-slate-50 border border-slate-200 rounded-xl hover:border-[#39FF14] transition">
                <div className="flex justify-between items-start mb-1">
                  <span className="font-bold text-slate-700">#{room.room_number}</span>
                  <div className={`w-2 h-2 rounded-full mt-1 ${
                    room.status === 'available' ? 'bg-green-500' :
                    room.status === 'maintenance' ? 'bg-amber-500' : 'bg-rose-500'
                  }`}></div>
                </div>
                <p className="text-[10px] text-slate-400 uppercase">{room.type}</p>
                <p className="text-xs font-bold text-slate-500 mt-1">KSH {Number(room.price).toLocaleString()}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ─── ROOMS VIEW ───────────────────────────────────────────────────────────────
const RoomsView = () => {
  const [rooms, setRooms] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ room_number: '', type: 'Single', status: 'available', price: '8000' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const fetchRooms = async () => {
    try {
      const res = await fetch(`${API}/rooms`, { headers: authHeaders() });
      setRooms(await res.json());
    } catch { setError('Failed to load rooms'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchRooms(); }, []);

  const handleAdd = async () => {
    if (!form.room_number) return alert('Room number is required');
    setSaving(true);
    try {
      const res = await fetch(`${API}/rooms`, {
        method: 'POST', headers: authHeaders(),
        body: JSON.stringify({ ...form, price: parseFloat(form.price) }),
      });
      const data = await res.json();
      if (!res.ok) return alert(data.msg);
      setRooms(prev => [data, ...prev]);
      setShowModal(false);
      setForm({ room_number: '', type: 'Single', status: 'available', price: '8000' });
    } catch { alert('Failed to add room'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this room?')) return;
    await fetch(`${API}/rooms/${id}`, { method: 'DELETE', headers: authHeaders() });
    setRooms(prev => prev.filter(r => r.id !== id));
  };

  if (loading) return <div className="text-slate-400">Loading rooms...</div>;

  return (
    <div>
      <header className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-[#1A1C2E]">Room Management</h2>
          <p className="text-slate-500 mt-1">{rooms.length} total units</p>
        </div>
        <button onClick={() => setShowModal(true)} className="bg-[#1A1C2E] text-[#39FF14] px-5 py-3 rounded-xl font-bold hover:bg-slate-800 transition flex items-center gap-2">
          + Add Room
        </button>
      </header>

      {error && <div className="text-rose-500 mb-4">{error}</div>}

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-xs text-slate-400 font-bold uppercase">
            <tr>
              <th className="px-6 py-4">Room No.</th>
              <th className="px-6 py-4">Type</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Monthly Rent</th>
              <th className="px-6 py-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rooms.length === 0 && (
              <tr><td colSpan={5} className="px-6 py-10 text-center text-slate-400">No rooms found. Add your first room!</td></tr>
            )}
            {rooms.map((room: any) => (
              <tr key={room.id} className="hover:bg-slate-50 transition">
                <td className="px-6 py-4 font-bold text-slate-700">#{room.room_number}</td>
                <td className="px-6 py-4 text-slate-600">{room.type}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                    room.status === 'available' ? 'bg-emerald-100 text-emerald-700' :
                    room.status === 'maintenance' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
                  }`}>{room.status}</span>
                </td>
                <td className="px-6 py-4 font-bold text-slate-800">KSH {Number(room.price).toLocaleString()}</td>
                <td className="px-6 py-4">
                  <button onClick={() => handleDelete(room.id)} className="text-rose-400 hover:text-rose-600 font-bold text-sm">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <Modal title="Add New Room" onClose={() => setShowModal(false)}>
          <div className="space-y-4">
            {[
              { label: 'Room Number', key: 'room_number', type: 'text', placeholder: 'e.g. 101A' },
              { label: 'Monthly Rent (KSH)', key: 'price', type: 'number', placeholder: '8000' },
            ].map((f) => (
              <div key={f.key}>
                <label className="block text-sm font-bold text-slate-700 mb-1">{f.label}</label>
                <input type={f.type} placeholder={f.placeholder}
                  value={(form as any)[f.key]}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#39FF14] outline-none"
                />
              </div>
            ))}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Room Type</label>
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#39FF14] outline-none">
                {['Single', 'Double', 'Bedsitter', 'Studio'].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#39FF14] outline-none">
                {['available', 'occupied', 'maintenance'].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <button onClick={handleAdd} disabled={saving}
              className="w-full py-3 bg-[#1A1C2E] text-[#39FF14] font-bold rounded-xl hover:bg-slate-700 transition disabled:opacity-50">
              {saving ? 'Saving...' : 'Add Room'}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ─── TENANTS VIEW ─────────────────────────────────────────────────────────────
const TenantsView = () => {
  const [tenants, setTenants] = useState<any[]>([]);
  const [rooms, setRooms] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ full_name: '', email: '', phone: '', room_id: '', move_in_date: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch(`${API}/tenants`, { headers: authHeaders() }).then(r => r.json()),
      fetch(`${API}/rooms`, { headers: authHeaders() }).then(r => r.json()),
    ]).then(([t, r]) => { setTenants(t); setRooms(r.filter((rm: any) => rm.status === 'available')); });
  }, []);

  const handleAdd = async () => {
    if (!form.full_name) return alert('Name is required');
    setSaving(true);
    try {
      const res = await fetch(`${API}/tenants`, {
        method: 'POST', headers: authHeaders(),
        body: JSON.stringify({ ...form, room_id: form.room_id || null }),
      });
      const data = await res.json();
      if (!res.ok) return alert(data.msg);
      setTenants(prev => [data, ...prev]);
      setShowModal(false);
      setForm({ full_name: '', email: '', phone: '', room_id: '', move_in_date: '' });
    } catch { alert('Failed to add tenant'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Remove this tenant?')) return;
    await fetch(`${API}/tenants/${id}`, { method: 'DELETE', headers: authHeaders() });
    setTenants(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div>
      <header className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-[#1A1C2E]">Tenants</h2>
          <p className="text-slate-500 mt-1">{tenants.length} residents registered</p>
        </div>
        <button onClick={() => setShowModal(true)} className="bg-[#1A1C2E] text-[#39FF14] px-5 py-3 rounded-xl font-bold hover:bg-slate-800 transition">
          + Add Tenant
        </button>
      </header>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-xs text-slate-400 font-bold uppercase">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Room</th>
              <th className="px-6 py-4">Phone</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {tenants.length === 0 && (
              <tr><td colSpan={5} className="px-6 py-10 text-center text-slate-400">No tenants yet.</td></tr>
            )}
            {tenants.map((t: any) => (
              <tr key={t.id} className="hover:bg-slate-50 transition">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold text-sm">
                      {t.full_name?.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">{t.full_name}</p>
                      <p className="text-xs text-slate-400">{t.email || '—'}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-600">{t.room_number ? `Room ${t.room_number}` : '—'}</td>
                <td className="px-6 py-4 text-slate-600 text-sm">{t.phone || '—'}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                    t.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                  }`}>{t.status}</span>
                </td>
                <td className="px-6 py-4">
                  <button onClick={() => handleDelete(t.id)} className="text-rose-400 hover:text-rose-600 font-bold text-sm">Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <Modal title="Add New Tenant" onClose={() => setShowModal(false)}>
          <div className="space-y-4">
            {[
              { label: 'Full Name *', key: 'full_name', type: 'text', placeholder: 'James Mwangi' },
              { label: 'Email', key: 'email', type: 'email', placeholder: 'james@example.com' },
              { label: 'Phone', key: 'phone', type: 'text', placeholder: '+254 712 345 678' },
              { label: 'Move-in Date', key: 'move_in_date', type: 'date', placeholder: '' },
            ].map((f) => (
              <div key={f.key}>
                <label className="block text-sm font-bold text-slate-700 mb-1">{f.label}</label>
                <input type={f.type} placeholder={f.placeholder}
                  value={(form as any)[f.key]}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
            ))}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Assign Room</label>
              <select value={form.room_id} onChange={(e) => setForm({ ...form, room_id: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none">
                <option value="">— No room yet —</option>
                {rooms.map((r: any) => <option key={r.id} value={r.id}>Room {r.room_number} ({r.type})</option>)}
              </select>
            </div>
            <button onClick={handleAdd} disabled={saving}
              className="w-full py-3 bg-[#1A1C2E] text-[#39FF14] font-bold rounded-xl hover:bg-slate-700 transition disabled:opacity-50">
              {saving ? 'Saving...' : 'Add Tenant'}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ─── PAYMENTS VIEW ────────────────────────────────────────────────────────────
const PaymentsView = () => {
  const [payments, setPayments] = useState<any[]>([]);
  const [tenants, setTenants] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ tenant_id: '', amount: '', method: 'M-Pesa', payment_date: new Date().toISOString().split('T')[0], notes: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch(`${API}/payments`, { headers: authHeaders() }).then(r => r.json()),
      fetch(`${API}/tenants`, { headers: authHeaders() }).then(r => r.json()),
    ]).then(([p, t]) => { setPayments(p); setTenants(t); });
  }, []);

  const handleAdd = async () => {
    if (!form.tenant_id || !form.amount) return alert('Tenant and amount are required');
    setSaving(true);
    try {
      const res = await fetch(`${API}/payments`, {
        method: 'POST', headers: authHeaders(),
        body: JSON.stringify({ ...form, amount: parseFloat(form.amount) }),
      });
      const data = await res.json();
      if (!res.ok) return alert(data.msg);
      // Reload payments to get joined tenant name
      const fresh = await fetch(`${API}/payments`, { headers: authHeaders() });
      setPayments(await fresh.json());
      setShowModal(false);
      setForm({ tenant_id: '', amount: '', method: 'M-Pesa', payment_date: new Date().toISOString().split('T')[0], notes: '' });
    } catch { alert('Failed to record payment'); }
    finally { setSaving(false); }
  };

  return (
    <div>
      <header className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-[#1A1C2E]">Payments</h2>
          <p className="text-slate-500 mt-1">Track all rent transactions</p>
        </div>
        <button onClick={() => setShowModal(true)} className="bg-emerald-600 text-white px-5 py-3 rounded-xl font-bold hover:bg-emerald-700 transition">
          + Record Payment
        </button>
      </header>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-xs text-slate-400 font-bold uppercase">
            <tr>
              <th className="px-6 py-4">Tenant</th>
              <th className="px-6 py-4">Room</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Method</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {payments.length === 0 && (
              <tr><td colSpan={5} className="px-6 py-10 text-center text-slate-400">No payments recorded yet.</td></tr>
            )}
            {payments.map((p: any) => (
              <tr key={p.id} className="hover:bg-slate-50 transition">
                <td className="px-6 py-4 font-bold text-slate-800">{p.tenant_name || '—'}</td>
                <td className="px-6 py-4 text-slate-500">{p.room_number ? `Room ${p.room_number}` : '—'}</td>
                <td className="px-6 py-4 font-black text-slate-900 font-mono">KSH {Number(p.amount).toLocaleString()}</td>
                <td className="px-6 py-4 text-slate-500 text-sm">{new Date(p.payment_date).toLocaleDateString()}</td>
                <td className="px-6 py-4"><span className="bg-slate-100 px-3 py-1 rounded-md text-xs font-medium">{p.method}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <Modal title="Record Payment" onClose={() => setShowModal(false)}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Tenant *</label>
              <select value={form.tenant_id} onChange={(e) => setForm({ ...form, tenant_id: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none">
                <option value="">— Select Tenant —</option>
                {tenants.map((t: any) => <option key={t.id} value={t.id}>{t.full_name} (Room {t.room_number || 'N/A'})</option>)}
              </select>
            </div>
            {[
              { label: 'Amount (KSH) *', key: 'amount', type: 'number', placeholder: '8000' },
              { label: 'Payment Date', key: 'payment_date', type: 'date', placeholder: '' },
              { label: 'Notes', key: 'notes', type: 'text', placeholder: 'e.g. May 2026 rent' },
            ].map((f) => (
              <div key={f.key}>
                <label className="block text-sm font-bold text-slate-700 mb-1">{f.label}</label>
                <input type={f.type} placeholder={f.placeholder}
                  value={(form as any)[f.key]}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
            ))}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Method</label>
              <select value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none">
                {['M-Pesa', 'Bank Transfer', 'Cash', 'Cheque'].map(m => <option key={m}>{m}</option>)}
              </select>
            </div>
            <button onClick={handleAdd} disabled={saving}
              className="w-full py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition disabled:opacity-50">
              {saving ? 'Saving...' : 'Record Payment'}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ─── MAINTENANCE VIEW ─────────────────────────────────────────────────────────
const MaintenanceView = () => {
  const [requests, setRequests] = useState<any[]>([]);
  const [rooms, setRooms] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('All');
  const [form, setForm] = useState({ room_id: '', title: '', description: '', priority: 'Normal' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch(`${API}/maintenance`, { headers: authHeaders() }).then(r => r.json()),
      fetch(`${API}/rooms`, { headers: authHeaders() }).then(r => r.json()),
    ]).then(([m, r]) => { setRequests(m); setRooms(r); });
  }, []);

  const handleAdd = async () => {
    if (!form.title) return alert('Title is required');
    setSaving(true);
    try {
      const res = await fetch(`${API}/maintenance`, {
        method: 'POST', headers: authHeaders(),
        body: JSON.stringify({ ...form, room_id: form.room_id || null }),
      });
      const data = await res.json();
      if (!res.ok) return alert(data.msg);
      setRequests(prev => [data, ...prev]);
      setShowModal(false);
      setForm({ room_id: '', title: '', description: '', priority: 'Normal' });
    } catch { alert('Failed to add request'); }
    finally { setSaving(false); }
  };

  const markResolved = async (id: number) => {
    await fetch(`${API}/maintenance/${id}`, {
      method: 'PUT', headers: authHeaders(),
      body: JSON.stringify({ status: 'Resolved' }),
    });
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'Resolved' } : r));
  };

  const filtered = filter === 'All' ? requests : requests.filter(r => r.status === filter);

  const priorityColor: any = { High: 'border-l-red-500', Normal: 'border-l-amber-400', Low: 'border-l-blue-400' };

  return (
    <div>
      <header className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-[#1A1C2E]">Maintenance</h2>
          <p className="text-slate-500 mt-1">{requests.filter(r => r.status === 'Pending').length} pending issues</p>
        </div>
        <button onClick={() => setShowModal(true)} className="bg-amber-500 text-white px-5 py-3 rounded-xl font-bold hover:bg-amber-600 transition">
          + Log Issue
        </button>
      </header>

      <div className="flex gap-3 mb-6">
        {['All', 'Pending', 'Resolved'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-5 py-2 rounded-xl font-bold text-sm transition ${filter === f ? 'bg-[#1A1C2E] text-white' : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'}`}>
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.length === 0 && <div className="text-slate-400 text-center py-10 bg-white rounded-2xl">No requests found.</div>}
        {filtered.map((req: any) => (
          <div key={req.id} className={`bg-white p-5 rounded-2xl shadow-sm border-l-4 ${priorityColor[req.priority] || 'border-l-slate-300'} flex justify-between items-start`}>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h4 className="font-bold text-slate-900">{req.title}</h4>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${req.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>{req.status}</span>
              </div>
              {req.description && <p className="text-sm text-slate-500 mb-1">{req.description}</p>}
              <p className="text-xs text-slate-400">{req.room_number ? `Room ${req.room_number}` : 'No room assigned'} · {new Date(req.reported_at).toLocaleDateString()}</p>
            </div>
            {req.status === 'Pending' && (
              <button onClick={() => markResolved(req.id)} className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-green-700 transition ml-4 shrink-0">
                Mark Resolved
              </button>
            )}
          </div>
        ))}
      </div>

      {showModal && (
        <Modal title="Log Maintenance Issue" onClose={() => setShowModal(false)}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Title *</label>
              <input type="text" placeholder="e.g. Burst pipe in bathroom"
                value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-400 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Description</label>
              <textarea placeholder="More details..." rows={3}
                value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-400 outline-none resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Room</label>
              <select value={form.room_id} onChange={(e) => setForm({ ...form, room_id: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-400 outline-none">
                <option value="">— Select Room —</option>
                {rooms.map((r: any) => <option key={r.id} value={r.id}>Room {r.room_number}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Priority</label>
              <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-400 outline-none">
                {['Low', 'Normal', 'High'].map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <button onClick={handleAdd} disabled={saving}
              className="w-full py-3 bg-amber-500 text-white font-bold rounded-xl hover:bg-amber-600 transition disabled:opacity-50">
              {saving ? 'Saving...' : 'Log Issue'}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ═════════════════════════════════════════════════════════════════════════════
//  MAIN DASHBOARD SHELL
// ═════════════════════════════════════════════════════════════════════════════
const Dashboard = () => {
  const navigate = useNavigate();
  const [view, setView] = useState('dashboard');
  const adminName = localStorage.getItem('userName') || 'Admin';

  useEffect(() => {
    if (!getToken()) navigate('/login');
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const renderView = () => {
    switch (view) {
      case 'dashboard': return <DashboardView adminName={adminName} />;
      case 'rooms': return <RoomsView />;
      case 'tenants': return <TenantsView />;
      case 'payments': return <PaymentsView />;
      case 'maintenance': return <MaintenanceView />;
      default: return <DashboardView adminName={adminName} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F8F9FD]">
      <Sidebar active={view} onNavigate={setView} onLogout={handleLogout} />
      <main className="flex-1 ml-64 p-8 max-w-7xl">
        {renderView()}
      </main>
    </div>
  );
};

export default Dashboard;
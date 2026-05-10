import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Home, 
  Users, 
  Wallet, 
  Wrench, 
  MessageSquare, 
  PieChart, 
  Settings, 
  LogOut 
} from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/dashboard' },
    { icon: <Home size={20} />, label: 'Rooms', path: '/rooms' },
    { icon: <Users size={20} />, label: 'Tenants', path: '/tenants' },
    { icon: <Wallet size={20} />, label: 'Rent Payments', path: '/payments' },
    { icon: <Wrench size={20} />, label: 'Maintenance', path: '/maintenance' },
    { icon: <MessageSquare size={20} />, label: 'Visitors', path: '/visitors' },
    { icon: <PieChart size={20} />, label: 'Reports', path: '/reports' },
    { icon: <Settings size={20} />, label: 'Settings', path: '/settings' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-100 flex flex-col h-screen fixed left-0 top-0">
      {/* Logo Section */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
          <Home size={18} />
        </div>
        <h1 className="text-xl font-bold text-slate-800 tracking-tight">HostelManage</h1>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all
              ${isActive 
                ? 'bg-indigo-50 text-indigo-600' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'}
            `}
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Admin Profile Section - Bottom */}
      <div className="p-4 border-t border-slate-50">
        <div className="flex items-center gap-3 p-2 bg-slate-50 rounded-xl">
          <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold">
            A
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-slate-900 truncate">Admin</p>
            <p className="text-xs text-slate-500 truncate">Hostel Manager</p>
          </div>
          <button className="text-slate-400 hover:text-red-500 transition-colors">
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
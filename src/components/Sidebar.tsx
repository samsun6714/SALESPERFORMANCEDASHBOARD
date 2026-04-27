import React from 'react';
import { LayoutDashboard, BarChart3, Package, Users, Filter, Settings, LogOut, Leaf } from 'lucide-react';
import { ViewType } from '../types';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange }) => {
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'analysis', label: 'Sales Analysis', icon: BarChart3 },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'reps', label: 'Sales Reps', icon: Users },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 border-r border-white/10 bg-brand-sidebar flex flex-col py-6 z-50">
      <div className="px-6 mb-10 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-brand-primary flex items-center justify-center">
          <Leaf className="text-brand-bg fill-brand-bg" size={24} />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tighter text-brand-primary">GreenField</h1>
          <p className="text-[10px] uppercase tracking-widest text-emerald-100/40">Solutions Dashboard</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id as ViewType)}
            className={cn(
              "w-full flex items-center gap-3 px-6 py-3 transition-all duration-200",
              activeView === item.id
                ? "border-l-4 border-brand-primary bg-brand-primary/10 text-brand-primary font-semibold"
                : "text-emerald-100/60 hover:text-emerald-50 hover:bg-white/5"
            )}
          >
            <item.icon size={20} />
            <span className="text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="px-6 py-4 mt-auto space-y-4">
        <button className="w-full py-2.5 bg-brand-primary/10 text-brand-primary rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-brand-primary/20 transition-all flex items-center justify-center gap-2">
          <Filter size={14} />
          Global Filters
        </button>
        <div className="pt-4 border-t border-white/10 space-y-1">
          <button className="w-full flex items-center gap-3 py-2 text-emerald-100/60 hover:text-emerald-50 transition-colors">
            <Settings size={20} />
            <span className="text-sm">Settings</span>
          </button>
          <button className="w-full flex items-center gap-3 py-2 text-emerald-100/60 hover:text-emerald-50 transition-colors">
            <LogOut size={20} />
            <span className="text-sm">Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

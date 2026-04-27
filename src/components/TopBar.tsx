import React from 'react';
import { Search, Calendar, Bell, ChevronDown } from 'lucide-react';

const TopBar: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#0a4d27]/80 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-8 py-4 ml-64 max-w-[calc(100%-16rem)]">
      <div className="flex items-center gap-8">
        <span className="text-lg font-black text-white">Sales Dashboard</span>
        <nav className="hidden md:flex items-center gap-6">
          <button className="text-emerald-100/70 hover:text-white transition-colors text-sm font-medium">Q3 Trends</button>
          <button className="text-emerald-100/70 hover:text-white transition-colors text-sm font-medium border-b-2 border-brand-primary pb-1">Regional</button>
          <button className="text-emerald-100/70 hover:text-white transition-colors text-sm font-medium">Targets</button>
        </nav>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative hidden lg:block">
          <input
            type="text"
            placeholder="Search data points..."
            className="bg-[#042d16] border-none text-emerald-100/80 rounded-lg px-4 py-1.5 w-64 text-sm focus:ring-1 focus:ring-brand-primary placeholder-emerald-100/30"
          />
          <Search className="absolute right-3 top-1.5 text-emerald-100/30" size={16} />
        </div>

        <div className="flex items-center gap-4 text-emerald-100/70 border-l border-white/10 pl-6">
          <button className="hover:text-white transition-colors">
            <Calendar size={20} />
          </button>
          <button className="hover:text-white transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-0 right-0 w-2 h-2 bg-brand-primary rounded-full border border-brand-bg"></span>
          </button>
          
          <div className="flex items-center gap-3 pl-2">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-brand-primary/30">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <button className="hover:text-white transition-colors">
              <ChevronDown size={16} />
            </button>
          </div>
        </div>

        <button className="bg-brand-primary text-brand-bg px-4 py-2 font-bold rounded-lg text-sm transition-all hover:opacity-90 active:scale-95">
          Export Data
        </button>
      </div>
    </header>
  );
};

export default TopBar;

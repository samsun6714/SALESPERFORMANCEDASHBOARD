import React from 'react';
import KpiCard from '../components/KpiCard';
import { SALES_REPS } from '../constants';
import { cn } from '../lib/utils';
import { ArrowRight, UserPlus } from 'lucide-react';

const SalesRepsPage: React.FC = () => {
  const metrics = [
    { label: 'Avg Sales', value: '$42,850', change: '+12.4%', status: 'success', icon: 'BarChart' },
    { label: 'Reps Meeting Targets', value: '12 / 14', change: '85%', status: 'success', icon: 'CheckCircle' },
    { label: 'CSAT Score', value: '96%', change: '4.8/5', status: 'success', icon: 'Smile' },
    { label: 'Total Bonuses', value: '$145,200', change: 'Pending', status: 'warning', icon: 'Coins' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-black text-white">Sales Representatives Performance</h2>
          <p className="text-sm text-emerald-100/40 mt-1">Real-time performance tracking and target analysis for Q3 2023.</p>
        </div>
        <div className="bg-brand-card border border-white/10 rounded-lg px-4 py-2 flex items-center gap-3 shadow-lg">
          <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse"></div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-100/60">Updated 5m ago</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {metrics.map((m, i) => (
          <KpiCard key={i} {...m} icon={m.icon as any} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
        {SALES_REPS.map((rep) => (
          <div key={rep.id} className="bg-brand-card rounded-xl border border-white/10 p-6 group hover:translate-y-[-5px] hover:border-brand-primary/30 transition-all duration-300 shadow-xl h-full flex flex-col">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full border-2 border-brand-primary overflow-hidden shadow-lg p-0.5">
                <img src={rep.image} alt={rep.name} className="w-full h-full object-cover rounded-full" />
              </div>
              <div className="overflow-hidden">
                <h3 className="text-lg font-bold text-white truncate">{rep.name}</h3>
                <span className="text-xs text-emerald-100/40 font-medium block truncate">{rep.role}</span>
              </div>
            </div>

            <div className="space-y-6 flex-1">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-bold text-emerald-100/50 uppercase tracking-widest">Target Progress</span>
                  <span className={cn(
                    "font-black text-sm",
                    rep.progress >= 100 ? "text-brand-primary" : "text-amber-400"
                  )}>{rep.progress}%</span>
                </div>
                <div className="h-2 w-full bg-brand-bg rounded-full overflow-hidden border border-white/5">
                  <div 
                    className={cn(
                      "h-full transition-all duration-1000",
                      rep.progress >= 100 ? "bg-brand-primary" : "bg-amber-400"
                    )} 
                    style={{ width: `${Math.min(rep.progress, 100)}%` }}
                  ></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pb-4">
                <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                  <span className="text-[10px] font-bold text-emerald-100/30 uppercase tracking-widest block mb-1">Sales</span>
                  <span className="font-black text-white text-lg tracking-tight">{rep.sales}</span>
                </div>
                <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                  <span className="text-[10px] font-bold text-emerald-100/30 uppercase tracking-widest block mb-1">Leads</span>
                  <span className="font-black text-white text-lg tracking-tight">{rep.leads}</span>
                </div>
              </div>

              <button className="w-full py-3 bg-white/5 hover:bg-brand-primary hover:text-brand-bg text-white rounded-lg font-bold text-sm transition-all flex items-center justify-center gap-2 mt-auto border border-white/5">
                View Profile 
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ))}
        
        <button className="bg-brand-bg rounded-xl border-2 border-dashed border-white/10 p-6 flex flex-col items-center justify-center gap-3 text-emerald-100/40 hover:text-brand-primary hover:border-brand-primary/50 hover:bg-brand-primary/5 transition-all group">
          <div className="w-12 h-12 rounded-full border-2 border-dashed border-current flex items-center justify-center">
            <UserPlus size={24} />
          </div>
          <span className="font-bold uppercase tracking-widest text-[10px]">Add New Rep</span>
        </button>
      </div>

      <div className="bg-brand-card rounded-xl border border-white/10 p-8 shadow-2xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h3 className="text-xl font-bold text-white">Revenue vs. Profit by Representative</h3>
            <p className="text-xs text-emerald-100/40 mt-1">Individual contribution analysis for the current fiscal period.</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-brand-primary"></div>
              <span className="text-[10px] font-black text-emerald-100/60 uppercase tracking-widest">Revenue</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-sky-400"></div>
              <span className="text-[10px] font-black text-emerald-100/60 uppercase tracking-widest">Profit</span>
            </div>
          </div>
        </div>

        <div className="space-y-10">
          {SALES_REPS.map((rep) => (
            <div key={rep.id} className="space-y-3">
              <div className="flex justify-between text-[10px] font-black text-emerald-100/50 uppercase tracking-widest">
                <span className="text-white text-xs">{rep.name}</span>
                <span>${(rep.revenue / 1000).toFixed(1)}k Total</span>
              </div>
              <div className="relative h-4 w-full bg-brand-bg rounded-full overflow-hidden border border-white/5">
                <div 
                  className="absolute h-full bg-brand-primary z-10" 
                  style={{ width: `${(rep.revenue / 600000) * 100}%` }}
                ></div>
                <div 
                  className="absolute h-full bg-sky-400 z-20" 
                  style={{ width: `${(rep.profit / 600000) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 pt-6 border-t border-white/5 grid grid-cols-5 text-[10px] font-black text-emerald-100/20 uppercase tracking-widest text-center">
          <span>0</span>
          <span>$150k</span>
          <span>$300k</span>
          <span>$450k</span>
          <span>$600k</span>
        </div>
      </div>
    </div>
  );
};

export default SalesRepsPage;

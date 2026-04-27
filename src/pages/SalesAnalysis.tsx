import React from 'react';
import KpiCard from '../components/KpiCard';
import { REGIONAL_PERFORMANCE } from '../constants';
import { cn } from '../lib/utils';
import { Map as MapIcon, Download, MoreVertical } from 'lucide-react';

const SalesAnalysis: React.FC = () => {
  const metrics = [
    { label: 'Total Actual Sales', value: '$4.28M', change: '+12.4%', status: 'success', icon: 'CreditCard' },
    { label: 'Overall Target', value: '$4.10M', change: 'Q3 Fixed', status: 'steady', icon: 'Flag' },
    { label: 'Avg Achievement', value: '104.3%', change: 'Above Goal', status: 'success', icon: 'Zap' },
    { label: 'Pending Variances', value: '02', change: 'High Alert', status: 'error', icon: 'AlertTriangle' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {metrics.map((m, i) => (
          <KpiCard key={i} {...m} icon={m.icon as any} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-brand-card p-6 rounded-xl border border-white/10 relative overflow-hidden shadow-xl">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h2 className="text-xl font-bold text-white">Actual vs Target Comparison</h2>
              <p className="text-xs text-emerald-100/40 mt-1">Visualizing Q3 performance distribution across territories</p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-brand-primary"></div>
                <span className="text-xs text-emerald-100/70">Actual</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full border border-emerald-100/20"></div>
                <span className="text-xs text-emerald-100/70">Target</span>
              </div>
            </div>
          </div>

          <div className="flex items-end justify-between h-64 px-4 gap-8">
            {['NORTH', 'SOUTH', 'EAST', 'WEST'].map((region, i) => {
              const heights = [85, 60, 95, 70];
              const targets = [75, 80, 90, 65];
              return (
                <div key={region} className="flex-1 flex flex-col items-center gap-4 h-full justify-end group">
                  <div className="w-full flex items-end justify-center gap-2 h-full">
                    <div 
                      className="w-10 bg-brand-primary rounded-t transition-all group-hover:brightness-110" 
                      style={{ height: `${heights[i]}%` }}
                    ></div>
                    <div 
                      className="w-10 bg-emerald-100/5 border-t-2 border-emerald-100/30 rounded-t" 
                      style={{ height: `${targets[i]}%` }}
                    ></div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-100/50 uppercase tracking-widest">{region}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-brand-card p-6 rounded-xl border border-white/10 flex flex-col shadow-xl">
          <h2 className="text-xl font-bold text-white mb-2">Regional Map</h2>
          <p className="text-xs text-emerald-100/40 mb-6">Real-time performance density by GPS clusters</p>
          <div className="flex-1 relative rounded-lg overflow-hidden bg-emerald-950/50 border border-white/5">
            <img 
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=400" 
              alt="Map"
              className="w-full h-full object-cover opacity-20 grayscale brightness-50"
            />
            <div className="absolute inset-0 p-4">
              <div className="absolute top-[20%] left-[40%] w-3 h-3 bg-brand-primary rounded-full animate-pulse shadow-[0_0_10px_#4ade80]"></div>
              <div className="absolute top-[60%] left-[20%] w-3 h-3 bg-rose-500 rounded-full animate-pulse shadow-[0_0_10px_#f43f5e]"></div>
              <div className="absolute top-[30%] left-[70%] w-3 h-3 bg-brand-primary rounded-full animate-pulse shadow-[0_0_10px_#4ade80]"></div>
              <div className="absolute top-[75%] left-[65%] w-3 h-3 bg-brand-primary rounded-full animate-pulse shadow-[0_0_10px_#4ade80]"></div>
            </div>
          </div>
          <div className="mt-6 flex items-center justify-between">
            <div>
              <p className="text-xs text-emerald-100/40">Highest Efficiency</p>
              <p className="font-bold text-brand-primary">East Region</p>
            </div>
            <MapIcon className="text-emerald-100/10" size={32} />
          </div>
        </div>
      </div>

      <div className="bg-brand-card rounded-xl border border-white/10 overflow-hidden shadow-xl">
        <div className="px-6 py-5 border-b border-white/10 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">Variance Analysis</h2>
          <div className="flex gap-2">
            <button className="p-2 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 text-emerald-100/60 transition-colors">
              <Download size={16} />
            </button>
            <button className="p-2 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 text-emerald-100/60 transition-colors">
              <MoreVertical size={16} />
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white/5">
              <tr>
                <th className="px-6 py-4 text-[10px] font-bold text-emerald-100/40 uppercase tracking-widest">Region Name</th>
                <th className="px-6 py-4 text-[10px] font-bold text-emerald-100/40 uppercase tracking-widest text-right">Target ($)</th>
                <th className="px-6 py-4 text-[10px] font-bold text-emerald-100/40 uppercase tracking-widest text-right">Actual ($)</th>
                <th className="px-6 py-4 text-[10px] font-bold text-emerald-100/40 uppercase tracking-widest text-right">Variance</th>
                <th className="px-6 py-4 text-[10px] font-bold text-emerald-100/40 uppercase tracking-widest text-right">% Achievement</th>
                <th className="px-6 py-4 text-[10px] font-bold text-emerald-100/40 uppercase tracking-widest">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {REGIONAL_PERFORMANCE.map((item, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-5 font-bold text-white">{item.region}</td>
                  <td className="px-6 py-5 text-right font-medium text-emerald-100/60 font-mono">{item.target.toLocaleString()}</td>
                  <td className={cn(
                    "px-6 py-5 text-right font-bold font-mono",
                    item.variance >= 0 ? "text-brand-primary" : "text-rose-400"
                  )}>{item.actual.toLocaleString()}</td>
                  <td className={cn(
                    "px-6 py-5 text-right font-bold font-mono",
                    item.variance >= 0 ? "text-brand-primary" : "text-rose-400"
                  )}>{item.variance >= 0 ? `+${item.variance.toLocaleString()}` : item.variance.toLocaleString()}</td>
                  <td className="px-6 py-5 text-right font-bold font-mono">{item.achievement.toFixed(1)}%</td>
                  <td className="px-6 py-5">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold border uppercase tracking-wider",
                      item.status === 'EXCEPTIONAL' ? "bg-brand-primary/10 text-brand-primary border-brand-primary/20" :
                      item.status === 'CRITICAL' ? "bg-rose-400/10 text-rose-400 border-rose-400/20" :
                      "bg-emerald-400/10 text-emerald-400 border-emerald-400/20"
                    )}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SalesAnalysis;

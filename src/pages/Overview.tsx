import React from 'react';
import KpiCard from '../components/KpiCard';
import { DAILY_TRENDS, PRODUCTS, SALES_REPS } from '../constants';
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, Cell } from 'recharts';
import { cn } from '../lib/utils';
import * as Icons from 'lucide-react';

const Overview: React.FC = () => {
  const metrics = [
    { label: 'Revenue', value: '$4,281,900', change: '+12.4%', status: 'success', icon: 'DollarSign' },
    { label: 'Profit', value: '$842,000', change: '+8.1%', status: 'success', icon: 'TrendingUp' },
    { label: 'Margin', value: '19.6%', change: '-0.4%', status: 'warning', icon: 'Percent' },
    { label: 'Units Sold', value: '52,190', change: '+18.2%', status: 'success', icon: 'Package' },
    { label: 'Active Reps', value: '142', change: 'Steady', status: 'steady', icon: 'Users' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {metrics.map((m, i) => (
          <KpiCard key={i} {...m} icon={m.icon} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-brand-card p-6 rounded-xl border border-white/5 shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <h4 className="text-lg font-bold text-white">Daily Trends</h4>
            <div className="flex bg-white/5 p-1 rounded-lg">
              <button className="text-xs bg-brand-primary text-brand-bg px-3 py-1 rounded font-bold transition-all">7D</button>
              <button className="text-xs text-emerald-100/40 px-3 py-1 rounded hover:text-white transition-all">30D</button>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DAILY_TRENDS}>
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#4ade80', fontSize: 10, fontWeight: 600 }}
                  dy={10}
                />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: '#0a4d27', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {DAILY_TRENDS.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === DAILY_TRENDS.length - 1 ? '#4ade80' : 'rgba(74, 222, 128, 0.2)'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-brand-card p-6 rounded-xl border border-white/5 shadow-lg">
          <h4 className="text-lg font-bold text-white mb-6">Regional Revenue</h4>
          <div className="space-y-6">
            {[
              { label: 'North America', value: '$1.2M', progress: 85 },
              { label: 'Europe', value: '$840K', progress: 60 },
              { label: 'APAC', value: '$620K', progress: 45 },
              { label: 'LATAM', value: '$310K', progress: 25 },
            ].map((reg, i) => (
              <div key={i}>
                <div className="flex justify-between text-xs mb-2 font-medium">
                  <span className="text-emerald-100/70">{reg.label}</span>
                  <span className="text-white font-bold">{reg.value}</span>
                </div>
                <div className="w-full bg-brand-bg h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-brand-primary h-full transition-all duration-1000" 
                    style={{ width: `${reg.progress}%` }} 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-brand-card rounded-xl border border-white/5 overflow-hidden shadow-lg">
          <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center">
            <h4 className="text-lg font-bold text-white">Top Sales Reps</h4>
            <button className="text-xs text-brand-primary font-bold hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-white/5">
                <tr>
                  <th className="px-6 py-3 text-[10px] uppercase font-bold tracking-widest text-emerald-100/40">Representative</th>
                  <th className="px-6 py-3 text-[10px] uppercase font-bold tracking-widest text-emerald-100/40">Revenue</th>
                  <th className="px-6 py-3 text-[10px] uppercase font-bold tracking-widest text-emerald-100/40">Growth</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {SALES_REPS.slice(0, 3).map((rep) => (
                  <tr key={rep.id} className="hover:bg-white/5 transition-colors cursor-pointer group">
                    <td className="px-6 py-4 flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full overflow-hidden border border-brand-primary/20">
                        <img src={rep.image} alt={rep.name} className="h-full w-full object-cover" />
                      </div>
                      <span className="text-sm font-medium text-white group-hover:text-brand-primary transition-colors">{rep.name}</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-emerald-100/70 font-mono">${rep.revenue.toLocaleString()}</td>
                    <td className="px-6 py-4 text-xs font-bold text-brand-primary tracking-tight">{rep.growth}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-brand-card rounded-xl border border-white/5 overflow-hidden shadow-lg">
          <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center">
            <h4 className="text-lg font-bold text-white">Product Performance</h4>
            <button className="text-emerald-100/30 hover:text-white transition-colors">
              <Icons.MoreHorizontal size={20} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-white/5">
                <tr>
                  <th className="px-6 py-3 text-[10px] uppercase font-bold tracking-widest text-emerald-100/40">Product</th>
                  <th className="px-6 py-3 text-[10px] uppercase font-bold tracking-widest text-emerald-100/40">Sales</th>
                  <th className="px-6 py-3 text-[10px] uppercase font-bold tracking-widest text-emerald-100/40">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {PRODUCTS.slice(0, 3).map((prod) => (
                  <tr key={prod.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-white">{prod.name}</p>
                      <p className="text-[10px] text-emerald-100/40 uppercase font-bold">{prod.category}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-emerald-100/70 font-mono">1.2k</td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full",
                        prod.status === 'NORMAL' ? "bg-brand-primary/10 text-brand-primary" : "bg-amber-400/10 text-amber-400"
                      )}>
                        {prod.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      <footer className="mt-12 mb-4 text-center text-emerald-100/30 text-xs">
        <p>ชื่อผู้จัดทำ : นายสำราญ นะรินยา นักวิชาการคอมพิวเตอร์ชำนาญการ</p>
      </footer>
    </div>
  );
};

export default Overview;

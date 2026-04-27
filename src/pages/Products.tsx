import React from 'react';
import KpiCard from '../components/KpiCard';
import { PRODUCTS } from '../constants';
import { cn } from '../lib/utils';
import { Search, Filter, ArrowRight, TrendingUp, TrendingDown } from 'lucide-react';

const ProductsPage: React.FC = () => {
  const metrics = [
    { label: 'Total Inventory Items', value: '42,891', change: '+12.5%', status: 'success', icon: 'Box' },
    { label: 'Total Stock Value', value: '$2.4M', change: '+8.2%', status: 'success', icon: 'DollarSign' },
    { label: 'Low Stock Alerts', value: '18', change: '-3.1%', status: 'success', icon: 'AlertTriangle' },
    { label: 'Active Categories', value: '12', change: 'New', status: 'steady', icon: 'Layers' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {metrics.map((m, i) => (
          <KpiCard key={i} {...m} icon={m.icon as any} />
        ))}
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 xl:col-span-8">
          <div className="bg-brand-card rounded-xl overflow-hidden border border-white/10 shadow-2xl">
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-white">Inventory Breakdown</h3>
                <p className="text-xs text-emerald-100/40 mt-1">Real-time status of all catalog items</p>
              </div>
              <div className="flex gap-2">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Search products..."
                    className="bg-brand-bg border-none text-emerald-50 text-sm rounded-lg pl-10 pr-4 py-2 focus:ring-1 focus:ring-brand-primary placeholder-emerald-100/20"
                  />
                  <Search className="absolute left-3 top-2.5 text-emerald-100/30" size={14} />
                </div>
                <button className="bg-white/5 hover:bg-white/10 text-emerald-100 px-4 py-2 rounded-lg text-sm flex items-center gap-2 border border-white/10 transition-colors">
                  <Filter size={14} />
                  Filter
                </button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-white/5">
                  <tr>
                    <th className="px-6 py-4 text-[10px] font-bold text-emerald-100/40 uppercase tracking-widest">Product Details</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-emerald-100/40 uppercase tracking-widest text-center">Status</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-emerald-100/40 uppercase tracking-widest text-right">Stock</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-emerald-100/40 uppercase tracking-widest text-right">Price</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-emerald-100/40 uppercase tracking-widest text-right">Revenue (YTD)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {PRODUCTS.map((prod) => (
                    <tr key={prod.id} className="hover:bg-white/[0.03] transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-white/5 overflow-hidden">
                            <img src={prod.image} alt={prod.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <div>
                            <p className="font-bold text-emerald-50 text-sm">{prod.name}</p>
                            <p className="text-[10px] text-emerald-100/40 uppercase font-bold tracking-tight">{prod.category}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={cn(
                          "inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold",
                          prod.status === 'LOW STOCK' ? "bg-rose-400/10 text-rose-400" : "bg-brand-primary/10 text-brand-primary"
                        )}>
                          {prod.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-medium text-emerald-50 font-mono">{prod.stock.toLocaleString()}</td>
                      <td className="px-6 py-4 text-right text-emerald-100/60 font-mono">${prod.price.toLocaleString()}</td>
                      <td className="px-6 py-4 text-right font-bold text-brand-primary font-mono">{prod.revenue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 border-t border-white/5 flex justify-center">
              <button className="text-[10px] text-brand-primary uppercase tracking-widest font-bold flex items-center gap-2 hover:opacity-80 transition-opacity">
                View all 148 products
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

        <div className="col-span-12 xl:col-span-4 space-y-6">
          <div className="bg-brand-card rounded-xl p-6 border border-white/10 shadow-xl flex flex-col h-full">
            <div className="mb-8">
              <h3 className="text-xl font-bold text-white">Profit Distribution</h3>
              <p className="text-xs text-emerald-100/40 mt-1">Profit margin by product category</p>
            </div>
            
            <div className="relative flex-1 flex items-center justify-center py-10">
              {/* Simplified Polar Area Chart representation */}
              <div className="relative w-48 h-48 rounded-full border border-white/5 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-2 border-white/5 animate-pulse"></div>
                <div className="text-center z-10">
                  <p className="text-[10px] text-emerald-100/40 uppercase font-bold tracking-widest">Avg Margin</p>
                  <p className="text-3xl font-black text-white">68.4%</p>
                </div>
                {/* Visual purely illustrative "segments" */}
                <div className="absolute inset-0 bg-brand-primary/10 rounded-full scale-[0.8] rotate-45 border border-brand-primary/20"></div>
                <div className="absolute inset-0 bg-brand-primary/20 rounded-full scale-[0.6] rotate-[120deg] border border-brand-primary/30"></div>
              </div>
            </div>

            <div className="space-y-4 pt-6">
              {[
                { label: 'Renewables', value: '42%', color: 'bg-brand-primary' },
                { label: 'Storage Solutions', value: '28%', color: 'bg-emerald-300' },
                { label: 'Aero-Power', value: '15%', color: 'bg-emerald-600' },
                { label: 'Infrastructure', value: '10%', color: 'bg-sky-400' },
              ].map((cat, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={cn("w-2.5 h-2.5 rounded-full shadow-sm", cat.color)}></div>
                    <span className="text-xs text-emerald-100/70 font-medium">{cat.label}</span>
                  </div>
                  <span className="text-xs font-bold text-white font-mono">{cat.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="col-span-12">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white">Category Performance</h3>
          <button className="text-xs text-brand-primary hover:underline font-bold">View report history</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {PRODUCTS.map((prod) => (
            <div key={prod.id} className="bg-brand-card p-4 rounded-xl border border-white/10 flex items-center gap-4 group transition-all hover:-translate-y-1 hover:border-brand-primary/40 cursor-pointer shadow-lg">
              <div className="w-12 h-12 rounded-lg bg-white/5 overflow-hidden flex-shrink-0">
                <img src={prod.image} alt={prod.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div>
                <p className="font-bold text-white text-sm truncate w-24">{prod.category}</p>
                <div className="flex items-center gap-1">
                  {prod.growth?.startsWith('+') ? <TrendingUp size={12} className="text-brand-primary" /> : <TrendingDown size={12} className="text-rose-400" />}
                  <p className={cn(
                    "text-[10px] font-bold",
                    prod.growth?.startsWith('+') ? "text-brand-primary" : "text-rose-400"
                  )}>{prod.growth}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;

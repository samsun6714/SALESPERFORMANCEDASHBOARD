import React from 'react';
import { KpiMetric } from '../types';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';
import { cn } from '../lib/utils';
import * as Icons from 'lucide-react';

interface KpiCardProps extends KpiMetric {}

const KpiCard: React.FC<KpiCardProps> = ({ label, value, change, status, icon }) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const IconComponent = (Icons as any)[icon];

  return (
    <div className="bg-brand-metric p-5 rounded-xl border border-white/5 flex flex-col gap-3 shadow-lg">
      <div className="flex justify-between items-start">
        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
          {IconComponent && <IconComponent className={cn(
            status === 'success' ? 'text-brand-primary' : 
            status === 'error' ? 'text-rose-400' :
            status === 'warning' ? 'text-amber-400' : 'text-emerald-100/70'
          )} size={20} />}
        </div>
        {change && (
          <span className={cn(
            "text-[10px] font-bold px-2 py-1 rounded-full",
            status === 'success' ? "bg-brand-primary/10 text-brand-primary" : 
            status === 'error' ? "bg-rose-400/10 text-rose-400" :
            "bg-white/10 text-emerald-100/50"
          )}>
            {change}
          </span>
        )}
      </div>
      <div>
        <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-100/40 block mb-1">
          {label}
        </span>
        <h3 className="text-2xl font-bold text-white">
          {value}
        </h3>
      </div>
    </div>
  );
};

export default KpiCard;

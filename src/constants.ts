import { Product, RegionalPerformance, SalesRep } from "./types";

export const SALES_REPS: SalesRep[] = [
  {
    id: '1',
    name: 'Ahmed Musa',
    role: 'Senior Sales Associate',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    sales: '$128.5k',
    leads: 42,
    progress: 92,
    revenue: 482100,
    profit: 154200,
    growth: '+14%'
  },
  {
    id: '2',
    name: 'Grace John',
    role: 'Sales Lead',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    sales: '$145.2k',
    leads: 56,
    progress: 105,
    revenue: 545200,
    profit: 245300,
    growth: '+18%'
  },
  {
    id: '3',
    name: 'David Bello',
    role: 'Account Executive',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    sales: '$98.3k',
    leads: 31,
    progress: 78,
    revenue: 398300,
    profit: 108300,
    growth: '+4%'
  },
  {
    id: '4',
    name: 'Fatima Ali',
    role: 'Territory Manager',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=150',
    sales: '$133.7k',
    leads: 49,
    progress: 96,
    revenue: 433700,
    profit: 164800,
    growth: '+11%'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Solar Array X-15',
    category: 'Renewables',
    status: 'NORMAL',
    stock: 1240,
    price: 1450,
    revenue: '$1.8M',
    image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=150',
    growth: '+24%'
  },
  {
    id: '2',
    name: 'Turbine Core v4',
    category: 'Aero-Power',
    status: 'LOW STOCK',
    stock: 14,
    price: 12800,
    revenue: '$179.2K',
    image: 'https://images.unsplash.com/photo-1508243764024-e6963240ea05?auto=format&fit=crop&q=80&w=150',
    growth: '+18%'
  },
  {
    id: '3',
    name: 'Industrial Storage Pack',
    category: 'Storage',
    status: 'NORMAL',
    stock: 480,
    price: 8200,
    revenue: '$3.9M',
    image: 'https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?auto=format&fit=crop&q=80&w=150',
    growth: '+31%'
  },
  {
    id: '4',
    name: 'Grid Monitor Pro',
    category: 'Infrastructure',
    status: 'NORMAL',
    stock: 2150,
    price: 215,
    revenue: '$462.2K',
    image: 'https://images.unsplash.com/photo-1558483320-39fce52927ef?auto=format&fit=crop&q=80&w=150',
    growth: '+12%'
  },
  {
    id: '5',
    name: 'EV Fast Charger',
    category: 'Mobility',
    status: 'LOW STOCK',
    stock: 88,
    price: 2400,
    revenue: '$211.2K',
    image: 'https://images.unsplash.com/photo-1614062737004-4b573f71ffb0?auto=format&fit=crop&q=80&w=150',
    growth: '-4%'
  }
];

export const REGIONAL_PERFORMANCE: RegionalPerformance[] = [
  { region: 'North Territory', target: 1100000, actual: 1254000, variance: 154000, achievement: 114, status: 'EXCEPTIONAL' },
  { region: 'South Territory', target: 1050000, actual: 840000, variance: -210000, achievement: 80, status: 'CRITICAL' },
  { region: 'East Territory', target: 950000, actual: 1026000, variance: 76000, achievement: 108, status: 'EXCEEDED' },
  { region: 'West Territory', target: 1000000, actual: 1080000, variance: 80000, achievement: 108, status: 'EXCEEDED' }
];

export const DAILY_TRENDS = [
  { day: 'Mon', value: 24 },
  { day: 'Tue', value: 32 },
  { day: 'Wed', value: 28 },
  { day: 'Thu', value: 48 },
  { day: 'Fri', value: 56 },
  { day: 'Sat', value: 44 },
  { day: 'Sun', value: 60 },
];

export type ViewType = 'overview' | 'analysis' | 'products' | 'reps';

export interface KpiMetric {
  label: string;
  value: string | number;
  change?: string;
  status?: 'success' | 'warning' | 'error' | 'steady' | 'new';
  icon: string;
}

export interface SalesRep {
  id: string;
  name: string;
  role: string;
  image: string;
  sales: string;
  leads: number;
  progress: number;
  revenue: number;
  profit: number;
  growth: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  status: 'NORMAL' | 'LOW STOCK' | 'RESTOCKING' | 'HOT SELLER' | 'HIGH STOCK';
  stock: number;
  price: number;
  revenue: string;
  image?: string;
  growth?: string;
}

export interface RegionalPerformance {
  region: string;
  target: number;
  actual: number;
  variance: number;
  achievement: number;
  status: 'EXCEPTIONAL' | 'CRITICAL' | 'EXCEEDED';
}

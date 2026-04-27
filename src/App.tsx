/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import DashboardLayout from './components/DashboardLayout';
import Overview from './pages/Overview';
import SalesAnalysis from './pages/SalesAnalysis';
import ProductsPage from './pages/Products';
import SalesRepsPage from './pages/SalesReps';
import { ViewType } from './types';

export default function App() {
  const [activeView, setActiveView] = useState<ViewType>('overview');

  const renderView = () => {
    switch (activeView) {
      case 'overview':
        return <Overview />;
      case 'analysis':
        return <SalesAnalysis />;
      case 'products':
        return <ProductsPage />;
      case 'reps':
        return <SalesRepsPage />;
      default:
        return <Overview />;
    }
  };

  return (
    <DashboardLayout activeView={activeView} onViewChange={setActiveView}>
      {renderView()}
    </DashboardLayout>
  );
}

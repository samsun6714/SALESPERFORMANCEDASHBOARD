import React from 'react';
import { ViewType } from '../types';
import Sidebar from './Sidebar';
import TopBar from './TopBar';

interface DashboardLayoutProps {
  children: React.ReactNode;
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, activeView, onViewChange }) => {
  return (
    <div className="min-h-screen bg-brand-bg">
      <Sidebar activeView={activeView} onViewChange={onViewChange} />
      <div className="flex flex-col flex-1">
        <TopBar />
        <main className="ml-64 p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

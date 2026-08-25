import React from 'react';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { Toast } from '../common/Toast';
import { GlobalSearchModal } from '../common/GlobalSearchModal';
import { AddBookingModal } from '../common/AddBookingModal';
import { useDashboard } from '../../context/DashboardContext';

export const Layout = ({ children }) => {
  const { sidebarCollapsed } = useDashboard();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 text-slate-900 dark:text-slate-100 flex flex-col transition-colors duration-200">
      <Sidebar />
      <Navbar />

      <main
        className={`flex-1 p-4 lg:p-8 transition-all duration-300 ${
          sidebarCollapsed ? 'md:ml-20' : 'md:ml-64'
        }`}
      >
        <div className="max-w-7xl mx-auto space-y-6">
          {children}
        </div>
      </main>

      <GlobalSearchModal />
      <AddBookingModal />
      <Toast />
    </div>
  );
};

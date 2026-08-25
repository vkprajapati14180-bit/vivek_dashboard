import React from 'react';
import { motion } from 'framer-motion';
import { Plus, FileText, Download, Zap } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import { exportToCSV } from '../../utils/csvExporter';

export const QuickActions = () => {
  const {
    setIsAddBookingOpen,
    setActivePage,
    bookings,
    showToast,
  } = useDashboard();

  const handleExportCSV = () => {
    exportToCSV(bookings, 'voyagex-all-bookings-export.csv');
    showToast('Exporting complete booking ledger to CSV...', 'success');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.3 }}
      className="bg-white dark:bg-navy-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-navy-800 shadow-sm space-y-4"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5 text-coral-500" /> Operational Actions
        </h3>
        <span className="text-xs text-slate-400 font-semibold">Shortcuts</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Add Booking */}
        <button
          onClick={() => setIsAddBookingOpen(true)}
          className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-navy-800/60 hover:bg-slate-100 dark:hover:bg-navy-800 border border-slate-200 dark:border-navy-700 transition-all duration-150 group text-left"
        >
          <div className="p-2 rounded-lg bg-coral-500 text-white shadow-xs group-hover:scale-105 transition-transform">
            <Plus className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs font-extrabold text-slate-900 dark:text-white block">Add Booking</span>
            <span className="text-[10px] text-slate-400 font-medium">Create reservation</span>
          </div>
        </button>

        {/* Generate Report */}
        <button
          onClick={() => setActivePage('reports')}
          className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-navy-800/60 hover:bg-slate-100 dark:hover:bg-navy-800 border border-slate-200 dark:border-navy-700 transition-all duration-150 group text-left"
        >
          <div className="p-2 rounded-lg bg-emerald-600 text-white shadow-xs group-hover:scale-105 transition-transform">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs font-extrabold text-slate-900 dark:text-white block">Generate Report</span>
            <span className="text-[10px] text-slate-400 font-medium">Custom analytics</span>
          </div>
        </button>

        {/* Export CSV */}
        <button
          onClick={handleExportCSV}
          className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-navy-800/60 hover:bg-slate-100 dark:hover:bg-navy-800 border border-slate-200 dark:border-navy-700 transition-all duration-150 group text-left"
        >
          <div className="p-2 rounded-lg bg-purple-600 text-white shadow-xs group-hover:scale-105 transition-transform">
            <Download className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs font-extrabold text-slate-900 dark:text-white block">Export Ledger</span>
            <span className="text-[10px] text-slate-400 font-medium">Download CSV file</span>
          </div>
        </button>
      </div>
    </motion.div>
  );
};

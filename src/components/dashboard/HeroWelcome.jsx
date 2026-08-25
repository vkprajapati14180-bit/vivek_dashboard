import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, TrendingUp, Users, CreditCard, ArrowUpRight, Plus } from 'lucide-react';
import { overviewKpis } from '../../data/dashboardData';
import { useDashboard } from '../../context/DashboardContext';

export const HeroWelcome = () => {
  const { dateRange, setIsAddBookingOpen } = useDashboard();

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'ShoppingBag':
        return <ShoppingBag className="w-4 h-4 text-coral-500" />;
      case 'TrendingUp':
        return <TrendingUp className="w-4 h-4 text-emerald-500" />;
      case 'Users':
        return <Users className="w-4 h-4 text-blue-500" />;
      case 'CreditCard':
        return <CreditCard className="w-4 h-4 text-purple-500" />;
      default:
        return <TrendingUp className="w-4 h-4 text-coral-500" />;
    }
  };

  const getPeriodText = (range) => {
    switch (range) {
      case '7d':
        return 'vs previous 7 days';
      case '30d':
        return 'vs previous month';
      case '90d':
        return 'vs previous quarter';
      case '1y':
        return 'vs previous year';
      default:
        return 'vs previous month';
    }
  };

  return (
    <div className="space-y-6">
      {/* Clean Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Analytics Overview
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-semibold mt-1">
            Real-time travel reservations, revenue growth, and active user metrics.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAddBookingOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-coral-500 hover:bg-coral-600 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-coral-500/20 active:scale-95"
          >
            <Plus className="w-4 h-4" /> New Booking
          </button>
        </div>
      </div>

      {/* 4 KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {overviewKpis.map((kpi, idx) => (
          <motion.div
            key={kpi.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: idx * 0.06 }}
            className="group relative bg-white dark:bg-navy-900 p-5 rounded-2xl border border-slate-200 dark:border-navy-800 shadow-sm hover:shadow-md hover:border-slate-300 dark:hover:border-navy-700 transition-all duration-200"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400">
                {kpi.title}
              </span>
              <div className="p-2 rounded-lg bg-slate-50 dark:bg-navy-800 border border-slate-100 dark:border-navy-700">
                {getIcon(kpi.iconName)}
              </div>
            </div>

            <div className="flex items-baseline justify-between">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {kpi.value}
              </h3>
              <span className="inline-flex items-center gap-0.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-800">
                <ArrowUpRight className="w-3.5 h-3.5" />
                {kpi.change}
              </span>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-navy-800/80 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-[11px]">{getPeriodText(dateRange)}</span>
              
              <div className="flex items-end gap-1 h-5">
                {kpi.sparklineData.map((val, i) => (
                  <div
                    key={i}
                    style={{ height: `${(val / Math.max(...kpi.sparklineData)) * 100}%` }}
                    className="w-1 rounded-full bg-coral-500/60 group-hover:bg-coral-500 transition-colors"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

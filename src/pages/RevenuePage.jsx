import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { monthlyMetricsData } from '../data/dashboardData';
import { exportToCSV } from '../utils/csvExporter';
import { useDashboard } from '../context/DashboardContext';

export const RevenuePage = () => {
  const { showToast } = useDashboard();
  const [timeframe, setTimeframe] = useState('monthly');

  const packageTypeBreakdown = [
    { type: 'Luxury Beach Resorts', revenue: '₹18.4L', share: '38%', growth: '+26%' },
    { type: 'Group Sightseeing Tours', revenue: '₹14.8L', share: '30%', growth: '+19%' },
    { type: 'Adventure & Wildlife', revenue: '₹9.2L', share: '19%', growth: '+14%' },
    { type: 'Corporate Retreats', revenue: '₹6.2L', share: '13%', growth: '+8%' },
  ];

  const handleExport = () => {
    exportToCSV(monthlyMetricsData, 'voyagex-revenue-report-2026.csv');
    showToast('Exported complete revenue analytics spreadsheet to CSV.', 'success');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Revenue Analytics & Financial Growth
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-semibold mt-1">
            Track gross booking revenue, yield margins, and travel category revenues
          </p>
        </div>

        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-5 py-2.5 bg-coral-500 hover:bg-coral-600 text-white rounded-xl text-xs font-black transition-all shadow-md shadow-coral-500/30 active:scale-95 self-start md:self-auto"
        >
          <Download className="w-4 h-4 stroke-[2.5]" /> Download Revenue Ledger
        </button>
      </div>

      {/* Financial KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white dark:bg-navy-900 p-6 rounded-3xl border border-slate-300 dark:border-navy-700 shadow-sm space-y-2">
          <span className="text-xs font-black uppercase text-slate-500 dark:text-slate-300">Total H1 Revenue</span>
          <h3 className="text-3xl font-black text-slate-900 dark:text-white">₹2.04 Cr</h3>
          <span className="inline-flex items-center gap-1 text-xs font-black text-emerald-600 dark:text-emerald-400">
            <ArrowUpRight className="w-4 h-4 stroke-[2.5]" /> +18.4% YoY
          </span>
        </div>

        <div className="bg-white dark:bg-navy-900 p-6 rounded-3xl border border-slate-300 dark:border-navy-700 shadow-sm space-y-2">
          <span className="text-xs font-black uppercase text-slate-500 dark:text-slate-300">June Gross Revenue</span>
          <h3 className="text-3xl font-black text-coral-500 dark:text-coral-400">₹48.6L</h3>
          <span className="inline-flex items-center gap-1 text-xs font-black text-emerald-600 dark:text-emerald-400">
            <ArrowUpRight className="w-4 h-4 stroke-[2.5]" /> +12.4% vs May
          </span>
        </div>

        <div className="bg-white dark:bg-navy-900 p-6 rounded-3xl border border-slate-300 dark:border-navy-700 shadow-sm space-y-2">
          <span className="text-xs font-black uppercase text-slate-500 dark:text-slate-300">Avg Transaction Value</span>
          <h3 className="text-3xl font-black text-slate-900 dark:text-white">₹3,782</h3>
          <span className="inline-flex items-center gap-1 text-xs font-black text-emerald-600 dark:text-emerald-400">
            <ArrowUpRight className="w-4 h-4 stroke-[2.5]" /> +6.2% yield bump
          </span>
        </div>

        <div className="bg-white dark:bg-navy-900 p-6 rounded-3xl border border-slate-300 dark:border-navy-700 shadow-sm space-y-2">
          <span className="text-xs font-black uppercase text-slate-500 dark:text-slate-300">Net Profit Margin</span>
          <h3 className="text-3xl font-black text-emerald-600 dark:text-emerald-400">24.2%</h3>
          <span className="inline-flex items-center gap-1 text-xs font-black text-slate-600 dark:text-slate-300">
            High margin packages
          </span>
        </div>
      </div>

      {/* Main Revenue Chart */}
      <div className="bg-white dark:bg-navy-900 p-6 sm:p-8 rounded-3xl border border-slate-300 dark:border-navy-700 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
              Full Year Revenue Trajectory & Forecast
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-semibold">
              Historical monthly performance and expected H2 growth projection
            </p>
          </div>

          <div className="flex items-center p-1.5 bg-slate-100 dark:bg-navy-800 rounded-2xl border border-slate-300 dark:border-navy-700">
            <button
              onClick={() => setTimeframe('monthly')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
                timeframe === 'monthly'
                  ? 'bg-white dark:bg-navy-900 text-coral-500 shadow-md'
                  : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              12 Months
            </button>
            <button
              onClick={() => setTimeframe('quarterly')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
                timeframe === 'quarterly'
                  ? 'bg-white dark:bg-navy-900 text-coral-500 shadow-md'
                  : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              H1 Historical
            </button>
          </div>
        </div>

        <div className="h-80 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyMetricsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="revPageGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF6B35" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#FF6B35" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#475569" opacity={0.3} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: '#64748B', fontSize: 13, fontWeight: 700 }} />
              <YAxis tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v}L`} tick={{ fill: '#64748B', fontSize: 13, fontWeight: 700 }} />
              <Tooltip formatter={(val) => [`₹${val} Lakhs`, 'Revenue']} />
              <Area type="monotone" dataKey="revenue" stroke="#FF6B35" strokeWidth={3.5} fill="url(#revPageGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Package Category Share Cards */}
      <div className="bg-white dark:bg-navy-900 p-6 sm:p-8 rounded-3xl border border-slate-300 dark:border-navy-700 shadow-sm space-y-6">
        <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
          Revenue Breakdown by Package Type
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {packageTypeBreakdown.map((item) => (
            <div key={item.type} className="p-5 rounded-2xl bg-slate-100 dark:bg-navy-800/80 border border-slate-300 dark:border-navy-700 space-y-2">
              <span className="text-xs font-black text-slate-800 dark:text-slate-200 block">{item.type}</span>
              <div className="flex items-baseline justify-between">
                <h4 className="text-2xl font-black text-coral-500 dark:text-coral-400">{item.revenue}</h4>
                <span className="text-xs font-black text-emerald-600 dark:text-emerald-400">{item.growth}</span>
              </div>
              <span className="text-xs text-slate-600 dark:text-slate-300 font-bold block">{item.share} of gross travel volume</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

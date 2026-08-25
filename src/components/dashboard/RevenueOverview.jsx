import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowUpRight } from 'lucide-react';
import { monthlyMetricsData } from '../../data/dashboardData';

export const RevenueOverview = () => {
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  const getMetricConfig = () => {
    switch (selectedMetric) {
      case 'revenue':
        return {
          key: 'revenue',
          label: 'Revenue',
          stroke: '#FF6B35',
          fillGradient: ['#FF6B35', '#FF6B3500'],
          formatTooltip: (val) => [`₹${val} Lakhs`, 'Revenue'],
          yFormatter: (val) => `₹${val}L`,
        };
      case 'bookings':
        return {
          key: 'bookings',
          label: 'Bookings',
          stroke: '#10B981',
          fillGradient: ['#10B981', '#10B98100'],
          formatTooltip: (val) => [val.toLocaleString('en-IN'), 'Bookings'],
          yFormatter: (val) => val >= 1000 ? `${(val / 1000).toFixed(1)}k` : val,
        };
      case 'customers':
        return {
          key: 'customers',
          label: 'Active Users',
          stroke: '#3B82F6',
          fillGradient: ['#3B82F6', '#3B82F600'],
          formatTooltip: (val) => [val.toLocaleString('en-IN'), 'Customers'],
          yFormatter: (val) => val >= 1000 ? `${(val / 1000).toFixed(1)}k` : val,
        };
      default:
        return {
          key: 'revenue',
          label: 'Revenue',
          stroke: '#FF6B35',
          fillGradient: ['#FF6B35', '#FF6B3500'],
          formatTooltip: (val) => [`₹${val}L`, 'Revenue'],
          yFormatter: (val) => `₹${val}L`,
        };
    }
  };

  const config = getMetricConfig();

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      className="bg-white dark:bg-navy-900 p-6 rounded-2xl border border-slate-200 dark:border-navy-800 shadow-sm space-y-6"
    >
      {/* Header & Metric Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
              Revenue Overview
            </h3>
            <span className="inline-flex items-center gap-0.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-800">
              <ArrowUpRight className="w-3.5 h-3.5" /> +14.8%
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mt-0.5">
            Gross transaction volume compared to previous quarter
          </p>
        </div>

        {/* Human Tab Bar */}
        <div className="flex items-center p-1 bg-slate-100 dark:bg-navy-800 rounded-xl border border-slate-200 dark:border-navy-700">
          {[
            { id: 'revenue', label: 'Revenue' },
            { id: 'bookings', label: 'Bookings' },
            { id: 'customers', label: 'Active Users' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedMetric(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedMetric === tab.id
                  ? 'bg-white dark:bg-navy-900 text-coral-500 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="h-72 w-full pt-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={monthlyMetricsData.slice(0, 6)} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="metricGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={config.stroke} stopOpacity={0.35} />
                <stop offset="95%" stopColor={config.stroke} stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" opacity={0.5} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 600 }} />
            <YAxis tickLine={false} axisLine={false} tickFormatter={config.yFormatter} tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 600 }} />
            <Tooltip formatter={config.formatTooltip} />
            <Area
              type="monotone"
              dataKey={config.key}
              stroke={config.stroke}
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#metricGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

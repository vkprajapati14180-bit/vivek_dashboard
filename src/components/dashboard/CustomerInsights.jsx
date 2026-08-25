import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, UserPlus, Repeat } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { customerGrowthData } from '../../data/dashboardData';

export const CustomerInsights = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.35 }}
      className="bg-white dark:bg-navy-900 p-6 sm:p-8 rounded-3xl border border-slate-300 dark:border-navy-700 shadow-sm space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
            Customer Insights
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-semibold">
            New vs returning customer acquisition & retention metrics
          </p>
        </div>

        <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-slate-100 dark:bg-navy-800 border border-slate-300 dark:border-navy-700 shadow-xs">
          <Repeat className="w-4 h-4 text-coral-500 stroke-[2.5]" />
          <span className="text-xs font-black text-slate-900 dark:text-white">
            Retention Rate: <span className="text-emerald-500 font-black">78.4%</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        {/* Chart Column */}
        <div className="lg:col-span-2 h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={customerGrowthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#475569" opacity={0.3} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: '#64748B', fontSize: 13, fontWeight: 700 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: '#64748B', fontSize: 13, fontWeight: 700 }} />
              <Tooltip />
              <Legend verticalAlign="top" height={36} />
              <Bar dataKey="New" name="New Customers" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={18} />
              <Bar dataKey="Returning" name="Returning Customers" fill="#FF6B35" radius={[4, 4, 0, 0]} barSize={18} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Small Statistics */}
        <div className="space-y-5 bg-slate-50 dark:bg-navy-800/80 p-6 rounded-2xl border border-slate-300 dark:border-navy-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-blue-500/20 text-blue-500 dark:text-blue-400">
                <UserPlus className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div>
                <span className="text-xs font-black uppercase text-slate-500 dark:text-slate-300">New Customers</span>
                <h4 className="text-2xl font-black text-slate-900 dark:text-white">2,486</h4>
              </div>
            </div>
            <span className="text-xs font-black text-blue-600 bg-blue-100 dark:bg-blue-950 dark:text-blue-300 px-2.5 py-1 rounded-full border border-blue-300 dark:border-blue-800">
              29.5%
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-coral-500/20 text-coral-500 dark:text-coral-400">
                <UserCheck className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div>
                <span className="text-xs font-black uppercase text-slate-500 dark:text-slate-300">Returning Customers</span>
                <h4 className="text-2xl font-black text-slate-900 dark:text-white">5,943</h4>
              </div>
            </div>
            <span className="text-xs font-black text-coral-600 bg-coral-100 dark:bg-coral-950 dark:text-coral-300 px-2.5 py-1 rounded-full border border-coral-300 dark:border-coral-800">
              70.5%
            </span>
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-navy-700 space-y-2">
            <div className="flex justify-between text-xs font-black">
              <span className="text-slate-800 dark:text-slate-200">Retention Health Index</span>
              <span className="text-emerald-500 dark:text-emerald-400">78.4% Excellent</span>
            </div>
            <div className="w-full h-3.5 rounded-full bg-slate-200 dark:bg-navy-700 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '78.4%' }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 shadow-md"
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

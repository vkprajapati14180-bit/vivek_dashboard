import React from 'react';
import { motion } from 'framer-motion';
import {
  ComposedChart,
  Bar,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { bookingTrendsData, bookingStatusDistribution } from '../../data/dashboardData';

export const BookingPerformance = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Card — Booking Trends */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.15 }}
        className="lg:col-span-2 bg-white dark:bg-navy-900 p-6 rounded-2xl border border-slate-200 dark:border-navy-800 shadow-sm space-y-4"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
              Booking Velocity
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
              Confirmed, pending, and cancelled reservations breakdown
            </p>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 font-bold border border-slate-200 dark:border-navy-700">
            H1 2026
          </span>
        </div>

        <div className="h-72 w-full pt-1">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={bookingTrendsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" opacity={0.5} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 600 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 600 }} />
              <Tooltip />
              <Legend verticalAlign="top" height={36} iconType="circle" />
              <Bar dataKey="Confirmed" fill="#10B981" radius={[4, 4, 0, 0]} barSize={20} />
              <Bar dataKey="Pending" fill="#F59E0B" radius={[4, 4, 0, 0]} barSize={20} />
              <Line type="monotone" dataKey="Cancelled" stroke="#EF4444" strokeWidth={2.5} dot={{ r: 4 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Right Card — Booking Status Donut Chart */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="bg-white dark:bg-navy-900 p-6 rounded-2xl border border-slate-200 dark:border-navy-800 shadow-sm space-y-4 flex flex-col justify-between"
      >
        <div>
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
            Status Breakdown
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
            Distribution across all booking states
          </p>
        </div>

        <div className="relative h-56 w-full flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={bookingStatusDistribution}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={88}
                paddingAngle={4}
                dataKey="value"
              >
                {bookingStatusDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip formatter={(val, name) => [`${val}%`, name]} />
            </PieChart>
          </ResponsiveContainer>

          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              12,846
            </span>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Total Bookings
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-navy-800">
          {bookingStatusDistribution.map((item) => (
            <div key={item.name} className="flex items-center justify-between text-xs p-1.5 rounded-lg bg-slate-50 dark:bg-navy-800/60 border border-slate-100 dark:border-navy-700/50">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="font-semibold text-slate-700 dark:text-slate-300">{item.name}</span>
              </div>
              <span className="font-extrabold text-slate-900 dark:text-white">{item.value}%</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

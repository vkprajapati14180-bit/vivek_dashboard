import React from 'react';
import { motion } from 'framer-motion';
import { Globe, TrendingUp } from 'lucide-react';
import { regionalRevenueData } from '../../data/dashboardData';

export const RevenueByRegion = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.45 }}
      className="bg-white dark:bg-navy-900 p-6 sm:p-8 rounded-3xl border border-slate-300 dark:border-navy-700 shadow-sm space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
            Revenue by Region
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-semibold">
            Geographic distribution of global travel packages & revenue
          </p>
        </div>
        <div className="p-3 rounded-2xl bg-coral-100 text-coral-600 dark:bg-navy-800 dark:text-coral-400 border border-coral-200 dark:border-navy-700">
          <Globe className="w-6 h-6 stroke-[2.5]" />
        </div>
      </div>

      {/* Region Bars List */}
      <div className="space-y-4">
        {regionalRevenueData.map((reg) => (
          <div key={reg.region} className="space-y-2">
            <div className="flex items-center justify-between text-xs font-extrabold">
              <span className="text-slate-900 dark:text-white text-sm flex items-center gap-2">
                {reg.region}
                <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5">
                  <TrendingUp className="w-3.5 h-3.5 stroke-[2.5]" /> {reg.growth}
                </span>
              </span>
              <div className="flex items-center gap-3">
                <span className="text-slate-600 dark:text-slate-300 font-bold">{reg.bookingPercentage}% of total</span>
                <span className="font-black text-slate-900 dark:text-white text-sm">{reg.revenue}</span>
              </div>
            </div>

            {/* Horizontal Progress Bar */}
            <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-navy-800 overflow-hidden border border-slate-300 dark:border-navy-700">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${reg.bookingPercentage}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className={`h-full rounded-full bg-gradient-to-r ${reg.color} shadow-sm`}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

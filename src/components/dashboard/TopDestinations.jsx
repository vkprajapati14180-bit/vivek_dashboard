import React from 'react';
import { motion } from 'framer-motion';
import { Star, TrendingUp, ArrowRight, Globe } from 'lucide-react';
import { topDestinations } from '../../data/destinationsData';
import { useDashboard } from '../../context/DashboardContext';

export const TopDestinations = () => {
  const { setActivePage } = useDashboard();

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.25 }}
      className="bg-white dark:bg-navy-900 p-6 rounded-2xl border border-slate-200 dark:border-navy-800 shadow-sm space-y-5"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
            Top Destinations
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
            Highest performing locations by booking volume and gross revenue
          </p>
        </div>

        <button
          onClick={() => setActivePage('destinations')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-navy-800 hover:bg-slate-200 dark:hover:bg-navy-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all border border-slate-200 dark:border-navy-700"
        >
          View All <ArrowRight className="w-3.5 h-3.5 text-coral-500" />
        </button>
      </div>

      {/* Grid of Destination Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {topDestinations.slice(0, 5).map((dest) => (
          <div
            key={dest.id}
            onClick={() => setActivePage('destinations')}
            className="group cursor-pointer rounded-xl bg-slate-50/70 dark:bg-navy-800/60 hover:bg-white dark:hover:bg-navy-800 border border-slate-200/80 dark:border-navy-700/60 p-3.5 transition-all duration-200 hover:shadow-md"
          >
            <div className="relative h-32 w-full rounded-lg overflow-hidden mb-3">
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-slate-900/80 backdrop-blur-sm text-amber-400 text-[11px] font-bold flex items-center gap-1">
                <Star className="w-3 h-3 fill-amber-400" /> {dest.rating}
              </div>
              <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-emerald-500 text-white text-[10px] font-bold flex items-center gap-0.5 shadow-xs">
                <TrendingUp className="w-3 h-3" /> {dest.growth}
              </div>
            </div>

            <div className="space-y-0.5">
              <h4 className="font-extrabold text-slate-900 dark:text-white text-base group-hover:text-coral-500 transition-colors">
                {dest.name}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 font-semibold">
                <Globe className="w-3 h-3 text-slate-400" /> {dest.country}
              </p>
            </div>

            <div className="mt-3 pt-2.5 border-t border-slate-200/60 dark:border-navy-700/60 flex items-center justify-between text-xs">
              <div>
                <span className="text-[10px] text-slate-400 font-semibold block uppercase">Bookings</span>
                <span className="font-extrabold text-slate-800 dark:text-slate-200">
                  {dest.bookings.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 font-semibold block uppercase">Revenue</span>
                <span className="font-black text-coral-500">
                  {dest.revenue}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

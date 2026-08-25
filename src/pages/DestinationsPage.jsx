import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Star, TrendingUp, Globe, ArrowUpDown } from 'lucide-react';
import { topDestinations } from '../data/destinationsData';
import { useDashboard } from '../context/DashboardContext';

export const DestinationsPage = () => {
  const { showToast } = useDashboard();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('revenue');

  const filteredDestinations = topDestinations.filter(
    (d) =>
      d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.region.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedDestinations = [...filteredDestinations].sort((a, b) => {
    switch (sortBy) {
      case 'revenue':
        return b.numericRevenue - a.numericRevenue;
      case 'bookings':
        return b.bookings - a.bookings;
      case 'growth':
        return parseInt(b.growth) - parseInt(a.growth);
      case 'rating':
        return b.rating - a.rating;
      default:
        return b.numericRevenue - a.numericRevenue;
    }
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Destination Intelligence & Analytics
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-semibold mt-1">
            Global market performance, traveler ratings, and package revenue metrics
          </p>
        </div>
      </div>

      {/* Search & Sort Controls Bar */}
      <div className="bg-white dark:bg-navy-900 p-4 rounded-2xl border border-slate-300 dark:border-navy-700 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-500 dark:text-slate-300 absolute left-3 top-3 stroke-[2.5]" />
          <input
            type="text"
            placeholder="Search destination, country, region..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2.5 bg-slate-100 dark:bg-navy-800 border border-slate-300 dark:border-navy-700 rounded-xl text-xs font-black focus:outline-none focus:ring-2 focus:ring-coral-500 text-slate-900 dark:text-white"
          />
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-black text-slate-700 dark:text-slate-200 flex items-center gap-1">
            <ArrowUpDown className="w-4 h-4 text-coral-500 stroke-[2.5]" /> Sort By:
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2.5 bg-slate-100 dark:bg-navy-800 border border-slate-300 dark:border-navy-700 rounded-xl text-xs font-black text-slate-900 dark:text-white focus:outline-none cursor-pointer"
          >
            <option value="revenue">Highest Revenue</option>
            <option value="bookings">Most Booked</option>
            <option value="growth">Highest Growth</option>
            <option value="rating">Highest Rating</option>
          </select>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {sortedDestinations.map((dest, i) => (
          <motion.div
            key={dest.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className="group bg-white dark:bg-navy-900 rounded-3xl border border-slate-300 dark:border-navy-700 overflow-hidden shadow-sm hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
                
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-amber-400 text-xs font-black flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400" /> {dest.rating}
                </div>

                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-black flex items-center gap-1 shadow-md">
                  <TrendingUp className="w-4 h-4 stroke-[2.5]" /> {dest.growth} YoY
                </div>

                <div className="absolute bottom-3 left-3 text-white">
                  <h3 className="text-2xl font-black tracking-tight">{dest.name}</h3>
                  <p className="text-xs text-slate-200 font-bold flex items-center gap-1">
                    <Globe className="w-3.5 h-3.5 text-coral-400 stroke-[2.5]" /> {dest.country} • {dest.region}
                  </p>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-3 p-3 bg-slate-100 dark:bg-navy-800 rounded-2xl border border-slate-300 dark:border-navy-700">
                  <div>
                    <span className="text-[10px] font-black text-slate-500 dark:text-slate-300 uppercase tracking-wider block">
                      Total Bookings
                    </span>
                    <span className="text-lg font-black text-slate-900 dark:text-white">
                      {dest.bookings.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-slate-500 dark:text-slate-300 uppercase tracking-wider block">
                      Total Revenue
                    </span>
                    <span className="text-lg font-black text-coral-500 dark:text-coral-400">
                      {dest.revenue}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 text-xs font-bold text-slate-700 dark:text-slate-200">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-slate-500 dark:text-slate-300">Avg Package Price:</span>
                    <span className="font-black text-slate-900 dark:text-white">{dest.avgPackagePrice}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-slate-500 dark:text-slate-300">Peak Travel Season:</span>
                    <span className="font-black text-slate-900 dark:text-white">{dest.popularSeason}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-slate-500 dark:text-slate-300">Traveler Reviews:</span>
                    <span className="font-black text-slate-900 dark:text-white">{dest.reviewsCount} verified</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 pt-0">
              <button
                onClick={() => showToast(`Opening analytics dashboard report for ${dest.name}...`, 'info')}
                className="w-full py-3 rounded-xl bg-slate-100 dark:bg-navy-800 hover:bg-coral-500 hover:text-white text-slate-900 dark:text-white text-xs font-black transition-all border border-slate-300 dark:border-navy-700 shadow-xs"
              >
                Explore Market Data
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

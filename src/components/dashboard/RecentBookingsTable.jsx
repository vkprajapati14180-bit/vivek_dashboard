import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, ArrowUpDown, ChevronLeft, ChevronRight, Download, Eye, MoreHorizontal } from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';
import { useDashboard } from '../../context/DashboardContext';
import { exportToCSV } from '../../utils/csvExporter';

export const RecentBookingsTable = () => {
  const { bookings, setSelectedBookingForModal, setActivePage, showToast } = useDashboard();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortField, setSortField] = useState('travelDate');
  const [sortDirection, setSortDirection] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      b.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.destination.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || b.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const sortedBookings = [...filteredBookings].sort((a, b) => {
    if (sortField === 'amount') {
      return sortDirection === 'asc' ? a.amount - b.amount : b.amount - a.amount;
    }
    if (sortField === 'travelDate') {
      return sortDirection === 'asc'
        ? new Date(a.travelDate) - new Date(b.travelDate)
        : new Date(b.travelDate) - new Date(a.travelDate);
    }
    return 0;
  });

  const totalPages = Math.ceil(sortedBookings.length / itemsPerPage) || 1;
  const currentData = sortedBookings.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const toggleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const handleExport = () => {
    exportToCSV(filteredBookings, 'voyagex-recent-bookings.csv');
    showToast('Exported bookings to CSV file.', 'success');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2 }}
      className="bg-white dark:bg-navy-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-navy-800 shadow-sm space-y-4"
    >
      {/* Header & Filter Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
            Recent Bookings
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
            Latest travel transactions and reservation status
          </p>
        </div>

        {/* Action Toolbar */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search bookings..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-8 pr-3 py-1.5 bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 rounded-xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-coral-500 w-44 sm:w-52 text-slate-900 dark:text-white"
            />
          </div>

          {/* Status Quick Pills */}
          <div className="flex items-center p-1 bg-slate-100 dark:bg-navy-800 rounded-xl border border-slate-200 dark:border-navy-700">
            {['All', 'Confirmed', 'Pending'].map((st) => (
              <button
                key={st}
                onClick={() => {
                  setStatusFilter(st);
                  setCurrentPage(1);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  statusFilter === st
                    ? 'bg-white dark:bg-navy-900 text-coral-500 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {/* Export Button */}
          <button
            onClick={handleExport}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 dark:bg-navy-800 hover:bg-slate-200 dark:hover:bg-navy-700 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold transition-colors border border-slate-200 dark:border-navy-700"
          >
            <Download className="w-3.5 h-3.5 text-coral-500" /> CSV
          </button>
        </div>
      </div>

      {/* Modern Data Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-navy-800">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 dark:bg-navy-800/80 text-slate-400 dark:text-slate-400 text-[11px] font-extrabold uppercase tracking-wider border-b border-slate-200 dark:border-navy-800">
              <th className="py-3 px-4">Booking ID</th>
              <th className="py-3 px-4">Customer</th>
              <th className="py-3 px-4">Destination</th>
              <th
                onClick={() => toggleSort('travelDate')}
                className="py-3 px-4 cursor-pointer hover:text-slate-700 dark:hover:text-slate-200"
              >
                <div className="flex items-center gap-1">
                  Date <ArrowUpDown className="w-3 h-3 text-coral-500" />
                </div>
              </th>
              <th
                onClick={() => toggleSort('amount')}
                className="py-3 px-4 cursor-pointer hover:text-slate-700 dark:hover:text-slate-200"
              >
                <div className="flex items-center gap-1">
                  Amount <ArrowUpDown className="w-3 h-3 text-coral-500" />
                </div>
              </th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-navy-800 text-xs font-semibold">
            {currentData.length > 0 ? (
              currentData.map((row) => (
                <tr
                  key={row.id}
                  className="hover:bg-slate-50/70 dark:hover:bg-navy-800/50 transition-colors group"
                >
                  <td className="py-3.5 px-4 font-bold text-coral-500">
                    {row.id}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-extrabold text-slate-900 dark:text-white">{row.customerName}</div>
                    <div className="text-[11px] font-normal text-slate-400">{row.customerEmail}</div>
                  </td>
                  <td className="py-3.5 px-4 text-slate-700 dark:text-slate-300 font-bold">
                    {row.destination}
                  </td>
                  <td className="py-3.5 px-4 text-slate-500 dark:text-slate-400">
                    {row.formattedDate}
                  </td>
                  <td className="py-3.5 px-4 font-extrabold text-slate-900 dark:text-white">
                    ₹{row.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3.5 px-4">
                    <StatusBadge status={row.status} />
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => {
                        setSelectedBookingForModal(row);
                        setActivePage('bookings');
                      }}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-coral-500 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="py-8 text-center text-slate-400">
                  No bookings found matching query.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400 font-semibold">
        <span>
          Showing {sortedBookings.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} to{' '}
          {Math.min(currentPage * itemsPerPage, sortedBookings.length)} of {sortedBookings.length} records
        </span>

        <div className="flex items-center gap-1.5">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => prev - 1)}
            className="p-1 rounded-lg border border-slate-200 dark:border-navy-700 disabled:opacity-30 hover:bg-slate-100 dark:hover:bg-navy-800"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="px-2 font-bold text-slate-700 dark:text-slate-300">
            Page {currentPage} of {totalPages}
          </span>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => prev + 1)}
            className="p-1 rounded-lg border border-slate-200 dark:border-navy-700 disabled:opacity-30 hover:bg-slate-100 dark:hover:bg-navy-800"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Filter,
  Plus,
  Download,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  MapPin,
  Calendar,
  CreditCard,
  User,
} from 'lucide-react';
import { StatusBadge } from '../components/common/StatusBadge';
import { Modal } from '../components/common/Modal';
import { useDashboard } from '../context/DashboardContext';
import { exportToCSV } from '../utils/csvExporter';

export const BookingsPage = () => {
  const {
    bookings,
    setIsAddBookingOpen,
    selectedBookingForModal,
    setSelectedBookingForModal,
    showToast,
  } = useDashboard();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [destinationFilter, setDestinationFilter] = useState('All');
  const [sortField, setSortField] = useState('travelDate');
  const [sortDirection, setSortDirection] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      b.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.customerEmail.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || b.status.toLowerCase() === statusFilter.toLowerCase();
    const matchesDest = destinationFilter === 'All' || b.destination.toLowerCase() === destinationFilter.toLowerCase();
    return matchesSearch && matchesStatus && matchesDest;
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
    exportToCSV(filteredBookings, 'voyagex-bookings-ledger.csv');
    showToast('Exported bookings database to CSV.', 'success');
  };

  const destinationsList = Array.from(new Set(bookings.map((b) => b.destination)));

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Booking Management Ledger
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-semibold mt-1">
            Manage, filter, and track status for all customer travel reservations
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2.5 bg-slate-100 dark:bg-navy-800 hover:bg-slate-200 dark:hover:bg-navy-700 text-slate-900 dark:text-white rounded-xl text-xs font-black transition-colors border border-slate-300 dark:border-navy-700 shadow-xs"
          >
            <Download className="w-4 h-4 text-coral-500 stroke-[2.5]" /> Export CSV
          </button>
          <button
            onClick={() => setIsAddBookingOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-coral-500 hover:bg-coral-600 text-white rounded-xl text-xs font-black transition-all shadow-md shadow-coral-500/30 active:scale-95"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" /> Create Booking
          </button>
        </div>
      </div>

      {/* Filters Bar Card */}
      <div className="bg-white dark:bg-navy-900 p-4 rounded-2xl border border-slate-300 dark:border-navy-700 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search className="w-4 h-4 text-slate-500 dark:text-slate-300 absolute left-3 top-3 stroke-[2.5]" />
            <input
              type="text"
              placeholder="Search ID, customer name, email..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-9 pr-3 py-2.5 bg-slate-100 dark:bg-navy-800 border border-slate-300 dark:border-navy-700 rounded-xl text-xs font-black focus:outline-none focus:ring-2 focus:ring-coral-500 text-slate-900 dark:text-white"
            />
          </div>

          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-8 pr-7 py-2.5 bg-slate-100 dark:bg-navy-800 border border-slate-300 dark:border-navy-700 rounded-xl text-xs font-black text-slate-900 dark:text-white focus:outline-none cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
              <option value="Refunded">Refunded</option>
            </select>
            <Filter className="w-3.5 h-3.5 text-slate-500 dark:text-slate-300 absolute left-2.5 top-3.5 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={destinationFilter}
              onChange={(e) => {
                setDestinationFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-8 pr-7 py-2.5 bg-slate-100 dark:bg-navy-800 border border-slate-300 dark:border-navy-700 rounded-xl text-xs font-black text-slate-900 dark:text-white focus:outline-none cursor-pointer"
            >
              <option value="All">All Destinations</option>
              {destinationsList.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <MapPin className="w-3.5 h-3.5 text-slate-500 dark:text-slate-300 absolute left-2.5 top-3.5 pointer-events-none" />
          </div>
        </div>

        <span className="text-xs font-black text-slate-700 dark:text-slate-200">
          Total: <span className="text-coral-500 dark:text-coral-400">{filteredBookings.length}</span> entries
        </span>
      </div>

      {/* Bookings Data Table */}
      <div className="bg-white dark:bg-navy-900 rounded-3xl border border-slate-300 dark:border-navy-700 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 dark:bg-navy-800 text-slate-800 dark:text-slate-200 text-xs font-black uppercase tracking-wider border-b border-slate-300 dark:border-navy-700">
                <th className="py-4 px-6">Booking ID</th>
                <th className="py-4 px-6">Customer Profile</th>
                <th className="py-4 px-6">Destination</th>
                <th
                  onClick={() => toggleSort('travelDate')}
                  className="py-4 px-6 cursor-pointer hover:text-coral-500"
                >
                  <div className="flex items-center gap-1">
                    Travel Date <ArrowUpDown className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                </th>
                <th
                  onClick={() => toggleSort('amount')}
                  className="py-4 px-6 cursor-pointer hover:text-coral-500"
                >
                  <div className="flex items-center gap-1">
                    Total Amount <ArrowUpDown className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                </th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-navy-800 text-xs font-bold">
              {currentData.length > 0 ? (
                currentData.map((b) => (
                  <tr
                    key={b.id}
                    className="hover:bg-slate-100/80 dark:hover:bg-navy-800/60 transition-colors"
                  >
                    <td className="py-4 px-6 font-black text-coral-500 dark:text-coral-400 text-sm">{b.id}</td>
                    <td className="py-4 px-6">
                      <div className="font-black text-slate-900 dark:text-white">{b.customerName}</div>
                      <div className="text-xs font-semibold text-slate-500 dark:text-slate-300">{b.customerEmail}</div>
                    </td>
                    <td className="py-4 px-6 font-black text-slate-800 dark:text-slate-200">
                      {b.destination}
                    </td>
                    <td className="py-4 px-6 text-slate-700 dark:text-slate-300 font-bold">
                      {b.formattedDate}
                    </td>
                    <td className="py-4 px-6 font-black text-slate-900 dark:text-white text-sm">
                      ₹{b.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-4 px-6">
                      <StatusBadge status={b.status} />
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => setSelectedBookingForModal(b)}
                        className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-navy-800 hover:bg-coral-500 hover:text-white text-slate-800 dark:text-white text-xs font-black transition-all border border-slate-300 dark:border-navy-700 flex items-center gap-1.5 ml-auto shadow-xs"
                      >
                        <Eye className="w-3.5 h-3.5 stroke-[2.5]" /> Details
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-slate-500 dark:text-slate-300 font-bold">
                    No bookings found matching query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-bold text-slate-700 dark:text-slate-300">
          <span>
            Showing {sortedBookings.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} to{' '}
            {Math.min(currentPage * itemsPerPage, sortedBookings.length)} of {sortedBookings.length} bookings
          </span>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => prev - 1)}
              className="p-2 rounded-xl border border-slate-300 dark:border-navy-700 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-navy-800 text-slate-900 dark:text-white"
            >
              <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
            </button>
            <span className="px-3 py-1 font-black text-slate-900 dark:text-white">
              Page {currentPage} of {totalPages}
            </span>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => prev + 1)}
              className="p-2 rounded-xl border border-slate-300 dark:border-navy-700 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-navy-800 text-slate-900 dark:text-white"
            >
              <ChevronRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </div>

      {/* Booking Details Modal */}
      {selectedBookingForModal && (
        <Modal
          isOpen={Boolean(selectedBookingForModal)}
          onClose={() => setSelectedBookingForModal(null)}
          title={`Booking Details — ${selectedBookingForModal.id}`}
        >
          <div className="space-y-6">
            <div className="flex items-center justify-between p-5 rounded-2xl bg-slate-100 dark:bg-navy-900 border border-slate-300 dark:border-navy-700">
              <div>
                <span className="text-xs font-black uppercase text-slate-500 dark:text-slate-300">Status</span>
                <div className="mt-1">
                  <StatusBadge status={selectedBookingForModal.status} />
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-black uppercase text-slate-500 dark:text-slate-300">Total Price</span>
                <h3 className="text-2xl font-black text-coral-500 dark:text-coral-400">
                  ₹{selectedBookingForModal.amount.toLocaleString('en-IN')}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs font-bold">
              <div className="p-4 bg-slate-50 dark:bg-navy-900 rounded-xl space-y-1 border border-slate-200 dark:border-navy-700">
                <span className="text-slate-500 dark:text-slate-300 font-extrabold uppercase block flex items-center gap-1">
                  <User className="w-4 h-4 text-coral-500 stroke-[2.5]" /> Customer Name
                </span>
                <span className="font-black text-slate-900 dark:text-white text-base">
                  {selectedBookingForModal.customerName}
                </span>
                <span className="block text-slate-500 dark:text-slate-300 font-semibold">{selectedBookingForModal.customerEmail}</span>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-navy-900 rounded-xl space-y-1 border border-slate-200 dark:border-navy-700">
                <span className="text-slate-500 dark:text-slate-300 font-extrabold uppercase block flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-coral-500 stroke-[2.5]" /> Destination
                </span>
                <span className="font-black text-slate-900 dark:text-white text-base">
                  {selectedBookingForModal.destination}
                </span>
                <span className="block text-slate-500 dark:text-slate-300 font-semibold">Package Travel Ticket</span>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-navy-900 rounded-xl space-y-1 border border-slate-200 dark:border-navy-700">
                <span className="text-slate-500 dark:text-slate-300 font-extrabold uppercase block flex items-center gap-1">
                  <Calendar className="w-4 h-4 text-coral-500 stroke-[2.5]" /> Travel Date
                </span>
                <span className="font-black text-slate-900 dark:text-white text-base">
                  {selectedBookingForModal.formattedDate}
                </span>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-navy-900 rounded-xl space-y-1 border border-slate-200 dark:border-navy-700">
                <span className="text-slate-500 dark:text-slate-300 font-extrabold uppercase block flex items-center gap-1">
                  <CreditCard className="w-4 h-4 text-coral-500 stroke-[2.5]" /> Payment Method
                </span>
                <span className="font-black text-slate-900 dark:text-white text-base">
                  {selectedBookingForModal.paymentMethod || 'UPI Payment'}
                </span>
              </div>
            </div>

            <div className="pt-4 flex justify-end gap-3 border-t border-slate-200 dark:border-navy-700">
              <button
                onClick={() => {
                  showToast(`Invoice print queue generated for ${selectedBookingForModal.id}`, 'info');
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-navy-700 font-black text-xs text-slate-800 dark:text-white border border-slate-300 dark:border-navy-600"
              >
                Print Receipt
              </button>
              <button
                onClick={() => setSelectedBookingForModal(null)}
                className="px-6 py-2.5 rounded-xl bg-coral-500 text-white font-black text-xs shadow-md shadow-coral-500/30"
              >
                Done
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

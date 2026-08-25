import React, { useState } from 'react';
import { Search, UserPlus, Users, UserCheck, Repeat, ChevronLeft, ChevronRight, Eye, Phone, Mail, MapPin } from 'lucide-react';
import { StatusBadge } from '../components/common/StatusBadge';
import { Modal } from '../components/common/Modal';
import { useDashboard } from '../context/DashboardContext';

export const CustomersPage = () => {
  const {
    customers,
    setIsAddCustomerOpen,
    selectedCustomerForModal,
    setSelectedCustomerForModal,
    showToast,
  } = useDashboard();

  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage) || 1;
  const currentData = filteredCustomers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Customer Directory & Retention
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-semibold mt-1">
            Customer lifetime value, loyalty tier segmentation, and profile records
          </p>
        </div>

        <button
          onClick={() => setIsAddCustomerOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-coral-500 hover:bg-coral-600 text-white rounded-xl text-xs font-black transition-all shadow-md shadow-coral-500/30 active:scale-95 self-start md:self-auto"
        >
          <UserPlus className="w-4 h-4 stroke-[2.5]" /> Add New Customer
        </button>
      </div>

      {/* 4 Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-navy-900 p-6 rounded-3xl border border-slate-300 dark:border-navy-700 shadow-sm flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-blue-500/20 text-blue-500 dark:text-blue-400">
            <Users className="w-7 h-7 stroke-[2.5]" />
          </div>
          <div>
            <span className="text-xs font-black uppercase text-slate-500 dark:text-slate-300">Total Customers</span>
            <h3 className="text-3xl font-black text-slate-900 dark:text-white">8,429</h3>
          </div>
        </div>

        <div className="bg-white dark:bg-navy-900 p-6 rounded-3xl border border-slate-300 dark:border-navy-700 shadow-sm flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-emerald-500/20 text-emerald-500 dark:text-emerald-400">
            <UserPlus className="w-7 h-7 stroke-[2.5]" />
          </div>
          <div>
            <span className="text-xs font-black uppercase text-slate-500 dark:text-slate-300">New This Month</span>
            <h3 className="text-3xl font-black text-slate-900 dark:text-white">2,486</h3>
          </div>
        </div>

        <div className="bg-white dark:bg-navy-900 p-6 rounded-3xl border border-slate-300 dark:border-navy-700 shadow-sm flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-coral-500/20 text-coral-500 dark:text-coral-400">
            <UserCheck className="w-7 h-7 stroke-[2.5]" />
          </div>
          <div>
            <span className="text-xs font-black uppercase text-slate-500 dark:text-slate-300">Returning</span>
            <h3 className="text-3xl font-black text-slate-900 dark:text-white">5,943</h3>
          </div>
        </div>

        <div className="bg-white dark:bg-navy-900 p-6 rounded-3xl border border-slate-300 dark:border-navy-700 shadow-sm flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-purple-500/20 text-purple-500 dark:text-purple-400">
            <Repeat className="w-7 h-7 stroke-[2.5]" />
          </div>
          <div>
            <span className="text-xs font-black uppercase text-slate-500 dark:text-slate-300">Retention Rate</span>
            <h3 className="text-3xl font-black text-emerald-500 dark:text-emerald-400">78.4%</h3>
          </div>
        </div>
      </div>

      {/* Search Toolbar */}
      <div className="bg-white dark:bg-navy-900 p-4 rounded-2xl border border-slate-300 dark:border-navy-700 shadow-sm flex items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-500 dark:text-slate-300 absolute left-3 top-3 stroke-[2.5]" />
          <input
            type="text"
            placeholder="Search by customer name, email, city..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-9 pr-3 py-2.5 bg-slate-100 dark:bg-navy-800 border border-slate-300 dark:border-navy-700 rounded-xl text-xs font-black focus:outline-none focus:ring-2 focus:ring-coral-500 text-slate-900 dark:text-white"
          />
        </div>

        <span className="text-xs font-black text-slate-700 dark:text-slate-200">
          Total Found: <span className="text-coral-500 dark:text-coral-400">{filteredCustomers.length}</span>
        </span>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-navy-900 rounded-3xl border border-slate-300 dark:border-navy-700 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 dark:bg-navy-800 text-slate-800 dark:text-slate-200 text-xs font-black uppercase tracking-wider border-b border-slate-300 dark:border-navy-700">
                <th className="py-4 px-6">Customer Profile</th>
                <th className="py-4 px-6">Contact & Location</th>
                <th className="py-4 px-6">Loyalty Tier</th>
                <th className="py-4 px-6">Total Bookings</th>
                <th className="py-4 px-6">Lifetime Spent</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-navy-800 text-xs font-bold">
              {currentData.length > 0 ? (
                currentData.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-100/80 dark:hover:bg-navy-800/60 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img
                          src={c.avatar}
                          alt={c.name}
                          className="w-10 h-10 rounded-full object-cover ring-2 ring-coral-500"
                        />
                        <div>
                          <div className="font-black text-slate-900 dark:text-white text-sm">{c.name}</div>
                          <div className="text-xs font-semibold text-slate-500 dark:text-slate-300">{c.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-slate-900 dark:text-white font-extrabold">{c.email}</div>
                      <div className="text-xs font-semibold text-slate-500 dark:text-slate-300">{c.location}</div>
                    </td>
                    <td className="py-4 px-6">
                      <StatusBadge status={c.tier} />
                    </td>
                    <td className="py-4 px-6 font-black text-slate-900 dark:text-white text-sm">
                      {c.totalBookings} trips
                    </td>
                    <td className="py-4 px-6 font-black text-coral-500 dark:text-coral-400 text-sm">
                      ₹{c.totalSpent.toLocaleString('en-IN')}
                    </td>
                    <td className="py-4 px-6">
                      <StatusBadge status={c.status} />
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => setSelectedCustomerForModal(c)}
                        className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-navy-800 hover:bg-coral-500 hover:text-white text-slate-900 dark:text-white text-xs font-black transition-all border border-slate-300 dark:border-navy-700 flex items-center gap-1 ml-auto shadow-xs"
                      >
                        <Eye className="w-3.5 h-3.5 stroke-[2.5]" /> View Profile
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-slate-500 dark:text-slate-300 font-bold">
                    No customers found matching search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-slate-200 dark:border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-bold text-slate-700 dark:text-slate-300">
          <span>
            Showing {filteredCustomers.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} to{' '}
            {Math.min(currentPage * itemsPerPage, filteredCustomers.length)} of {filteredCustomers.length} profiles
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

      {/* Customer Detail Modal */}
      {selectedCustomerForModal && (
        <Modal
          isOpen={Boolean(selectedCustomerForModal)}
          onClose={() => setSelectedCustomerForModal(null)}
          title={`Customer Profile — ${selectedCustomerForModal.name}`}
        >
          <div className="space-y-6">
            <div className="flex items-center gap-4 p-5 rounded-2xl bg-slate-100 dark:bg-navy-900 border border-slate-300 dark:border-navy-700">
              <img
                src={selectedCustomerForModal.avatar}
                alt={selectedCustomerForModal.name}
                className="w-16 h-16 rounded-full object-cover ring-4 ring-coral-500"
              />
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                    {selectedCustomerForModal.name}
                  </h3>
                  <StatusBadge status={selectedCustomerForModal.tier} />
                </div>
                <p className="text-xs font-bold text-slate-600 dark:text-slate-300">{selectedCustomerForModal.email}</p>
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">{selectedCustomerForModal.location}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs font-bold">
              <div className="p-4 bg-slate-50 dark:bg-navy-900 rounded-xl space-y-1 border border-slate-200 dark:border-navy-700">
                <span className="text-slate-500 dark:text-slate-300 uppercase block font-extrabold">Phone Number</span>
                <span className="font-black text-slate-900 dark:text-white text-base">
                  {selectedCustomerForModal.phone}
                </span>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-navy-900 rounded-xl space-y-1 border border-slate-200 dark:border-navy-700">
                <span className="text-slate-500 dark:text-slate-300 uppercase block font-extrabold">Lifetime Bookings</span>
                <span className="font-black text-slate-900 dark:text-white text-base">
                  {selectedCustomerForModal.totalBookings} package trips
                </span>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-navy-900 rounded-xl space-y-1 border border-slate-200 dark:border-navy-700">
                <span className="text-slate-500 dark:text-slate-300 uppercase block font-extrabold">Total Spent</span>
                <span className="font-black text-coral-500 dark:text-coral-400 text-lg">
                  ₹{selectedCustomerForModal.totalSpent.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-navy-900 rounded-xl space-y-1 border border-slate-200 dark:border-navy-700">
                <span className="text-slate-500 dark:text-slate-300 uppercase block font-extrabold">Last Booking Date</span>
                <span className="font-black text-slate-900 dark:text-white text-base">
                  {selectedCustomerForModal.lastBooking}
                </span>
              </div>
            </div>

            <div className="pt-4 flex justify-end gap-3 border-t border-slate-200 dark:border-navy-700">
              <button
                onClick={() => {
                  showToast(`Email invitation dispatched to ${selectedCustomerForModal.email}`, 'success');
                }}
                className="px-4 py-2.5 rounded-xl bg-coral-100 dark:bg-navy-700 font-black text-xs text-coral-700 dark:text-coral-300 border border-coral-300 dark:border-navy-600"
              >
                Send Loyalty Promo
              </button>
              <button
                onClick={() => setSelectedCustomerForModal(null)}
                className="px-6 py-2.5 rounded-xl bg-coral-500 text-white font-black text-xs shadow-md shadow-coral-500/30"
              >
                Close Profile
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { Search, Tag, ArrowRight } from 'lucide-react';
import { Modal } from './Modal';
import { useDashboard } from '../../context/DashboardContext';

export const GlobalSearchModal = () => {
  const { isSearchOpen, setIsSearchOpen, bookings, setActivePage, setSelectedBookingForModal } = useDashboard();
  const [query, setQuery] = useState('');

  if (!isSearchOpen) return null;

  const filteredBookings = query.trim()
    ? bookings.filter(
        b =>
          b.customerName.toLowerCase().includes(query.toLowerCase()) ||
          b.destination.toLowerCase().includes(query.toLowerCase()) ||
          b.id.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleSelectBooking = (b) => {
    setIsSearchOpen(false);
    setSelectedBookingForModal(b);
    setActivePage('bookings');
  };

  return (
    <Modal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} title="Quick Search" maxWidth="max-w-2xl">
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
          <input
            type="text"
            autoFocus
            placeholder="Search bookings by ID, customer name, destination (e.g. Dubai, Rahul, VX-10482)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-700 rounded-xl text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-coral-500 font-medium text-sm"
          />
        </div>

        {!query.trim() && (
          <div className="py-8 text-center text-slate-400 dark:text-slate-500">
            <p className="text-xs font-semibold">Type keywords above to search across bookings and travel records.</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <span className="text-xs px-2.5 py-1 bg-slate-100 dark:bg-navy-700 rounded-lg text-slate-600 dark:text-slate-300 font-bold cursor-pointer" onClick={() => setQuery('Dubai')}>Dubai</span>
              <span className="text-xs px-2.5 py-1 bg-slate-100 dark:bg-navy-700 rounded-lg text-slate-600 dark:text-slate-300 font-bold cursor-pointer" onClick={() => setQuery('Paris')}>Paris</span>
              <span className="text-xs px-2.5 py-1 bg-slate-100 dark:bg-navy-700 rounded-lg text-slate-600 dark:text-slate-300 font-bold cursor-pointer" onClick={() => setQuery('Rahul')}>Rahul</span>
              <span className="text-xs px-2.5 py-1 bg-slate-100 dark:bg-navy-700 rounded-lg text-slate-600 dark:text-slate-300 font-bold cursor-pointer" onClick={() => setQuery('Confirmed')}>Confirmed</span>
            </div>
          </div>
        )}

        {query.trim() && (
          <div className="space-y-4 max-h-96 overflow-y-auto pr-1">
            {filteredBookings.length > 0 ? (
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-coral-500" /> Matching Bookings ({filteredBookings.length})
                </h4>
                <div className="space-y-1.5">
                  {filteredBookings.map(b => (
                    <div
                      key={b.id}
                      onClick={() => handleSelectBooking(b)}
                      className="p-3 bg-slate-50 dark:bg-navy-900/80 hover:bg-coral-50 dark:hover:bg-navy-700 rounded-xl cursor-pointer flex items-center justify-between transition-colors border border-slate-100 dark:border-navy-800"
                    >
                      <div>
                        <div className="font-extrabold text-slate-900 dark:text-slate-100 text-sm">{b.id} — {b.customerName}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">{b.destination} • {b.formattedDate} • ₹{b.amount.toLocaleString('en-IN')}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-coral-500" />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="py-8 text-center text-slate-400 font-medium text-xs">
                No matching bookings found for "{query}".
              </div>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
};

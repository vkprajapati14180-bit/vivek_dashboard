import React, { useState } from 'react';
import { Modal } from './Modal';
import { useDashboard } from '../../context/DashboardContext';

export const AddBookingModal = () => {
  const { isAddBookingOpen, setIsAddBookingOpen, addBooking } = useDashboard();

  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    destination: 'Dubai',
    travelDate: new Date().toISOString().split('T')[0],
    amount: 45000,
    paymentMethod: 'UPI',
    guests: 2,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.customerName || !formData.customerEmail) return;

    addBooking({
      ...formData,
      amount: Number(formData.amount),
      formattedDate: new Date(formData.travelDate).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    });

    setIsAddBookingOpen(false);
    setFormData({
      customerName: '',
      customerEmail: '',
      destination: 'Dubai',
      travelDate: new Date().toISOString().split('T')[0],
      amount: 45000,
      paymentMethod: 'UPI',
      guests: 2,
    });
  };

  return (
    <Modal isOpen={isAddBookingOpen} onClose={() => setIsAddBookingOpen(false)} title="Create New Travel Booking">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Customer Full Name</label>
          <input
            type="text"
            required
            placeholder="e.g. Vikram Sharma"
            value={formData.customerName}
            onChange={e => setFormData({ ...formData, customerName: e.target.value })}
            className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-700 rounded-xl text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-coral-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Customer Email</label>
          <input
            type="email"
            required
            placeholder="vikram@example.com"
            value={formData.customerEmail}
            onChange={e => setFormData({ ...formData, customerEmail: e.target.value })}
            className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-700 rounded-xl text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-coral-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Destination</label>
            <select
              value={formData.destination}
              onChange={e => setFormData({ ...formData, destination: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-700 rounded-xl text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-coral-500"
            >
              <option value="Dubai">Dubai, UAE</option>
              <option value="Paris">Paris, France</option>
              <option value="London">London, UK</option>
              <option value="Bali">Bali, Indonesia</option>
              <option value="Singapore">Singapore</option>
              <option value="Maldives">Maldives</option>
              <option value="Goa">Goa, India</option>
              <option value="Tokyo">Tokyo, Japan</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Travel Date</label>
            <input
              type="date"
              required
              value={formData.travelDate}
              onChange={e => setFormData({ ...formData, travelDate: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-700 rounded-xl text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-coral-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Amount (₹)</label>
            <input
              type="number"
              required
              min="1000"
              value={formData.amount}
              onChange={e => setFormData({ ...formData, amount: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-700 rounded-xl text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-coral-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Payment</label>
            <select
              value={formData.paymentMethod}
              onChange={e => setFormData({ ...formData, paymentMethod: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-700 rounded-xl text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-coral-500"
            >
              <option value="UPI">UPI</option>
              <option value="Credit Card">Credit Card</option>
              <option value="Debit Card">Debit Card</option>
              <option value="Net Banking">Net Banking</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Guests</label>
            <input
              type="number"
              min="1"
              max="20"
              value={formData.guests}
              onChange={e => setFormData({ ...formData, guests: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-700 rounded-xl text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-coral-500"
            />
          </div>
        </div>

        <div className="pt-4 flex justify-end gap-3 border-t border-slate-100 dark:border-navy-700">
          <button
            type="button"
            onClick={() => setIsAddBookingOpen(false)}
            className="px-4 py-2 rounded-xl border border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-700 text-sm font-semibold transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-coral-500 hover:bg-coral-600 text-white text-sm font-semibold shadow-md shadow-coral-500/20 transition-all duration-150 active:scale-95"
          >
            Confirm & Save Booking
          </button>
        </div>
      </form>
    </Modal>
  );
};

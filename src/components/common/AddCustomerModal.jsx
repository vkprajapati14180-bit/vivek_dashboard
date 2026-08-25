import React, { useState } from 'react';
import { Modal } from './Modal';
import { useDashboard } from '../../context/DashboardContext';

export const AddCustomerModal = () => {
  const { isAddCustomerOpen, setIsAddCustomerOpen, addCustomer } = useDashboard();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    addCustomer({
      ...formData,
      lastBooking: new Date().toISOString().split('T')[0],
    });

    setIsAddCustomerOpen(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      location: '',
    });
  };

  return (
    <Modal isOpen={isAddCustomerOpen} onClose={() => setIsAddCustomerOpen(false)} title="Register New Customer">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Full Name</label>
          <input
            type="text"
            required
            placeholder="e.g. Anjali Verma"
            value={formData.name}
            onChange={e => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-700 rounded-xl text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-coral-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Email Address</label>
          <input
            type="email"
            required
            placeholder="anjali@example.com"
            value={formData.email}
            onChange={e => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-700 rounded-xl text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-coral-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Phone Number</label>
            <input
              type="text"
              placeholder="+91 98765 00000"
              value={formData.phone}
              onChange={e => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-700 rounded-xl text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-coral-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">City / Location</label>
            <input
              type="text"
              placeholder="e.g. Pune, India"
              value={formData.location}
              onChange={e => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-700 rounded-xl text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-coral-500"
            />
          </div>
        </div>

        <div className="pt-4 flex justify-end gap-3 border-t border-slate-100 dark:border-navy-700">
          <button
            type="button"
            onClick={() => setIsAddCustomerOpen(false)}
            className="px-4 py-2 rounded-xl border border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-700 text-sm font-semibold transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-coral-500 hover:bg-coral-600 text-white text-sm font-semibold shadow-md shadow-coral-500/20 transition-all duration-150 active:scale-95"
          >
            Create Customer Profile
          </button>
        </div>
      </form>
    </Modal>
  );
};

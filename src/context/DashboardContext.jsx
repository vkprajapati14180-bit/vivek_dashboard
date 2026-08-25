import React, { createContext, useContext, useState } from 'react';
import { initialBookings } from '../data/bookingsData';
import { initialCustomers } from '../data/customersData';
import { initialNotifications } from '../data/notificationsData';

const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [activePage, setActivePage] = useState('overview'); // overview, bookings, destinations, customers, revenue, reports
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dateRange, setDateRange] = useState('30d'); // 7d, 30d, 90d, 1y
  
  // Data state
  const [bookings, setBookings] = useState(initialBookings);
  const [customers, setCustomers] = useState(initialCustomers);
  const [notifications, setNotifications] = useState(initialNotifications);

  // Modals state
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAddBookingOpen, setIsAddBookingOpen] = useState(false);
  const [isAddCustomerOpen, setIsAddCustomerOpen] = useState(false);
  const [selectedBookingForModal, setSelectedBookingForModal] = useState(null);
  const [selectedCustomerForModal, setSelectedCustomerForModal] = useState(null);

  // Toast state
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'info') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const addBooking = (newBooking) => {
    const created = {
      id: `VX-${Math.floor(10000 + Math.random() * 90000)}`,
      status: 'Confirmed',
      ...newBooking,
    };
    setBookings(prev => [created, ...prev]);
    showToast(`Booking ${created.id} for ${created.customerName} added successfully!`, 'success');
  };

  const addCustomer = (newCust) => {
    const created = {
      id: `CUST-${Math.floor(800 + Math.random() * 100)}`,
      totalBookings: 1,
      totalSpent: 0,
      status: 'Active',
      tier: 'New',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      ...newCust,
    };
    setCustomers(prev => [created, ...prev]);
    showToast(`Customer ${created.name} added successfully!`, 'success');
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    showToast('All notifications marked as read', 'info');
  };

  return (
    <DashboardContext.Provider
      value={{
        activePage,
        setActivePage,
        sidebarCollapsed,
        setSidebarCollapsed,
        mobileMenuOpen,
        setMobileMenuOpen,
        dateRange,
        setDateRange,
        bookings,
        setBookings,
        addBooking,
        customers,
        setCustomers,
        addCustomer,
        notifications,
        markAllNotificationsRead,
        isSearchOpen,
        setIsSearchOpen,
        isAddBookingOpen,
        setIsAddBookingOpen,
        isAddCustomerOpen,
        setIsAddCustomerOpen,
        selectedBookingForModal,
        setSelectedBookingForModal,
        selectedCustomerForModal,
        setSelectedCustomerForModal,
        toast,
        showToast,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => useContext(DashboardContext);

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Calendar,
  TrendingUp,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
  Plane,
  X,
  LogOut,
} from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';

export const Sidebar = () => {
  const {
    activePage,
    setActivePage,
    sidebarCollapsed,
    setSidebarCollapsed,
    mobileMenuOpen,
    setMobileMenuOpen,
    showToast,
  } = useDashboard();

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'bookings', label: 'Bookings', icon: Calendar },
    { id: 'revenue', label: 'Revenue Analytics', icon: TrendingUp },
    { id: 'reports', label: 'Reports', icon: FileText },
  ];

  const handleNavClick = (id) => {
    setActivePage(id);
    if (mobileMenuOpen) setMobileMenuOpen(false);
  };

  const sidebarContent = (
    <div className="h-full flex flex-col justify-between py-5 px-3 select-none">
      {/* Top Header & Logo */}
      <div>
        <div className="flex items-center justify-between px-3 mb-6">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => handleNavClick('overview')}>
            <div className="w-9 h-9 rounded-xl bg-coral-500 flex items-center justify-center text-white shadow-md shadow-coral-500/20 shrink-0">
              <Plane className="w-4 h-4 transform -rotate-45" />
            </div>
            {(!sidebarCollapsed || mobileMenuOpen) && (
              <div className="flex flex-col">
                <span className="text-lg font-extrabold tracking-tight text-white flex items-center gap-1.5">
                  Voyage<span className="text-coral-500">X</span>
                  <span className="text-[9px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">Analytics</span>
                </span>
              </div>
            )}
          </div>

          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="hidden md:flex p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-navy-800 transition-colors"
            title={sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>

          {mobileMenuOpen && (
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-navy-800"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Main Navigation */}
        <div className="space-y-1">
          {(!sidebarCollapsed || mobileMenuOpen) && (
            <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Menu
            </p>
          )}
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-bold text-xs transition-all duration-150 group relative ${
                  isActive
                    ? 'bg-coral-500 text-white shadow-md shadow-coral-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-navy-800'
                }`}
                title={sidebarCollapsed && !mobileMenuOpen ? item.label : undefined}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-coral-400'}`} />
                {(!sidebarCollapsed || mobileMenuOpen) && (
                  <span className="truncate">{item.label}</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="space-y-1 pt-4 border-t border-navy-800">
        <button
          onClick={() => showToast('Settings opened', 'info')}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-bold text-xs text-slate-300 hover:text-white hover:bg-navy-800 transition-colors"
        >
          <Settings className="w-4 h-4 text-slate-400 shrink-0" />
          {(!sidebarCollapsed || mobileMenuOpen) && <span>Settings</span>}
        </button>

        {/* User Profile Card */}
        {(!sidebarCollapsed || mobileMenuOpen) ? (
          <div className="mt-3 p-3 rounded-xl bg-navy-800 border border-navy-700/80 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                alt="Admin Avatar"
                className="w-8 h-8 rounded-full object-cover ring-2 ring-coral-500/60"
              />
              <div className="flex flex-col text-left">
                <span className="text-xs font-bold text-white leading-tight">Admin User</span>
                <span className="text-[10px] text-slate-400 font-medium">admin@voyagex.com</span>
              </div>
            </div>
            <button
              onClick={() => showToast('Logged out of session', 'warning')}
              className="p-1 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-navy-700 transition-colors"
              title="Logout"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="mt-3 flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
              alt="Admin Avatar"
              className="w-8 h-8 rounded-full object-cover ring-2 ring-coral-500/60 cursor-pointer"
            />
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={`hidden md:block fixed top-0 left-0 h-screen bg-navy-900 border-r border-navy-800 z-30 transition-all duration-300 ${
          sidebarCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        {sidebarContent}
      </aside>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-40"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="md:hidden fixed top-0 left-0 h-screen w-72 bg-navy-900 z-50 shadow-2xl border-r border-navy-800"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

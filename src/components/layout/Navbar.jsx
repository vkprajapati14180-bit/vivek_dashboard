import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Calendar as CalendarIcon,
  Sun,
  Moon,
  Menu,
  ChevronDown,
  User,
  Settings,
  LogOut,
} from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import { useTheme } from '../../context/ThemeContext';

export const Navbar = () => {
  const {
    activePage,
    setActivePage,
    sidebarCollapsed,
    setMobileMenuOpen,
    dateRange,
    setDateRange,
    setIsSearchOpen,
    showToast,
  } = useDashboard();

  const { theme, toggleTheme } = useTheme();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfileDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getPageBreadcrumb = (page) => {
    switch (page) {
      case 'overview':
        return 'Overview';
      case 'bookings':
        return 'Bookings';
      case 'revenue':
        return 'Revenue Analytics';
      case 'reports':
        return 'Reports';
      default:
        return 'Overview';
    }
  };

  return (
    <header
      className={`sticky top-0 z-20 bg-white/90 dark:bg-navy-900/90 backdrop-blur-md border-b border-slate-200 dark:border-navy-800 transition-all duration-300 ${
        sidebarCollapsed ? 'md:ml-20' : 'md:ml-64'
      }`}
    >
      <div className="flex items-center justify-between px-5 lg:px-8 py-3.5">
        {/* Left: Mobile Menu & Clean Breadcrumb */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
            <span className="hidden sm:inline hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer" onClick={() => setActivePage('overview')}>
              VoyageX
            </span>
            <span className="hidden sm:inline text-slate-300 dark:text-navy-700">/</span>
            <span className="text-slate-900 dark:text-white font-extrabold text-base sm:text-lg tracking-tight">
              {getPageBreadcrumb(activePage)}
            </span>
            
            <div className="hidden lg:flex items-center gap-1.5 ml-3 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live Sync
            </div>
          </div>
        </div>

        {/* Right: Controls */}
        <div className="flex items-center gap-2.5">
          {/* Quick Search */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-navy-800 hover:bg-slate-200/80 dark:hover:bg-navy-700 text-slate-600 dark:text-slate-300 rounded-xl text-xs font-bold transition-all border border-slate-200 dark:border-navy-700"
          >
            <Search className="w-3.5 h-3.5 text-coral-500" />
            <span className="hidden sm:inline">Search...</span>
            <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-navy-900 text-slate-400 dark:text-slate-400 border border-slate-200 dark:border-navy-700 rounded shadow-xs">
              Ctrl K
            </kbd>
          </button>

          {/* Timeframe Selector */}
          <div className="relative">
            <select
              value={dateRange}
              onChange={(e) => {
                setDateRange(e.target.value);
                showToast(`Filter updated: ${e.target.selectedOptions[0].text}`, 'info');
              }}
              className="appearance-none pl-7 pr-6 py-1.5 bg-slate-100 dark:bg-navy-800 hover:bg-slate-200/80 dark:hover:bg-navy-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-navy-700 rounded-xl text-xs font-bold focus:outline-none cursor-pointer"
            >
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
              <option value="1y">This Year (2026)</option>
            </select>
            <CalendarIcon className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2.5 pointer-events-none" />
            <ChevronDown className="w-3 h-3 text-slate-400 absolute right-2 top-3 pointer-events-none" />
          </div>

          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors border border-slate-200 dark:border-navy-700"
            title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-600" />
            )}
          </button>

          {/* User Profile */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              className="flex items-center gap-2.5 p-1 sm:px-2 sm:py-1 rounded-xl hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
            >
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                alt="Admin Avatar"
                className="w-8 h-8 rounded-full object-cover ring-2 ring-coral-500/80"
              />
              <div className="hidden sm:flex flex-col text-left">
                <span className="text-xs font-extrabold text-slate-900 dark:text-white leading-tight">Admin</span>
                <span className="text-[10px] text-slate-400 font-semibold">VoyageX Inc.</span>
              </div>
              <ChevronDown className="hidden sm:block w-3.5 h-3.5 text-slate-400" />
            </button>

            {showProfileDropdown && (
              <div className="absolute right-0 mt-2 w-52 bg-white dark:bg-navy-800 border border-slate-200 dark:border-navy-700 rounded-2xl shadow-2xl z-50 p-1.5 space-y-1">
                <div className="p-2.5 border-b border-slate-100 dark:border-navy-700 mb-1">
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Admin Account</p>
                  <p className="text-[11px] text-slate-400 font-medium">admin@voyagex.com</p>
                </div>

                <button
                  onClick={() => {
                    setShowProfileDropdown(false);
                    showToast('Account settings opened', 'info');
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-navy-700 rounded-xl transition-colors"
                >
                  <User className="w-4 h-4 text-coral-500" /> Account Settings
                </button>

                <button
                  onClick={() => {
                    setShowProfileDropdown(false);
                    setActivePage('reports');
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-navy-700 rounded-xl transition-colors"
                >
                  <Settings className="w-4 h-4 text-emerald-500" /> Reports & Export
                </button>

                <div className="pt-1 border-t border-slate-100 dark:border-navy-700">
                  <button
                    onClick={() => {
                      setShowProfileDropdown(false);
                      showToast('Logged out of admin session', 'warning');
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition-colors"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

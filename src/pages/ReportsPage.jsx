import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Play, CheckCircle2, TrendingUp, Users, MapPin, ShoppingBag } from 'lucide-react';
import { exportToCSV } from '../utils/csvExporter';
import { useDashboard } from '../context/DashboardContext';
import { topDestinations } from '../data/destinationsData';
import { monthlyMetricsData } from '../data/dashboardData';

export const ReportsPage = () => {
  const { bookings, customers, showToast } = useDashboard();
  const [reportType, setReportType] = useState('revenue');
  const [selectedFormat, setSelectedFormat] = useState('csv');
  const [timeRange, setTimeRange] = useState('30d');

  const reportCategories = [
    { id: 'revenue', title: 'Revenue Report', icon: TrendingUp, desc: 'Gross booking revenue, yields, and regional financial trends' },
    { id: 'booking', title: 'Booking Report', icon: ShoppingBag, desc: 'Complete reservation records, status codes, and booking velocity' },
    { id: 'customer', title: 'Customer Report', icon: Users, desc: 'Customer lifetime values, tier distribution, and retention rates' },
    { id: 'destination', title: 'Destination Report', icon: MapPin, desc: 'Top destination performance, ratings, and market expansion growth' },
  ];

  const getReportData = () => {
    switch (reportType) {
      case 'revenue':
        return monthlyMetricsData;
      case 'booking':
        return bookings;
      case 'customer':
        return customers;
      case 'destination':
        return topDestinations;
      default:
        return monthlyMetricsData;
    }
  };

  const handleGenerate = () => {
    showToast(`Generated updated ${reportType.toUpperCase()} report preview!`, 'success');
  };

  const handleDownload = () => {
    const data = getReportData();
    exportToCSV(data, `voyagex-${reportType}-report.csv`);
    showToast(`Downloaded ${reportType.toUpperCase()} CSV report to disk.`, 'success');
  };

  const activeData = getReportData();

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Analytics & Reports Generator
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-semibold mt-1">
            Configure custom export parameters and generate audit-ready SaaS reports
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleGenerate}
            className="flex items-center gap-2 px-4 py-2.5 bg-slate-100 dark:bg-navy-800 hover:bg-slate-200 dark:hover:bg-navy-700 text-slate-900 dark:text-white rounded-xl text-xs font-black transition-all border border-slate-300 dark:border-navy-700 shadow-xs"
          >
            <Play className="w-4 h-4 text-coral-500 fill-coral-500 stroke-[2.5]" /> Generate Report
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-5 py-2.5 bg-coral-500 hover:bg-coral-600 text-white rounded-xl text-xs font-black transition-all shadow-md shadow-coral-500/30 active:scale-95"
          >
            <Download className="w-4 h-4 stroke-[2.5]" /> Download CSV
          </button>
        </div>
      </div>

      {/* Select Report Category Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {reportCategories.map((cat) => {
          const Icon = cat.icon;
          const isSelected = reportType === cat.id;
          return (
            <div
              key={cat.id}
              onClick={() => setReportType(cat.id)}
              className={`p-6 rounded-3xl cursor-pointer transition-all duration-200 border flex flex-col justify-between ${
                isSelected
                  ? 'bg-white dark:bg-navy-900 border-coral-500 dark:border-coral-500 shadow-card-hover ring-2 ring-coral-500/30'
                  : 'bg-white/80 dark:bg-navy-900/80 border-slate-300 dark:border-navy-700 hover:bg-white dark:hover:bg-navy-900'
              }`}
            >
              <div className="space-y-3">
                <div className={`p-3 rounded-2xl w-fit ${isSelected ? 'bg-coral-500 text-white shadow-md' : 'bg-slate-100 dark:bg-navy-800 text-slate-700 dark:text-slate-200'}`}>
                  <Icon className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <h4 className="font-black text-slate-900 dark:text-white text-base">{cat.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 font-bold mt-1 leading-relaxed">{cat.desc}</p>
                </div>
              </div>
              {isSelected && (
                <div className="mt-4 flex items-center gap-1.5 text-xs font-black text-coral-500 dark:text-coral-400">
                  <CheckCircle2 className="w-4 h-4 stroke-[2.5]" /> Active Category
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Config Panel */}
      <div className="bg-white dark:bg-navy-900 p-6 rounded-3xl border border-slate-300 dark:border-navy-700 shadow-sm space-y-4">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-200">Report Parameters</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-black text-slate-700 dark:text-slate-300 mb-1">Time Horizon</label>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-100 dark:bg-navy-800 border border-slate-300 dark:border-navy-700 rounded-xl text-xs font-black text-slate-900 dark:text-white"
            >
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days (Current Month)</option>
              <option value="90d">Last Quarter (Q2 2026)</option>
              <option value="1y">Full Year 2026</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-black text-slate-700 dark:text-slate-300 mb-1">Export Format</label>
            <select
              value={selectedFormat}
              onChange={(e) => setSelectedFormat(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-100 dark:bg-navy-800 border border-slate-300 dark:border-navy-700 rounded-xl text-xs font-black text-slate-900 dark:text-white"
            >
              <option value="csv">Standard CSV (.csv)</option>
              <option value="json">Structured JSON (.json)</option>
              <option value="excel">Excel XML (.xlsx)</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={handleGenerate}
              className="w-full py-2.5 bg-coral-500 hover:bg-coral-600 text-white rounded-xl text-xs font-black transition-all shadow-md shadow-coral-500/20"
            >
              Apply Config & Preview
            </button>
          </div>
        </div>
      </div>

      {/* Live Data Preview Table */}
      <div className="bg-white dark:bg-navy-900 rounded-3xl border border-slate-300 dark:border-navy-700 shadow-sm overflow-hidden p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
              Report Data Preview — {reportType.toUpperCase()}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 font-semibold">
              Showing first 5 sample rows ready for export
            </p>
          </div>
          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 dark:bg-navy-800 hover:bg-coral-500 hover:text-white text-slate-900 dark:text-white rounded-xl text-xs font-black transition-colors border border-slate-300 dark:border-navy-700"
          >
            <Download className="w-3.5 h-3.5 stroke-[2.5]" /> Download Full Dataset
          </button>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-300 dark:border-navy-700">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 dark:bg-navy-800 text-slate-800 dark:text-slate-200 text-xs font-black uppercase tracking-wider border-b border-slate-300 dark:border-navy-700">
                {activeData.length > 0 &&
                  Object.keys(activeData[0]).slice(0, 6).map((key) => (
                    <th key={key} className="py-3.5 px-4 capitalize">
                      {key.replace(/([A-Z])/g, ' $1')}
                    </th>
                  ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-navy-800 text-xs font-bold">
              {activeData.slice(0, 5).map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-100/80 dark:hover:bg-navy-800/60">
                  {Object.values(row).slice(0, 6).map((val, colIdx) => (
                    <td key={colIdx} className="py-3.5 px-4 text-slate-900 dark:text-white">
                      {typeof val === 'object' ? JSON.stringify(val) : String(val)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

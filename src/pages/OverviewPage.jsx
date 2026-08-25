import React from 'react';
import { HeroWelcome } from '../components/dashboard/HeroWelcome';
import { RevenueOverview } from '../components/dashboard/RevenueOverview';
import { BookingPerformance } from '../components/dashboard/BookingPerformance';
import { RecentBookingsTable } from '../components/dashboard/RecentBookingsTable';
import { RevenueByRegion } from '../components/dashboard/RevenueByRegion';
import { QuickActions } from '../components/dashboard/QuickActions';

export const OverviewPage = () => {
  return (
    <div className="space-y-6 pb-10">
      {/* Overview KPIs & Actions */}
      <HeroWelcome />

      {/* Revenue Analytics Chart */}
      <RevenueOverview />

      {/* Booking Velocity & Status Distribution */}
      <BookingPerformance />

      {/* Recent Bookings Ledger & Revenue By Region */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentBookingsTable />
        </div>
        <div className="lg:col-span-1">
          <RevenueByRegion />
        </div>
      </div>

      {/* Operational Actions */}
      <QuickActions />
    </div>
  );
};

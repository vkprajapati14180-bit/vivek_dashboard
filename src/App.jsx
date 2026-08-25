import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { DashboardProvider, useDashboard } from './context/DashboardContext';
import { Layout } from './components/layout/Layout';
import { OverviewPage } from './pages/OverviewPage';
import { BookingsPage } from './pages/BookingsPage';
import { RevenuePage } from './pages/RevenuePage';
import { ReportsPage } from './pages/ReportsPage';

const PageRenderer = () => {
  const { activePage } = useDashboard();

  switch (activePage) {
    case 'overview':
      return <OverviewPage />;
    case 'bookings':
      return <BookingsPage />;
    case 'revenue':
      return <RevenuePage />;
    case 'reports':
      return <ReportsPage />;
    default:
      return <OverviewPage />;
  }
};

export function App() {
  return (
    <ThemeProvider>
      <DashboardProvider>
        <Layout>
          <PageRenderer />
        </Layout>
      </DashboardProvider>
    </ThemeProvider>
  );
}

export default App;

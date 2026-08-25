// Master dashboard dataset for VoyageX Analytics

export const overviewKpis = [
  {
    id: 'bookings',
    title: 'Total Bookings',
    value: '12,846',
    numericValue: 12846,
    change: '+18.6%',
    isPositive: true,
    period: 'vs last month',
    iconName: 'ShoppingBag',
    color: 'from-orange-500 to-amber-500',
    sparklineData: [40, 55, 48, 65, 72, 85, 92],
  },
  {
    id: 'revenue',
    title: 'Total Revenue',
    value: '₹48.6L',
    numericValue: 4860000,
    change: '+12.4%',
    isPositive: true,
    period: 'vs last month',
    iconName: 'TrendingUp',
    color: 'from-emerald-500 to-teal-500',
    sparklineData: [18, 22, 26, 31, 39, 44, 48.6],
  },
  {
    id: 'customers',
    title: 'Active Customers',
    value: '8,429',
    numericValue: 8429,
    change: '+9.8%',
    isPositive: true,
    period: 'vs last month',
    iconName: 'Users',
    color: 'from-blue-500 to-indigo-500',
    sparklineData: [50, 58, 62, 69, 74, 80, 84.2],
  },
  {
    id: 'avg_booking',
    title: 'Average Booking Value',
    value: '₹3,782',
    numericValue: 3782,
    change: '+6.2%',
    isPositive: true,
    period: 'vs last month',
    iconName: 'CreditCard',
    color: 'from-purple-500 to-pink-500',
    sparklineData: [3200, 3350, 3420, 3580, 3620, 3700, 3782],
  },
];

export const monthlyMetricsData = [
  { month: 'Jan', revenue: 18, bookings: 4200, customers: 2800 },
  { month: 'Feb', revenue: 22, bookings: 5100, customers: 3400 },
  { month: 'Mar', revenue: 26, bookings: 6300, customers: 4100 },
  { month: 'Apr', revenue: 31, bookings: 7800, customers: 5300 },
  { month: 'May', revenue: 39, bookings: 9500, customers: 6800 },
  { month: 'Jun', revenue: 48, bookings: 12846, customers: 8429 },
  { month: 'Jul', revenue: 52, bookings: 13400, customers: 8900 },
  { month: 'Aug', revenue: 58, bookings: 14200, customers: 9600 },
  { month: 'Sep', revenue: 54, bookings: 13800, customers: 9200 },
  { month: 'Oct', revenue: 62, bookings: 15600, customers: 10400 },
  { month: 'Nov', revenue: 70, bookings: 17200, customers: 11800 },
  { month: 'Dec', revenue: 84, bookings: 19800, customers: 13500 },
];

export const bookingTrendsData = [
  { month: 'Jan', Confirmed: 3100, Cancelled: 420, Pending: 680 },
  { month: 'Feb', Confirmed: 3800, Cancelled: 490, Pending: 810 },
  { month: 'Mar', Confirmed: 4600, Cancelled: 550, Pending: 1150 },
  { month: 'Apr', Confirmed: 5800, Cancelled: 640, Pending: 1360 },
  { month: 'May', Confirmed: 7100, Cancelled: 820, Pending: 1580 },
  { month: 'Jun', Confirmed: 9249, Cancelled: 1027, Pending: 2055 },
];

export const bookingStatusDistribution = [
  { name: 'Confirmed', value: 72, count: 9249, color: '#10B981' },
  { name: 'Pending', value: 16, count: 2055, color: '#F59E0B' },
  { name: 'Cancelled', value: 8, count: 1027, color: '#EF4444' },
  { name: 'Refunded', value: 4, count: 515, color: '#6366F1' },
];

export const customerGrowthData = [
  { month: 'Jan', New: 1200, Returning: 2400 },
  { month: 'Feb', New: 1450, Returning: 2800 },
  { month: 'Mar', New: 1680, Returning: 3300 },
  { month: 'Apr', New: 1920, Returning: 4100 },
  { month: 'May', New: 2200, Returning: 4900 },
  { month: 'Jun', New: 2486, Returning: 5943 },
];

export const regionalRevenueData = [
  { region: 'Asia', revenue: '₹22.4L', bookingPercentage: 46, growth: '+24%', color: 'from-orange-500 to-amber-500' },
  { region: 'Europe', revenue: '₹14.2L', bookingPercentage: 29, growth: '+18%', color: 'from-blue-500 to-indigo-500' },
  { region: 'Middle East', revenue: '₹6.8L', bookingPercentage: 14, growth: '+15%', color: 'from-emerald-500 to-teal-500' },
  { region: 'North America', revenue: '₹3.6L', bookingPercentage: 7, growth: '+8%', color: 'from-purple-500 to-pink-500' },
  { region: 'Other', revenue: '₹1.6L', bookingPercentage: 4, growth: '+5%', color: 'from-slate-400 to-slate-600' },
];

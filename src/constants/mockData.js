// Mock Data — Smart Admin Dashboard


export const mockUsers = [
  { id: 1, name: 'Alex Morgan', email: 'alex.morgan@nexus.io', role: 'Admin', status: 'Active', createdAt: '2024-01-15' },
  { id: 2, name: 'Sarah Chen', email: 'sarah.chen@nexus.io', role: 'Manager', status: 'Active', createdAt: '2024-02-03' },
  { id: 3, name: 'James Wilson', email: 'james.w@nexus.io', role: 'Editor', status: 'Active', createdAt: '2024-02-18' },
  { id: 4, name: 'Priya Patel', email: 'priya.p@nexus.io', role: 'Viewer', status: 'Inactive', createdAt: '2024-03-07' },
  { id: 5, name: 'Marcus Lee', email: 'marcus.l@nexus.io', role: 'Manager', status: 'Active', createdAt: '2024-03-22' },
  { id: 6, name: 'Emma Davis', email: 'emma.d@nexus.io', role: 'Editor', status: 'Pending', createdAt: '2024-04-01' },
  { id: 7, name: 'Ryan Torres', email: 'ryan.t@nexus.io', role: 'Viewer', status: 'Active', createdAt: '2024-04-15' },
  { id: 8, name: 'Aria Johnson', email: 'aria.j@nexus.io', role: 'Editor', status: 'Active', createdAt: '2024-04-28' },
];

export const mockResources = [
  { id: 1, title: 'MacBook Pro M3', category: 'Hardware', quantity: 12, status: 'Available', lastUpdated: '2024-04-20' },
  { id: 2, title: 'Adobe Creative Suite', category: 'Software', quantity: 25, status: 'Available', lastUpdated: '2024-04-18' },
  { id: 3, title: 'Conference Room A', category: 'Facility', quantity: 1, status: 'In Use', lastUpdated: '2024-04-29' },
  { id: 4, title: 'Ergonomic Chairs', category: 'Furniture', quantity: 3, status: 'Low Stock', lastUpdated: '2024-04-25' },
  { id: 5, title: 'Dell Monitors 4K', category: 'Hardware', quantity: 8, status: 'Available', lastUpdated: '2024-04-22' },
  { id: 6, title: 'Slack Premium', category: 'Software', quantity: 50, status: 'Available', lastUpdated: '2024-04-17' },
  { id: 7, title: 'Meeting Room B', category: 'Facility', quantity: 1, status: 'Available', lastUpdated: '2024-04-29' },
  { id: 8, title: 'Standing Desks', category: 'Furniture', quantity: 2, status: 'Low Stock', lastUpdated: '2024-04-24' },
  { id: 9, title: 'iPhone 15 Pro', category: 'Hardware', quantity: 5, status: 'Available', lastUpdated: '2024-04-21' },
  { id: 10, title: 'Figma Teams', category: 'Software', quantity: 15, status: 'Available', lastUpdated: '2024-04-16' },
];

export const mockDashboardMetrics = {
  totalUsers: 248,
  resourcesManaged: 134,
  pendingRequests: 17,
  activeTasks: 42,
  userGrowth: 12.5,
  resourceGrowth: 8.3,
  requestGrowth: -3.2,
  taskGrowth: 5.7,
};

export const mockUserGrowthData = [
  { month: 'Nov', users: 180, resources: 95 },
  { month: 'Dec', users: 195, resources: 102 },
  { month: 'Jan', users: 210, resources: 108 },
  { month: 'Feb', users: 220, resources: 115 },
  { month: 'Mar', users: 235, resources: 125 },
  { month: 'Apr', users: 248, resources: 134 },
];

export const mockActivityData = [
  { day: 'Mon', actions: 42 },
  { day: 'Tue', actions: 65 },
  { day: 'Wed', actions: 58 },
  { day: 'Thu', actions: 80 },
  { day: 'Fri', actions: 73 },
  { day: 'Sat', actions: 28 },
  { day: 'Sun', actions: 15 },
];

export const mockResourceDistribution = [
  { name: 'Hardware', value: 38, color: '#6366f1' },
  { name: 'Software', value: 32, color: '#06b6d4' },
  { name: 'Facility', value: 18, color: '#10b981' },
  { name: 'Furniture', value: 12, color: '#f59e0b' },
];

export const mockRecentActivity = [
  { id: 1, user: 'Alex Morgan', action: 'Created user account', target: 'Aria Johnson', time: '2 min ago', type: 'create' },
  { id: 2, user: 'Sarah Chen', action: 'Updated resource', target: 'MacBook Pro M3', time: '15 min ago', type: 'update' },
  { id: 3, user: 'Admin', action: 'Approved request', target: 'Conference Room A', time: '1 hr ago', type: 'approve' },
  { id: 4, user: 'James Wilson', action: 'Deleted resource', target: 'Old Projector', time: '2 hr ago', type: 'delete' },
  { id: 5, user: 'Priya Patel', action: 'Status changed', target: 'Standing Desks → Low Stock', time: '3 hr ago', type: 'update' },
  { id: 6, user: 'Marcus Lee', action: 'New user invited', target: 'Ryan Torres', time: '5 hr ago', type: 'create' },
];

export const USER_ROLES = ['Admin', 'Manager', 'Editor', 'Viewer'];
export const USER_STATUSES = ['Active', 'Inactive', 'Pending'];
export const RESOURCE_CATEGORIES = ['Hardware', 'Software', 'Facility', 'Furniture', 'Other'];
export const RESOURCE_STATUSES = ['Available', 'In Use', 'Low Stock', 'Unavailable'];

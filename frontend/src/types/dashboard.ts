export interface DashboardStats {
  totalUsers: number;
  totalItems: number;
  totalRevenue: number;
  growthPercentage: number;
}

export interface RecentActivity {
  id: string;
  user: string;
  action: string;
  timestamp: string;
  type: 'create' | 'update' | 'delete';
}
import { mockDashboardStats, mockRecentActivity } from '@/data/mockData';
import { api } from '@/lib/api';
import { mockApiDelay } from '@/lib/utils';
import type { DashboardStats, RecentActivity } from '@/types/dashboard';

export const dashboardService = {
  getStats: async (): Promise<DashboardStats> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
      console.log('--- MOCK API: getStats ---');
      await mockApiDelay();
      return mockDashboardStats;
    }
    const response = await api.get('/dashboard/stats');
    return response.data;
  },

  getRecentActivity: async (): Promise<RecentActivity[]> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
      console.log('--- MOCK API: getRecentActivity ---');
      await mockApiDelay();
      return mockRecentActivity;
    }
    const response = await api.get('/dashboard/activity');
    return response.data;
  },
};
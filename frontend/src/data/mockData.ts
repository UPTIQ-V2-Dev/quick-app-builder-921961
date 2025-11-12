import type { PaginatedResponse } from '@/types/api';
import type { AuthResponse, User } from '@/types/user';
import type { DashboardStats, RecentActivity } from '@/types/dashboard';

export const mockUser: User = {
    id: 1,
    email: 'user@example.com',
    name: 'John Doe',
    role: 'USER',
    isEmailVerified: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
};

export const mockAdminUser: User = {
    id: 2,
    email: 'admin@example.com',
    name: 'Jane Smith',
    role: 'ADMIN',
    isEmailVerified: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
};

export const mockUsers: User[] = [mockUser, mockAdminUser];

export const mockAuthResponse: AuthResponse = {
    user: mockUser,
    tokens: {
        access: {
            token: 'mock-access-token',
            expires: new Date(Date.now() + 15 * 60 * 1000).toISOString()
        },
        refresh: {
            token: 'mock-refresh-token',
            expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
        }
    }
};

export const mockPaginatedUsers: PaginatedResponse<User> = {
    results: mockUsers,
    page: 1,
    limit: 10,
    totalPages: 1,
    totalResults: 2
};

export const mockDashboardStats: DashboardStats = {
    totalUsers: 1234,
    totalItems: 567,
    totalRevenue: 89012,
    growthPercentage: 12.5,
};

export const mockRecentActivity: RecentActivity[] = [
    {
        id: '1',
        user: 'John Doe',
        action: 'Created new item "Widget A"',
        timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
        type: 'create',
    },
    {
        id: '2',
        user: 'Jane Smith',
        action: 'Updated user profile',
        timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        type: 'update',
    },
    {
        id: '3',
        user: 'Bob Wilson',
        action: 'Deleted item "Old Widget"',
        timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        type: 'delete',
    },
    {
        id: '4',
        user: 'Alice Brown',
        action: 'Created new user account',
        timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
        type: 'create',
    },
];

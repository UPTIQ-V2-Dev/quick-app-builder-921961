import { useDashboard } from '@/hooks/useDashboard';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { Users, Package, DollarSign, Activity } from 'lucide-react';

export const DashboardPage = () => {
  const { stats, activity, isLoading, error } = useDashboard();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-500">Failed to load dashboard data</p>
      </div>
    );
  }

  if (!stats || !activity) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's what's happening with your application.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Users"
          value={stats.totalUsers.toLocaleString()}
          description="Active users in your system"
          icon={Users}
          trend={{
            value: stats.growthPercentage,
            isPositive: stats.growthPercentage > 0,
          }}
        />
        <StatsCard
          title="Total Items"
          value={stats.totalItems.toLocaleString()}
          description="Items in your inventory"
          icon={Package}
        />
        <StatsCard
          title="Revenue"
          value={`$${stats.totalRevenue.toLocaleString()}`}
          description="Total revenue generated"
          icon={DollarSign}
          trend={{
            value: 8.2,
            isPositive: true,
          }}
        />
        <StatsCard
          title="Activity"
          value={activity.length}
          description="Recent activities recorded"
          icon={Activity}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <RecentActivity activities={activity} />
        </div>
        <div className="lg:col-span-3">
          <div className="h-full bg-muted/50 rounded-lg border-2 border-dashed border-muted-foreground/25 flex items-center justify-center">
            <p className="text-muted-foreground">Chart placeholder</p>
          </div>
        </div>
      </div>
    </div>
  );
};
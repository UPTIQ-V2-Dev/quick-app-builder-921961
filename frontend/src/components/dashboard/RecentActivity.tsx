import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';
import type { RecentActivity as ActivityType } from '@/types/dashboard';

interface RecentActivityProps {
  activities: ActivityType[];
}

const getActivityBadgeVariant = (type: ActivityType['type']) => {
  switch (type) {
    case 'create':
      return 'default' as const;
    case 'update':
      return 'secondary' as const;
    case 'delete':
      return 'destructive' as const;
    default:
      return 'outline' as const;
  }
};

export const RecentActivity = ({ activities }: RecentActivityProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest actions in your application</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Badge variant={getActivityBadgeVariant(activity.type)}>
                  {activity.type}
                </Badge>
                <div>
                  <p className="text-sm font-medium">{activity.user}</p>
                  <p className="text-xs text-muted-foreground">{activity.action}</p>
                </div>
              </div>
              <div className="text-xs text-muted-foreground">
                {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
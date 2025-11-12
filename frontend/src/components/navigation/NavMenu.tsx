import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { LayoutDashboard, Package, Settings, User } from 'lucide-react';
import type { NavItem } from '@/types/navigation';

const navItems: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    id: 'items',
    label: 'Items',
    href: '/items',
    icon: Package,
  },
  {
    id: 'profile',
    label: 'Profile',
    href: '/profile',
    icon: User,
  },
  {
    id: 'settings',
    label: 'Settings',
    href: '/settings',
    icon: Settings,
  },
];

export const NavMenu = () => {
  const location = useLocation();

  return (
    <nav className="flex-1 px-4">
      <div className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.href || 
                          (item.href !== '/dashboard' && location.pathname.startsWith(item.href));
          
          return (
            <Button
              key={item.id}
              variant={isActive ? 'secondary' : 'ghost'}
              className={cn(
                'w-full justify-start gap-3',
                isActive && 'bg-secondary'
              )}
              asChild
            >
              <Link to={item.href}>
                <Icon size={18} />
                {item.label}
              </Link>
            </Button>
          );
        })}
      </div>
    </nav>
  );
};
import { Home, Calendar, MessageSquare, CreditCard, User, Settings } from 'lucide-react';
import { useNavigate, useRouterState } from '@tanstack/react-router';
import { useGetCallerUserProfile, useIsCallerAdmin } from '../../hooks/useQueries';
import { cn } from '@/lib/utils';

export default function BottomTabs() {
  const navigate = useNavigate();
  const { data: userProfile } = useGetCallerUserProfile();
  const { data: isAdmin } = useIsCallerAdmin();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const isClient = userProfile?.role === 'Client';
  const isDiarista = userProfile?.role === 'Diarista';

  const tabs = [
    ...(isClient ? [{
      icon: Home,
      label: 'Browse',
      path: '/browse',
    }] : []),
    ...(isDiarista ? [{
      icon: User,
      label: 'Profile',
      path: '/profile/edit',
    }] : []),
    {
      icon: Calendar,
      label: 'Bookings',
      path: '/bookings',
    },
    {
      icon: MessageSquare,
      label: 'Messages',
      path: '/messages',
    },
    {
      icon: CreditCard,
      label: 'Billing',
      path: '/subscription',
    },
    ...(isAdmin ? [{
      icon: Settings,
      label: 'Admin',
      path: '/admin',
    }] : []),
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-background md:hidden">
      <div className="flex items-center justify-around px-2 py-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentPath === tab.path || currentPath.startsWith(tab.path + '/');
          
          return (
            <button
              key={tab.path}
              onClick={() => navigate({ to: tab.path })}
              className={cn(
                'flex flex-col items-center gap-1 rounded-lg px-3 py-2 text-xs transition-colors',
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

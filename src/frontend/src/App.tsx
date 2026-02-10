import { createRouter, RouterProvider, createRoute, createRootRoute, Outlet } from '@tanstack/react-router';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile } from './hooks/useQueries';
import AppLayout from './components/layout/AppLayout';
import LoginPage from './pages/LoginPage';
import Onboarding from './pages/Onboarding';
import Profile from './pages/Profile';
import BrowseDiaristas from './pages/Client/BrowseDiaristas';
import DiaristaPublicProfile from './pages/Diarista/PublicProfile';
import DiaristaEditProfile from './pages/Diarista/EditProfile';
import RequestBooking from './pages/Client/RequestBooking';
import BookingsList from './pages/Bookings/List';
import BookingDetail from './pages/Bookings/Detail';
import MessagesList from './pages/Messages/List';
import MessageThread from './pages/Messages/Thread';
import Notifications from './pages/Notifications';
import Subscription from './pages/Subscription';
import AdminDashboard from './pages/Admin/Dashboard';
import AdminUsers from './pages/Admin/Users';
import AdminDiaristas from './pages/Admin/Diaristas';
import AdminReports from './pages/Admin/Reports';
import { ThemeProvider } from 'next-themes';

function RootComponent() {
  const { identity, isInitializing } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();

  if (isInitializing || (identity && profileLoading)) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!identity) {
    return <LoginPage />;
  }

  if (isFetched && !userProfile) {
    return <Onboarding />;
  }

  return (
    <AppLayout>
      <Outlet />
    </AppLayout>
  );
}

function IndexComponent() {
  const { data: userProfile } = useGetCallerUserProfile();
  
  if (userProfile?.role === 'Client') {
    window.location.hash = '/browse';
  } else if (userProfile?.role === 'Diarista') {
    window.location.hash = '/bookings';
  }
  
  return null;
}

const rootRoute = createRootRoute({
  component: RootComponent,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: IndexComponent,
});

const browseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/browse',
  component: BrowseDiaristas,
});

const diaristaProfileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/diarista/$id',
  component: DiaristaPublicProfile,
});

const editProfileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/profile/edit',
  component: DiaristaEditProfile,
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/profile',
  component: Profile,
});

const requestBookingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/request-booking/$diaristaId',
  component: RequestBooking,
});

const bookingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/bookings',
  component: BookingsList,
});

const bookingDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/bookings/$id',
  component: BookingDetail,
});

const messagesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/messages',
  component: MessagesList,
});

const messageThreadRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/messages/$bookingId',
  component: MessageThread,
});

const notificationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/notifications',
  component: Notifications,
});

const subscriptionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/subscription',
  component: Subscription,
});

const adminDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: AdminDashboard,
});

const adminUsersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/users',
  component: AdminUsers,
});

const adminDiaristasRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/diaristas',
  component: AdminDiaristas,
});

const adminReportsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/reports',
  component: AdminReports,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  browseRoute,
  diaristaProfileRoute,
  editProfileRoute,
  profileRoute,
  requestBookingRoute,
  bookingsRoute,
  bookingDetailRoute,
  messagesRoute,
  messageThreadRoute,
  notificationsRoute,
  subscriptionRoute,
  adminDashboardRoute,
  adminUsersRoute,
  adminDiaristasRoute,
  adminReportsRoute,
]);

const router = createRouter({ routeTree, defaultPreload: 'intent' });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}

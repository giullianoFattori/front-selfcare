import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import AppLayout from '@components/layout/AppLayout';
import DashboardPage from '@pages/DashboardPage';
import BillingPage from '@pages/BillingPage';
import ProfilePage from '@pages/ProfilePage';
import PreferencesPage from '@pages/PreferencesPage';
import NotificationsPage from '@pages/NotificationsPage';
import HelpLegalPage from '@pages/HelpLegalPage';
import SecurityPage from '@pages/SecurityPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />
      },
      {
        path: 'profile',
        element: <ProfilePage />
      },
      {
        path: 'security',
        element: <SecurityPage />
      },
      {
        path: 'billing',
        element: <BillingPage />
      },
      {
        path: 'preferences',
        element: <PreferencesPage />
      },
      {
        path: 'notifications',
        element: <NotificationsPage />
      },
      {
        path: 'help',
        element: <HelpLegalPage />
      }
    ]
  }
]);

const AppRouter = (): JSX.Element => {
  return <RouterProvider router={router} />;
};

export default AppRouter;

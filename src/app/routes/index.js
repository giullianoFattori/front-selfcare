import { jsx as _jsx } from "react/jsx-runtime";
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
        element: _jsx(AppLayout, {}),
        children: [
            {
                index: true,
                element: _jsx(DashboardPage, {})
            },
            {
                path: 'profile',
                element: _jsx(ProfilePage, {})
            },
            {
                path: 'security',
                element: _jsx(SecurityPage, {})
            },
            {
                path: 'billing',
                element: _jsx(BillingPage, {})
            },
            {
                path: 'preferences',
                element: _jsx(PreferencesPage, {})
            },
            {
                path: 'notifications',
                element: _jsx(NotificationsPage, {})
            },
            {
                path: 'help',
                element: _jsx(HelpLegalPage, {})
            }
        ]
    }
]);
const AppRouter = () => {
    return _jsx(RouterProvider, { router: router });
};
export default AppRouter;

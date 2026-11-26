/**
 * Routes — module: dashboards.
 * ----------------------------------------------------------------------------
 * Reference: 001–009, 157. The address bar shows the bare domain, so the
 * dashboard route is `/`; the shell owns sidebar, header and customizer chrome.
 * Customise: add dashboard variants here when a distinct address-bar path is
 * captured. The dashboard is eagerly imported so the long, chart-heavy page
 * does not remain behind the shell's suspense loader during visual capture.
 */
import type { AppRoute } from '@/routes/types';
import DashboardPage from './pages/DashboardPage';

const routes: AppRoute[] = [
  {
    path: '/',
    title: 'Dashboard',
    layout: 'full',
    screenshots: ['001', '002', '003', '004', '005', '006', '007', '008', '009', '157'],
    element: <DashboardPage />,
  },
];

export default routes;

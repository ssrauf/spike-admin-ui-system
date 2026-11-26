/**
 * Routes — module: apex-charts
 * ----------------------------------------------------------------------------
 * Reference: 129–135, 152
 * [measured] Admin-shell chart pages use the exact /charts/* paths shown in
 * the reference address bar. All routes share the ApexCharts page renderer.
 * Customise: add a route here and map its chart key in pages/ApexChartsPage.tsx.
 */
import type { AppRoute } from '@/routes/types';
import { lazyPage } from '@/routes/lazyPage';

const routes: AppRoute[] = [
  {
    path: '/charts/line',
    title: 'Line Chart',
    layout: 'full',
    screenshots: ['129'],
    element: lazyPage(() => import('./pages/ApexChartsPage')),
  },
  {
    path: '/charts/gradient',
    title: 'Gradient Chart',
    layout: 'full',
    screenshots: ['130'],
    element: lazyPage(() => import('./pages/ApexChartsPage')),
  },
  {
    path: '/charts/area',
    title: 'Area Chart',
    layout: 'full',
    screenshots: ['131'],
    element: lazyPage(() => import('./pages/ApexChartsPage')),
  },
  {
    path: '/charts/candlestick',
    title: 'Candlestick Chart',
    layout: 'full',
    screenshots: ['132'],
    element: lazyPage(() => import('./pages/ApexChartsPage')),
  },
  {
    path: '/charts/column',
    title: 'Column Chart',
    layout: 'full',
    screenshots: ['133'],
    element: lazyPage(() => import('./pages/ApexChartsPage')),
  },
  {
    path: '/charts/doughnut',
    title: 'Doughtnut Chart',
    layout: 'full',
    screenshots: ['134'],
    element: lazyPage(() => import('./pages/ApexChartsPage')),
  },
  {
    path: '/charts/radialbar',
    title: 'Radialbar Chart',
    layout: 'full',
    screenshots: ['135', '152'],
    element: lazyPage(() => import('./pages/ApexChartsPage')),
  },
];

export default routes;

/**
 * Routes — module: invoice (Invoice app + Roll Base Access).
 * ----------------------------------------------------------------------------
 * Reference screenshots: 012, 013, 014, 015, 016, 042, 043, 044, 045.
 * All routes use the existing full admin shell; route paths are copied from the
 * reference address bars. Customise: add a route here and a matching page file.
 */
import type { AppRoute } from '@/routes/types';
import { lazyPage } from '@/routes/lazyPage';

const routes: AppRoute[] = [
  {
    path: '/apps/invoice/list',
    title: 'Invoice List',
    layout: 'full',
    screenshots: ['012', '042'],
    element: lazyPage(() => import('./pages/InvoiceListPage')),
  },
  {
    path: '/apps/invoice/detail/:id',
    title: 'Invoice Detail',
    layout: 'full',
    screenshots: ['013', '043'],
    element: lazyPage(() => import('./pages/InvoiceDetailPage')),
  },
  {
    path: '/apps/invoice/create',
    title: 'Create Invoice',
    layout: 'full',
    screenshots: ['014', '044'],
    element: lazyPage(() => import('./pages/InvoiceCreatePage')),
  },
  {
    path: '/apps/invoice/edit/:id',
    title: 'Edit Invoice',
    layout: 'full',
    screenshots: ['015'],
    element: lazyPage(() => import('./pages/InvoiceEditPage')),
  },
  {
    path: '/theme-pages/casl',
    title: 'Rollbase Access',
    layout: 'full',
    screenshots: ['016', '045'],
    element: lazyPage(() => import('./pages/RollbaseAccessPage')),
  },
];

export default routes;

/**
 * Routes — module: tables
 * ----------------------------------------------------------------------------
 * Reference: 073–083. Each path mirrors the address bar in its reference shot.
 * Customise: add table demos here only when a new page has its own route.
 */
import type { AppRoute } from '@/routes/types';
import { lazyPage } from '@/routes/lazyPage';

const routes: AppRoute[] = [
  { path: '/tables/basic', title: 'Basic Table', layout: 'full', screenshots: ['073', '074', '075'], element: lazyPage(() => import('./pages/BasicPage')) },
  { path: '/tables/collapsible', title: 'Collapsible Table', layout: 'full', screenshots: ['076', '077'], element: lazyPage(() => import('./pages/CollapsiblePage')) },
  { path: '/tables/enhanced', title: 'Enhanced Table', layout: 'full', screenshots: ['078', '079'], element: lazyPage(() => import('./pages/EnhancedPage')) },
  { path: '/tables/fixed-header', title: 'Fixed Header Table', layout: 'full', screenshots: ['080'], element: lazyPage(() => import('./pages/FixedHeaderPage')) },
  { path: '/tables/pagination', title: 'Pagination Table', layout: 'full', screenshots: ['081'], element: lazyPage(() => import('./pages/PaginationPage')) },
  { path: '/tables/search', title: 'Search Table', layout: 'full', screenshots: ['082', '083'], element: lazyPage(() => import('./pages/SearchPage')) },
];

export default routes;

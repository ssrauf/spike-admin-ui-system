/**
 * Routes — module: react-tables (TanStack examples).
 * ----------------------------------------------------------------------------
 * Reference: 084–095. Every address bar path is registered as an admin-shell
 * page. Add a new table example here and create its page wrapper under pages/.
 */
import type { AppRoute } from '@/routes/types';
import { lazyPage } from '@/routes/lazyPage';

const routes: AppRoute[] = [
  { path: '/react-tables/dense', title: 'Dense Table', layout: 'full', screenshots: ['084'], element: lazyPage(() => import('./pages/DensePage')) },
  { path: '/react-tables/filter', title: 'Filter Table', layout: 'full', screenshots: ['085', '086'], element: lazyPage(() => import('./pages/FilterPage')) },
  { path: '/react-tables/row-selection', title: 'Row Selection Table', layout: 'full', screenshots: ['087'], element: lazyPage(() => import('./pages/RowSelectionPage')) },
  { path: '/react-tables/pagination', title: 'Pagination Table', layout: 'full', screenshots: ['088'], element: lazyPage(() => import('./pages/PaginationPage')) },
  { path: '/react-tables/sorting', title: 'Sorting Table', layout: 'full', screenshots: ['089'], element: lazyPage(() => import('./pages/SortingPage')) },
  { path: '/react-tables/column-visibility', title: 'Column Visibility Table', layout: 'full', screenshots: ['090'], element: lazyPage(() => import('./pages/ColumnVisibilityPage')) },
  { path: '/react-tables/drag-n-drop', title: 'Drag & Drop Table', layout: 'full', screenshots: ['091'], element: lazyPage(() => import('./pages/DragDropPage')) },
  { path: '/react-tables/editable', title: 'Editable Table', layout: 'full', screenshots: ['092'], element: lazyPage(() => import('./pages/EditablePage')) },
  { path: '/react-tables/empty', title: 'Empty Table', layout: 'full', screenshots: ['093'], element: lazyPage(() => import('./pages/EmptyPage')) },
  { path: '/react-tables/expanding', title: 'Expanding Table', layout: 'full', screenshots: ['094'], element: lazyPage(() => import('./pages/ExpandingPage')) },
  { path: '/react-tables/sticky', title: 'Sticky Table', layout: 'full', screenshots: ['095'], element: lazyPage(() => import('./pages/StickyPage')) },
];

export default routes;

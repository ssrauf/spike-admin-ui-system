/**
 * Routes — module: mui-trees.
 * ----------------------------------------------------------------------------
 * Reference: 105, 106, 107, 108, 109, 110.
 * [measured] All screens use the full admin shell and the SimpleTreeView
 * breadcrumb title. Paths are copied from the reference address bars.
 * Customise: add route metadata here only when a new TreeView specimen is
 * added to the sidebar and module page set.
 */
import type { AppRoute } from '@/routes/types';
import { lazyPage } from '@/routes/lazyPage';

const routes: AppRoute[] = [
  {
    path: '/mui-trees/simpletree/simpletree-items',
    title: 'SimpleTreeView',
    layout: 'full',
    screenshots: ['105'],
    element: lazyPage(() => import('./pages/SimpleTreeItemsPage')),
  },
  {
    path: '/mui-trees/simpletree/simpletree-selection',
    title: 'SimpleTreeView',
    layout: 'full',
    screenshots: ['106'],
    element: lazyPage(() => import('./pages/SimpleTreeSelectionPage')),
  },
  {
    path: '/mui-trees/simpletree/simpletree-expansion',
    title: 'SimpleTreeView',
    layout: 'full',
    screenshots: ['107', '108'],
    element: lazyPage(() => import('./pages/SimpleTreeExpansionPage')),
  },
  {
    path: '/mui-trees/simpletree/simpletree-customization',
    title: 'SimpleTreeView',
    layout: 'full',
    screenshots: ['109'],
    element: lazyPage(() => import('./pages/SimpleTreeCustomizationPage')),
  },
  {
    path: '/mui-trees/simpletree/simpletree-focus',
    title: 'SimpleTreeView',
    layout: 'full',
    screenshots: ['110'],
    element: lazyPage(() => import('./pages/SimpleTreeFocusPage')),
  },
];

export default routes;

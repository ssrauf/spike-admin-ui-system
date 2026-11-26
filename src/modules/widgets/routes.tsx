/**
 * Routes — module: widgets.
 * ----------------------------------------------------------------------------
 * Reference: 048–055
 * [measured] all pages use the existing full admin shell; route paths are copied
 * exactly from the captured address bars.
 * Customise: edit screenshot arrays only when reference coverage changes.
 */
import type { AppRoute } from '@/routes/types';
import { lazyPage } from '@/routes/lazyPage';

const routes: AppRoute[] = [
  { path: '/widgets/cards', title: 'Cards', layout: 'full', screenshots: ['048', '049', '050', '051'], element: lazyPage(() => import('./pages/CardsPage')) },
  { path: '/widgets/banners', title: 'Banner', layout: 'full', screenshots: ['052', '053'], element: lazyPage(() => import('./pages/BannersPage')) },
  { path: '/widgets/charts', title: 'Charts', layout: 'full', screenshots: ['054', '055'], element: lazyPage(() => import('./pages/ChartsPage')) },
];

export default routes;

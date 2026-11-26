/**
 * Routes — module: ui-components-a.
 * -----------------------------------------------------------------------------
 * Reference screenshots: 111–120
 * Exact address-bar paths are the seven entries below. All use the existing
 * admin shell; page-specific behaviour lives in pages and shared demo cards.
 */
import type { AppRoute } from '@/routes/types';
import { lazyPage } from '@/routes/lazyPage';

const routes: AppRoute[] = [
  { path: '/ui-components/alert', title: 'Alert', layout: 'full', screenshots: ['111', '112', '113'], element: lazyPage(() => import('./pages/AlertPage')) },
  { path: '/ui-components/accordion', title: 'Accordion', layout: 'full', screenshots: ['114'], element: lazyPage(() => import('./pages/AccordionPage')) },
  { path: '/ui-components/avatar', title: 'Avatar', layout: 'full', screenshots: ['115'], element: lazyPage(() => import('./pages/AvatarPage')) },
  { path: '/ui-components/chip', title: 'Chip', layout: 'full', screenshots: ['116', '117'], element: lazyPage(() => import('./pages/ChipPage')) },
  { path: '/ui-components/dialog', title: 'Dialog', layout: 'full', screenshots: ['118'], element: lazyPage(() => import('./pages/DialogPage')) },
  { path: '/ui-components/list', title: 'List', layout: 'full', screenshots: ['119'], element: lazyPage(() => import('./pages/ListPage')) },
  { path: '/ui-components/popover', title: 'Popover', layout: 'full', screenshots: ['120'], element: lazyPage(() => import('./pages/PopoverPage')) },
];

export default routes;

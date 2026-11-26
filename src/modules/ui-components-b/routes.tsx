/**
 * Routes — module: ui-components-b.
 * ----------------------------------------------------------------------------
 * Reference: 121–128. All five pages use the existing admin shell (`full`).
 * To add another specimen, create a page under pages/ and add one AppRoute here.
 */
import type { AppRoute } from '@/routes/types';
import RatingPage from './pages/RatingPage';
import TabsPage from './pages/TabsPage';
import TooltipPage from './pages/TooltipPage';
import TransferListPage from './pages/TransferListPage';
import TypographyPage from './pages/TypographyPage';

const routes: AppRoute[] = [
  { path: '/ui-components/rating', title: 'Rating', layout: 'full', screenshots: ['121'], element: <RatingPage /> },
  { path: '/ui-components/tabs', title: 'Tabs', layout: 'full', screenshots: ['122', '123'], element: <TabsPage /> },
  { path: '/ui-components/tooltip', title: 'Tooltip', layout: 'full', screenshots: ['124'], element: <TooltipPage /> },
  { path: '/ui-components/transfer-list', title: 'Transfer List', layout: 'full', screenshots: ['125'], element: <TransferListPage /> },
  { path: '/ui-components/typography', title: 'Typography', layout: 'full', screenshots: ['126', '127', '128'], element: <TypographyPage /> },
];

export default routes;

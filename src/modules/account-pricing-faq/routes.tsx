/**
 * Routes — module: account-pricing-faq.
 * -----------------------------------------------------------------------------
 * Reference: 017–022, 046–047. Paths copied from the reference address bars.
 * Customise: add additional settings states here only when they receive a
 * distinct URL; account tabs intentionally share /theme-pages/account-settings.
 */
import type { AppRoute } from '@/routes/types';
import { lazyPage } from '@/routes/lazyPage';

const routes: AppRoute[] = [
  {
    path: '/theme-pages/pricing',
    title: 'Pricing',
    layout: 'full',
    screenshots: ['017'],
    element: lazyPage(() => import('./pages/PricingPage')),
  },
  {
    path: '/theme-pages/account-settings',
    title: 'Account Setting',
    layout: 'full',
    screenshots: ['018', '019', '020', '021', '046', '047'],
    element: lazyPage(() => import('./pages/AccountSettingsPage')),
  },
  {
    path: '/theme-pages/faq',
    title: 'FAQ',
    layout: 'full',
    screenshots: ['022'],
    element: lazyPage(() => import('./pages/FaqPage')),
  },
];

export default routes;

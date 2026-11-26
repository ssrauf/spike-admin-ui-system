/**
 * Routes — module: extras.
 * ----------------------------------------------------------------------------
 * Components that are NOT part of the Spike reference screenshots: extra, reusable
 * building blocks added by this repository (so `screenshots` is empty and there is no
 * sidebar menu entry; open the URLs directly).
 *
 *   /extras/theme-reveal-toggle   Animated light/dark mode switch (ThemeRevealToggle)
 *
 * To add another extra: create a page under pages/, add one AppRoute below, and
 * document the component in docs/COMPONENTS.md ("Extra components").
 */
import type { AppRoute } from '@/routes/types';
import { lazyPage } from '@/routes/lazyPage';

const routes: AppRoute[] = [
  { path: '/extras/theme-reveal-toggle', title: 'Theme Reveal Toggle', layout: 'full', screenshots: [], element: lazyPage(() => import('./pages/ThemeRevealTogglePage')) },
];

export default routes;

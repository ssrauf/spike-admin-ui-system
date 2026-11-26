/**
 * Routes — module: materialm  (hand-ported from the open-source Materialm Nuxt template).
 * ----------------------------------------------------------------------------
 * A SECOND, self-contained design system living next to Spike. Everything under /materialm/* uses
 * layout 'none' (no Spike header/sidebar/customizer) and wraps itself in its own chrome:
 *   - admin pages → <MaterialmLayout> (sidebar + header + rounded page panel)
 *   - auth pages  → <AuthLayout>      (gradient, centred card)
 *
 *   /materialm/dashboard            Dashboard (KPI cards, Sales Profit, Popular Products, Earning Reports, Blog)
 *   /materialm/ui/alerts            Alerts (basic, filled, closable)
 *   /materialm/ui/buttons           Buttons (6 groups)
 *   /materialm/ui/cards             Cards (6 demos)
 *   /materialm/ui/tables            Tables (general, dark, fixed header)
 *   /materialm/pages/icons          Icons (Tabler iframe)
 *   /materialm/pages/sample-page    Sample page
 *   /materialm/utilities/shadow     Shadow (25 elevations)
 *   /materialm/utilities/typography Typography
 *   /materialm/auth/login           Login
 *   /materialm/auth/register        Register
 *
 * Source of truth for the original: vendor/materialm-nuxtjs-free (unmodified). Licence note:
 * vendor/materialm-nuxtjs-free/ATTRIBUTION.md. Screenshots: reference/materialm/.
 */
import type { ReactNode } from 'react';
import type { AppRoute } from '@/routes/types';
import { lazyPage } from '@/routes/lazyPage';
import MaterialmLayout, { AuthLayout } from './layout/MaterialmLayout';

const admin = (node: ReactNode) => <MaterialmLayout>{node}</MaterialmLayout>;
const auth = (node: ReactNode) => <AuthLayout>{node}</AuthLayout>;

const routes: AppRoute[] = [
  { path: '/materialm/dashboard', title: 'Materialm — Dashboard', layout: 'none', screenshots: [], element: admin(lazyPage(() => import('./pages/Dashboard'))) },
  { path: '/materialm/ui/alerts', title: 'Materialm — Alerts', layout: 'none', screenshots: [], element: admin(lazyPage(() => import('./pages/Alerts'))) },
  { path: '/materialm/ui/buttons', title: 'Materialm — Buttons', layout: 'none', screenshots: [], element: admin(lazyPage(() => import('./pages/Buttons'))) },
  { path: '/materialm/ui/cards', title: 'Materialm — Cards', layout: 'none', screenshots: [], element: admin(lazyPage(() => import('./pages/Cards'))) },
  { path: '/materialm/ui/tables', title: 'Materialm — Tables', layout: 'none', screenshots: [], element: admin(lazyPage(() => import('./pages/Tables'))) },
  { path: '/materialm/pages/icons', title: 'Materialm — Icons', layout: 'none', screenshots: [], element: admin(lazyPage(() => import('./pages/Icons'))) },
  { path: '/materialm/pages/sample-page', title: 'Materialm — Sample Page', layout: 'none', screenshots: [], element: admin(lazyPage(() => import('./pages/SamplePage'))) },
  { path: '/materialm/utilities/shadow', title: 'Materialm — Shadow', layout: 'none', screenshots: [], element: admin(lazyPage(() => import('./pages/Shadow'))) },
  { path: '/materialm/utilities/typography', title: 'Materialm — Typography', layout: 'none', screenshots: [], element: admin(lazyPage(() => import('./pages/Typography'))) },
  { path: '/materialm/auth/login', title: 'Materialm — Login', layout: 'none', screenshots: [], element: auth(lazyPage(() => import('./pages/Login'))) },
  { path: '/materialm/auth/register', title: 'Materialm — Register', layout: 'none', screenshots: [], element: auth(lazyPage(() => import('./pages/Register'))) },
];

export default routes;

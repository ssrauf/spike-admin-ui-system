/**
 * Routes — module: auth.
 * ----------------------------------------------------------------------------
 * Reference: 136–143. Exact address-bar paths are preserved, including the
 * legacy /l1 alias for the error page. All auth/utility pages use blank layout.
 * Customise: add a route here only when its page is implemented in pages/.
 */
import type { AppRoute } from '@/routes/types';
import { lazyPage } from '@/routes/lazyPage';

const routes: AppRoute[] = [
  { path: '/auth/auth1/login', title: 'Login Page', layout: 'blank', screenshots: ['136'], element: lazyPage(() => import('./pages/LoginAuth1Page')) },
  { path: '/auth/auth2/login', title: 'Login Page', layout: 'blank', screenshots: ['137'], element: lazyPage(() => import('./pages/LoginAuth2Page')) },
  { path: '/auth/auth1/forgot-password', title: 'Forgot Password Page', layout: 'blank', screenshots: ['138'], element: lazyPage(() => import('./pages/ForgotPasswordPage')) },
  { path: '/auth/auth1/two-steps', title: 'Two Steps Page', layout: 'blank', screenshots: ['139'], element: lazyPage(() => import('./pages/TwoStepsAuth1Page')) },
  { path: '/auth/auth2/two-steps', title: 'Two Steps Page', layout: 'blank', screenshots: ['140'], element: lazyPage(() => import('./pages/TwoStepsAuth2Page')) },
  { path: '/auth/error', title: 'Spike Main Demo', layout: 'blank', screenshots: ['141'], element: lazyPage(() => import('./pages/ErrorPage')) },
  { path: '/auth/maintenance', title: 'Spike Main Demo', layout: 'blank', screenshots: ['142'], element: lazyPage(() => import('./pages/MaintenancePage')) },
  { path: '/l1', title: 'Spike Main Demo', layout: 'blank', screenshots: ['143'], element: lazyPage(() => import('./pages/ErrorPage')) },
];

export default routes;

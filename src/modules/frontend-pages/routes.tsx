/**
 * Routes — module: frontend-pages.
 * ----------------------------------------------------------------------------
 * Reference: 153, 154, 155, 156. These are standalone marketing routes, so
 * `layout: 'none'` intentionally bypasses the admin sidebar and header.
 * Customise: add any new frontend path here and keep its page lazy-loaded.
 */
import type { AppRoute } from '@/routes/types';
import { lazyPage } from '@/routes/lazyPage';

const routes: AppRoute[] = [
  {
    path: '/frontend-pages/homepage',
    title: 'Homepage',
    layout: 'none',
    screenshots: [],
    element: lazyPage(() => import('./pages/AboutPage')),
  },
  {
    path: '/frontend-pages/about',
    title: 'About',
    layout: 'none',
    screenshots: ['153'],
    element: lazyPage(() => import('./pages/AboutPage')),
  },
  {
    path: '/frontend-pages/portfolio',
    title: 'Portfolio',
    layout: 'none',
    screenshots: ['154'],
    element: lazyPage(() => import('./pages/PortfolioPage')),
  },
  {
    path: '/frontend-pages/blog',
    title: 'Blog',
    layout: 'none',
    screenshots: [],
    element: lazyPage(() => import('./pages/BlogPage')),
  },
  {
    path: '/frontend-pages/blog/Blog_1',
    title: 'Blog Detail',
    layout: 'none',
    screenshots: ['155', '156'],
    element: lazyPage(() => import('./pages/BlogDetailPage')),
  },
];

export default routes;

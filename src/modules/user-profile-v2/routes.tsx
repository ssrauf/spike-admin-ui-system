/**
 * Routes — Users v2 profile, teams, projects and connections.
 * ----------------------------------------------------------------------------
 * Reference: 030–036. Exact address-bar paths are preserved from the captures.
 * Customise: add route metadata here when another Users v2 tab is introduced.
 */
import type { AppRoute } from '@/routes/types';
import { lazyPage } from '@/routes/lazyPage';

const routes: AppRoute[] = [
  {
    path: '/apps/user-profile2/profile',
    title: 'Profile',
    layout: 'full',
    screenshots: ['030', '031', '032', '033'],
    element: lazyPage(() => import('./pages/ProfilePage')),
  },
  {
    path: '/apps/user-profile2/teams',
    title: 'Teams',
    layout: 'full',
    screenshots: ['034'],
    element: lazyPage(() => import('./pages/TeamsPage')),
  },
  {
    path: '/apps/user-profile2/projects',
    title: 'Projects',
    layout: 'full',
    screenshots: ['035'],
    element: lazyPage(() => import('./pages/ProjectsPage')),
  },
  {
    path: '/apps/user-profile2/connections',
    title: 'Connections',
    layout: 'full',
    screenshots: ['036'],
    element: lazyPage(() => import('./pages/ConnectionsPage')),
  },
];

export default routes;

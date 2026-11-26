/**
 * Routes — module: notes-calendar
 * -------------------------------
 * Notes app + Calendar app.
 * Reference screenshots: 037, 038, 039, 040, 041
 * [measured] Both pages use the full admin shell; calendar view changes are
 *            local interactions on the same /apps/calendar route.
 */
import type { AppRoute } from '@/routes/types';
import { lazyPage } from '@/routes/lazyPage';

const routes: AppRoute[] = [
  {
    path: '/apps/notes',
    title: 'Note app',
    layout: 'full',
    screenshots: ['037'],
    element: lazyPage(() => import('./pages/NotesPage')),
  },
  {
    path: '/apps/calendar',
    title: 'Calendar',
    layout: 'full',
    screenshots: ['038', '039', '040', '041'],
    element: lazyPage(() => import('./pages/CalendarPage')),
  },
];

export default routes;

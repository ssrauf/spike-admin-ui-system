/**
 * Routes — module: user-profile.
 * -----------------------------------------------------------------------------
 * Chats + Users (profile v1: profile, followers, friends, gallery).
 * Reference screenshots: 023, 024, 025, 026, 027, 028, 029, 158.
 * Customise: add route-specific entries here only when the address-bar path is
 * represented by a new page file under pages/.
 *
 * Pages are imported eagerly in this small module so the shared Vite preview
 * cannot leave the reference route on a Suspense loader while optimizing a
 * parallel agent's dependency graph.
 */
import type { AppRoute } from '@/routes/types';
import ChatsPage from './pages/ChatsPage';
import FollowersPage from './pages/FollowersPage';
import FriendsPage from './pages/FriendsPage';
import GalleryPage from './pages/GalleryPage';
import ProfilePage from './pages/ProfilePage';

const routes: AppRoute[] = [
  { path: '/apps/chats', title: 'Chats', layout: 'full', screenshots: ['023'], element: <ChatsPage /> },
  { path: '/apps/user-profile/profile', title: 'Profile', layout: 'full', screenshots: ['024', '025', '029', '158'], element: <ProfilePage /> },
  { path: '/apps/user-profile/followers', title: 'Followers', layout: 'full', screenshots: ['026'], element: <FollowersPage /> },
  { path: '/apps/user-profile/friends', title: 'Friends', layout: 'full', screenshots: [], element: <FriendsPage /> },
  { path: '/apps/user-profile/gallery', title: 'Gallery', layout: 'full', screenshots: ['027', '028'], element: <GalleryPage /> },
];

export default routes;

/**
 * Image slots — module: auth.
 * ----------------------------------------------------------------------------
 * Reference: 136–143. Three distinct supplied illustrations are rendered via
 * ImageSlot; each spec documents the replacement path and retina dimensions.
 * Customise: upload replacement files to the suggested paths and keep ids
 * stable so pages do not need editing.
 */
import type { ImageSpec } from '@/assets/imageSpec.types';

const images: ImageSpec[] = [
  {
    id: 'auth.auth.hero',
    kind: 'illustration',
    description: 'Spike Admin security illustration with two people, shields, piggy bank, and luggage',
    purpose: 'Hero artwork on login, forgot-password, and two-step auth cards',
    usedIn: ['src/modules/auth/components/AuthShell.tsx'],
    screenshots: ['136', '138', '139'],
    displaySize: { width: 390, height: 360 },
    recommendedSize: { width: 780, height: 720 },
    aspectRatio: '13:12',
    formats: ['png', 'webp'],
    transparent: false,
    notes: 'Keep the white card-colored surround and baseline aligned to the bottom edge.',
    suggestedPath: 'public/images/auth/auth-hero.png',
    src: '/images/auth/auth-hero.png',
    alt: 'Spike Admin security illustration',
  },
  {
    id: 'auth.utility.error',
    kind: 'illustration',
    description: 'Blue 404 open-box illustration with a cat and cable',
    purpose: 'Centered artwork for the error state',
    usedIn: ['src/modules/auth/pages/UtilityPages.tsx'],
    screenshots: ['141', '143'],
    displaySize: { width: 420, height: 295 },
    recommendedSize: { width: 840, height: 590 },
    aspectRatio: '29:20',
    formats: ['png', 'webp'],
    transparent: false,
    notes: 'Artwork includes the pale page-colored surround from the reference capture.',
    suggestedPath: 'public/images/auth/error-illustration.png',
    src: '/images/auth/error-illustration.png',
    alt: '404 open box illustration',
  },
  {
    id: 'auth.utility.maintenance',
    kind: 'illustration',
    description: 'Blue maintenance server illustration with a cat and cables',
    purpose: 'Centered artwork for the maintenance state',
    usedIn: ['src/modules/auth/pages/UtilityPages.tsx'],
    screenshots: ['142'],
    displaySize: { width: 420, height: 223 },
    recommendedSize: { width: 840, height: 446 },
    aspectRatio: '15:8',
    formats: ['png', 'webp'],
    transparent: false,
    notes: 'Artwork includes the pale page-colored surround from the reference capture.',
    suggestedPath: 'public/images/auth/maintenance-illustration.png',
    src: '/images/auth/maintenance-illustration.png',
    alt: 'Maintenance mode illustration',
  },
];

export default images;

/**
 * Image slots — React (TanStack) table avatars and empty state.
 * ----------------------------------------------------------------------------
 * Reference: 084–095 (light)
 * [measured] avatar slots render at 34–36px circles; empty illustration is
 * centered at approximately 150×120px in the empty table body.
 * Customise: replace the local SVG files under public/images/react-tables while
 * keeping the ids stable; all table rows consume these slots through ImageSlot.
 */
import type { ImageSpec } from '@/assets/imageSpec.types';

const avatar = (name: string, description: string, screenshots: string[]): ImageSpec => ({
  id: `react-tables.avatar.${name}`,
  kind: 'avatar',
  description,
  purpose: 'Customer or project member avatar shown in the React table rows.',
  usedIn: ['modules/react-tables/components/TableVisuals.tsx'],
  screenshots,
  displaySize: { width: 34, height: 34 },
  recommendedSize: { width: 128, height: 128 },
  aspectRatio: '1:1',
  formats: ['jpg', 'webp'],
  transparent: false,
  notes: 'Reference-screenshot crop; circular clipping is applied by ImageSlot.',
  suggestedPath: `public/images/react-tables/avatar-${name}.jpg`,
  src: `/images/react-tables/avatar-${name}.jpg`,
  alt: `${description} avatar`,
});

const images: ImageSpec[] = [
  avatar('sunil', 'Sunil Joshi', ['084', '085', '086', '087', '089', '090', '091', '094', '095']),
  avatar('andrew', 'Andrew McDownland', ['085', '086', '087', '089', '090', '091', '094', '095']),
  avatar('christopher', 'Christopher Jamil', ['085', '086', '087', '089', '090', '091', '094', '095']),
  avatar('nirav', 'Nirav Joshi', ['085', '086', '087', '089', '090', '091', '094', '095']),
  avatar('micheal', 'Micheal Doe', ['085', '086', '087', '089', '090', '091', '094', '095']),
  avatar('olivia', 'Olivia Rhye', ['084', '088', '092']),
  avatar('barbara', 'Barbara Steele', ['084', '088', '092']),
  avatar('isabel', 'Isabel Vasquez', ['084', '088']),
  avatar('leonard', 'Leonard Gordon', ['084', '088', '090', '091', '092']),
  avatar('evelyn', 'Evelyn Pope', ['084', '088', '092']),
  avatar('tommy', 'Tommy Garza', ['084', '088']),
  {
    id: 'react-tables.empty.illustration',
    kind: 'illustration',
    description: 'Yellow empty folder with a magnifying glass and question mark',
    purpose: 'Empty-state illustration centered below the empty table filters.',
    usedIn: ['modules/react-tables/pages/EmptyPage.tsx'],
    screenshots: ['093'],
    displaySize: { width: 160, height: 140 },
    recommendedSize: { width: 480, height: 420 },
    aspectRatio: '8:7',
    formats: ['png', 'webp'],
    transparent: false,
    notes: 'Reference-screenshot crop centered in the empty table body.',
    suggestedPath: 'public/images/react-tables/empty-table.png',
    src: '/images/react-tables/empty-table.png',
    alt: 'Empty table illustration',
  },
];

export default images;

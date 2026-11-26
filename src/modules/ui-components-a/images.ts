/**
 * Image slots — module: ui-components-a.
 * -----------------------------------------------------------------------------
 * Reference: 115
 * Seven distinct 3D avatar samples appear in the Avatar page. They are declared
 * here once and rendered through ImageSlot; replace the suggested files when
 * final artwork is available.
 */
import type { ImageSpec } from '@/assets/imageSpec.types';

const avatar = (id: string, description: string): ImageSpec => ({
  id,
  kind: 'avatar',
  description,
  purpose: 'Avatar component example demonstrating image, grouping, badges, or sizes.',
  usedIn: ['modules/ui-components-a/pages/AvatarPage.tsx', 'modules/ui-components-a/pages/ChipPage.tsx'],
  screenshots: ['115', '116', '117'],
  displaySize: { width: 40, height: 40 },
  recommendedSize: { width: 160, height: 160 },
  aspectRatio: '1:1',
  formats: ['webp', 'png'],
  transparent: true,
  notes: 'Centered 3D head-and-shoulders character on a soft pastel background; crop as a circle.',
  suggestedPath: `public/images/ui-components-a/${id.split('.').pop()}.png`,
  src: `/images/ui-components-a/${id.split('.').pop()}.png`,
  alt: description,
});

const images: ImageSpec[] = [
  avatar('ui-components-a.avatar.person-1', 'Blonde 3D avatar with lilac background'),
  avatar('ui-components-a.avatar.person-2', 'Bearded 3D avatar with teal background'),
  avatar('ui-components-a.avatar.person-3', 'Young 3D avatar with purple background'),
  avatar('ui-components-a.avatar.person-4', 'Green-shirt 3D avatar'),
  avatar('ui-components-a.avatar.person-5', 'Blue-shirt 3D avatar'),
  avatar('ui-components-a.avatar.person-6', 'Cap-wearing 3D avatar'),
  avatar('ui-components-a.avatar.person-7', 'Young child 3D avatar'),
];

export default images;

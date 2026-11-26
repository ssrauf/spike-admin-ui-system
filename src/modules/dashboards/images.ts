/**
 * Image slots — module: dashboards.
 * ----------------------------------------------------------------------------
 * Reference: 001–009, 157. Each product thumbnail, dashboard illustration and
 * USA map is a replaceable slot; placeholders remain theme-aware until a
 * designer supplies the files under public/images/dashboards/.
 * Customise: set `src` on a spec after uploading the suggested asset; keep the
 * rendered dimensions unchanged for pixel-faithful cards and table rows.
 */
import type { ImageSpec } from '@/assets/imageSpec.types';

const images: ImageSpec[] = [
  {
    id: 'dashboards.welcome.illustration',
    kind: 'illustration',
    description: 'Person with laptop and plants used in the Congratulations Mike card',
    purpose: 'Adds the welcome-card illustration on the dashboard hero panel',
    usedIn: ['modules/dashboards/pages/DashboardPage.tsx'],
    screenshots: ['001', '002', '003', '157'],
    displaySize: { width: 260, height: 170 },
    recommendedSize: { width: 520, height: 340 },
    aspectRatio: '26:17',
    formats: ['webp', 'png'],
    transparent: true,
    notes: 'Transparent cut-out; anchor to the lower-right edge of the welcome panel.',
    suggestedPath: 'public/images/dashboards/welcome-illustration.webp',
    src: '/images/dashboards/welcome-illustration.png',
    alt: 'Person working on a laptop beside leafy plants',
  },
  {
    id: 'dashboards.map.usa',
    kind: 'illustration',
    description: 'Light USA map with four coloured location markers',
    purpose: 'Shows top US locations in the Visit From USA card',
    usedIn: ['modules/dashboards/pages/DashboardPage.tsx'],
    screenshots: ['004', '157'],
    displaySize: { width: 270, height: 175 },
    recommendedSize: { width: 540, height: 350 },
    aspectRatio: '54:35',
    formats: ['svg', 'png'],
    transparent: true,
    notes: 'Keep the map centred with whitespace around the markers.',
    suggestedPath: 'public/images/dashboards/usa-map.svg',
    src: '/images/dashboards/usa-map.png',
    alt: 'Map of the United States with location markers',
  },
  ...([
    ['iphone', 'iPhone 13 Pro Max product thumbnail', 'iPhone 13 Pro Max phone product thumbnail'],
    ['macbook', 'Apple MacBook Pro 13 product thumbnail', 'Apple MacBook Pro product thumbnail'],
    ['playstation', 'PlayStation 5 DualSense product thumbnail', 'PlayStation 5 DualSense controller product thumbnail'],
    ['chair', 'Amazon Basics Mesh chair product thumbnail', 'Amazon Basics office chair product thumbnail'],
    ['sony', 'Sony X85J television product thumbnail', 'Sony television product thumbnail'],
  ] as const).map(([name, description, alt]): ImageSpec => ({
    id: `dashboards.product.${name}`,
    kind: 'product',
    description,
    purpose: 'Product thumbnail in the dashboard products and Latest reviews rows',
    usedIn: ['modules/dashboards/pages/DashboardPage.tsx'],
    screenshots: ['004', '005', '006', '007', '008', '009', '157'],
    displaySize: { width: 48, height: 36 },
    recommendedSize: { width: 96, height: 72 },
    aspectRatio: '4:3',
    formats: ['webp', 'png'],
    transparent: false,
    notes: 'Use object-fit contain on a transparent or very pale thumbnail background.',
    suggestedPath: `public/images/dashboards/${name}.webp`,
    src: `/images/dashboards/${name}.png`,
    alt,
  })),
  ...([
    ['arlene', 'Arlene McCoy customer avatar'],
    ['jerome', 'Jerome Bell customer avatar'],
    ['jacob', 'Jacob Jones customer avatar'],
    ['annette', 'Annette Black customer avatar'],
    ['albert', 'Albert Flores customer avatar'],
  ] as const).map(([name, description]): ImageSpec => ({
    id: `dashboards.avatar.${name}`,
    kind: 'avatar',
    description,
    purpose: 'Customer avatar in the Latest reviews table and purchaser stack',
    usedIn: ['modules/dashboards/pages/DashboardPage.tsx'],
    screenshots: ['001', '002', '003', '005', '006', '007', '008', '009', '157'],
    displaySize: { width: 30, height: 30 },
    recommendedSize: { width: 60, height: 60 },
    aspectRatio: '1:1',
    formats: ['png'],
    transparent: true,
    notes: 'Circle-cropped customer face from the dashboard reference.',
    suggestedPath: `public/images/dashboards/avatar-${name}.png`,
    src: `/images/dashboards/avatar-${name}.png`,
    alt: description,
  })),
];

export default images;

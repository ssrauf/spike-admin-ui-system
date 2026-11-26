/**
 * Image slots — module: materialm.
 * ----------------------------------------------------------------------------
 * Source: the open-source Materialm Nuxt template (WrapPixel). The sample files in
 * public/images/materialm/ are the template's own artwork; replace any of them with
 * brand images by uploading a file to `suggestedPath` (keep the id stable).
 * Reference screenshots: reference/materialm/*.png (these are not part of the 158 Spike shots,
 * so `screenshots` is empty).
 */
import type { ImageSpec } from '@/assets/imageSpec.types';

const photo = (
  id: string,
  description: string,
  purpose: string,
  usedIn: string[],
  display: [number, number],
  recommended: [number, number],
  aspectRatio: string,
  path: string,
  alt: string,
  kind: ImageSpec['kind'] = 'thumbnail',
): ImageSpec => ({
  id,
  kind,
  description,
  purpose,
  usedIn,
  screenshots: [],
  displaySize: { width: display[0], height: display[1] },
  recommendedSize: { width: recommended[0], height: recommended[1] },
  aspectRatio,
  formats: ['jpg', 'webp'],
  transparent: false,
  suggestedPath: `public/images/materialm/${path}`,
  src: `/images/materialm/${path}`,
  alt,
});

const images: ImageSpec[] = [
  // ---- Profile avatars -------------------------------------------------------------
  photo('materialm.profile.user1', 'Square portrait of a person', 'Header profile avatar and author of the first blog card', ['src/modules/materialm/layout/Header.tsx', 'src/modules/materialm/data/dashboardData.ts'], [40, 40], [450, 450], '1:1', 'profile/user-1.jpg', 'User avatar 1', 'avatar'),
  photo('materialm.profile.user2', 'Square portrait of a person', 'Author avatar on the second blog card', ['src/modules/materialm/data/dashboardData.ts'], [40, 40], [450, 450], '1:1', 'profile/user-2.jpg', 'User avatar 2', 'avatar'),
  photo('materialm.profile.user3', 'Square portrait of a person', 'Author avatar on the third blog card', ['src/modules/materialm/data/dashboardData.ts'], [40, 40], [450, 450], '1:1', 'profile/user-3.jpg', 'User avatar 3', 'avatar'),

  // ---- Blog covers -----------------------------------------------------------------
  photo('materialm.blog.cover1', 'Landscape editorial photo (smartphones / technology news)', 'Cover image of blog card 1 (cropped to 250px high, scales 1.09 on hover)', ['src/modules/materialm/data/dashboardData.ts'], [380, 250], [1080, 721], '3:2', 'blog/blog-img1.jpg', 'Blog cover 1', 'banner'),
  photo('materialm.blog.cover2', 'Landscape editorial photo (chip / hardware news)', 'Cover image of blog card 2', ['src/modules/materialm/data/dashboardData.ts'], [380, 250], [1080, 721], '3:2', 'blog/blog-img2.jpg', 'Blog cover 2', 'banner'),
  photo('materialm.blog.cover3', 'Landscape editorial photo (health / world news)', 'Cover image of blog card 3', ['src/modules/materialm/data/dashboardData.ts'], [380, 250], [1080, 721], '3:2', 'blog/blog-img3.jpg', 'Blog cover 3', 'banner'),

  // ---- Popular products --------------------------------------------------------------
  photo('materialm.product.s1', 'Square product photo on light background (phone)', 'Thumbnail in the Popular Products table, row 1', ['src/modules/materialm/data/dashboardData.ts'], [60, 60], [1280, 1280], '1:1', 'products/s1.jpg', 'Product 1', 'product'),
  photo('materialm.product.s2', 'Square product photo on light background (laptop)', 'Thumbnail in the Popular Products table, row 2', ['src/modules/materialm/data/dashboardData.ts'], [60, 60], [1280, 1280], '1:1', 'products/s2.jpg', 'Product 2', 'product'),
  photo('materialm.product.s3', 'Square product photo on light background (game controller)', 'Thumbnail in the Popular Products table, row 3', ['src/modules/materialm/data/dashboardData.ts'], [60, 60], [1280, 1280], '1:1', 'products/s3.jpg', 'Product 3', 'product'),
  photo('materialm.product.s4', 'Square product photo on light background (television)', 'Thumbnail in the Popular Products table, row 5', ['src/modules/materialm/data/dashboardData.ts'], [60, 60], [1280, 1280], '1:1', 'products/s4.jpg', 'Product 4', 'product'),
  photo('materialm.product.s5', 'Square product photo on light background (office chair)', 'Thumbnail in the Popular Products table, row 4', ['src/modules/materialm/data/dashboardData.ts'], [60, 60], [1280, 1280], '1:1', 'products/s5.jpg', 'Product 5', 'product'),

  // ---- Logos and illustrations ------------------------------------------------------
  {
    id: 'materialm.logo',
    kind: 'logo',
    description: 'MaterialM wordmark with the blue "M" mark',
    purpose: 'Sidebar header and the login / register cards',
    usedIn: ['src/modules/materialm/layout/Logo.tsx'],
    screenshots: [],
    displaySize: { width: 152, height: 29 },
    recommendedSize: { width: 456, height: 87 },
    aspectRatio: '152:29',
    formats: ['svg', 'png'],
    transparent: true,
    notes: 'SVG preferred. If you supply a PNG keep a transparent background and export at 3x.',
    suggestedPath: 'public/images/materialm/logos/logo.svg',
    src: '/images/materialm/logos/logo.svg',
    alt: 'MaterialM logo',
  },
  {
    id: 'materialm.upgrade',
    kind: 'illustration',
    description: 'Small rocket / upgrade illustration with soft blue shapes',
    purpose: 'Right side of the "Check Pro Version" box at the bottom of the sidebar',
    usedIn: ['src/modules/materialm/layout/Sidebar.tsx'],
    screenshots: [],
    displaySize: { width: 100, height: 100 },
    recommendedSize: { width: 300, height: 300 },
    aspectRatio: '1:1',
    formats: ['svg', 'png'],
    transparent: true,
    notes: 'Sits on the light-blue (#e5f5ff) promo box, so keep the background transparent.',
    suggestedPath: 'public/images/materialm/backgrounds/upgrade.svg',
    src: '/images/materialm/backgrounds/upgrade.svg',
    alt: 'Upgrade to Pro',
  },
  {
    id: 'materialm.logo.wrappixel',
    kind: 'logo',
    description: 'WrapPixel company logo (white, for dark backgrounds)',
    purpose: 'Promo top bar only (hidden by default — SHOW_PROMO_TOPBAR in config.ts)',
    usedIn: ['src/modules/materialm/layout/PromoTopbar.tsx'],
    screenshots: [],
    displaySize: { width: 148, height: 30 },
    recommendedSize: { width: 444, height: 90 },
    aspectRatio: '148:30',
    formats: ['svg'],
    transparent: true,
    notes: 'Vendor trademark: used only to reproduce the original; remove with the promo bar if you do not want it.',
    suggestedPath: 'public/images/materialm/logos/logo-wrappixel.svg',
    src: '/images/materialm/logos/logo-wrappixel.svg',
    alt: 'WrapPixel',
  },
  {
    id: 'materialm.error',
    kind: 'illustration',
    description: 'Illustrated 404 / error artwork from the template',
    purpose: 'Not used by a current page; kept for a future 404 route',
    usedIn: [],
    screenshots: [],
    displaySize: { width: 450, height: 300 },
    recommendedSize: { width: 900, height: 600 },
    aspectRatio: '3:2',
    formats: ['svg', 'png'],
    transparent: true,
    suggestedPath: 'public/images/materialm/backgrounds/errorimg.svg',
    src: '/images/materialm/backgrounds/errorimg.svg',
    alt: 'Error illustration',
  },
];

export default images;

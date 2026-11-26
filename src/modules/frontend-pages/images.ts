/**
 * Image slots — module: frontend-pages.
 * ----------------------------------------------------------------------------
 * Reference: 154–156. Local crops preserve the reference media composition.
 * Customise: add `src` after uploading a local asset to public/images/frontend-pages/.
 */
import type { ImageSpec } from '@/assets/imageSpec.types';

const images: ImageSpec[] = [
  {
    id: 'frontend-pages.portfolio.matt-ridley', kind: 'thumbnail', description: 'Yellow Matt Ridley book cover', purpose: 'First portfolio gallery image', usedIn: ['modules/frontend-pages/pages/PortfolioPage.tsx'], screenshots: ['154'], displaySize: { width: 375, height: 225 }, recommendedSize: { width: 750, height: 450 }, aspectRatio: '5:3', formats: ['jpg'], transparent: false, src: '/images/frontend-pages/portfolio-matt-ridley.jpg', notes: 'Reference crop keeps the central book title legible.', suggestedPath: 'public/images/frontend-pages/portfolio-matt-ridley.jpg', alt: 'Matt Ridley book cover',
  },
  {
    id: 'frontend-pages.portfolio.psalms', kind: 'thumbnail', description: 'White Psalms book with greenery', purpose: 'Second portfolio gallery image', usedIn: ['modules/frontend-pages/pages/PortfolioPage.tsx'], screenshots: ['154'], displaySize: { width: 375, height: 225 }, recommendedSize: { width: 750, height: 450 }, aspectRatio: '5:3', formats: ['jpg'], transparent: false, src: '/images/frontend-pages/portfolio-psalms.jpg', suggestedPath: 'public/images/frontend-pages/portfolio-psalms.jpg', alt: 'Psalms book with greenery',
  },
  {
    id: 'frontend-pages.portfolio.psychology-money', kind: 'thumbnail', description: 'Psychology of Money book cover', purpose: 'Third portfolio gallery image', usedIn: ['modules/frontend-pages/pages/PortfolioPage.tsx'], screenshots: ['154'], displaySize: { width: 375, height: 225 }, recommendedSize: { width: 750, height: 450 }, aspectRatio: '5:3', formats: ['jpg'], transparent: false, src: '/images/frontend-pages/portfolio-psychology-money.jpg', suggestedPath: 'public/images/frontend-pages/portfolio-psychology-money.jpg', alt: 'Psychology of Money book cover',
  },
  ...(['headphones', 'laptop', 'controller', 'camera', 'watch', 'sneakers', 'plant', 'coffee', 'workspace'] as const).map((name): ImageSpec => ({
    id: `frontend-pages.portfolio.${name}`,
    kind: 'thumbnail',
    description: `${name} portfolio thumbnail`,
    purpose: 'Portfolio gallery image',
    usedIn: ['modules/frontend-pages/pages/PortfolioPage.tsx'],
    screenshots: ['154'],
    displaySize: { width: 375, height: 225 },
    recommendedSize: { width: 750, height: 450 },
    aspectRatio: '5:3',
    formats: ['webp', 'jpg', 'png'],
    transparent: false,
    src: `/images/frontend-pages/portfolio-${name}.jpg`,
    suggestedPath: `public/images/frontend-pages/portfolio-${name}.jpg`,
    alt: `${name} portfolio thumbnail`,
  })),
  {
    id: 'frontend-pages.blog.hero', kind: 'banner', description: 'Dark still-life hero image with a white circular sculpture and flowering branch', purpose: 'Blog detail hero media', usedIn: ['modules/frontend-pages/pages/BlogDetailPage.tsx'], screenshots: ['155', '156'], displaySize: { width: 1170, height: 448 }, recommendedSize: { width: 2340, height: 896 }, aspectRatio: '585:224', formats: ['jpg'], transparent: false, src: '/images/frontend-pages/blog-hero.jpg', notes: 'Reference crop with the sculpture centered slightly right.', suggestedPath: 'public/images/frontend-pages/blog-hero.jpg', alt: 'Dark still-life blog hero image',
  },
  {
    id: 'frontend-pages.blog.author', kind: 'avatar', description: 'Small illustrated article author avatar', purpose: 'Author badge overlapping the blog hero', usedIn: ['modules/frontend-pages/pages/BlogDetailPage.tsx'], screenshots: ['155', '156'], displaySize: { width: 43, height: 43 }, recommendedSize: { width: 86, height: 86 }, aspectRatio: '1:1', formats: ['jpg'], transparent: false, src: '/images/frontend-pages/blog-author.jpg', notes: 'Circular crop with a thin white outline.', suggestedPath: 'public/images/frontend-pages/blog-author.jpg', alt: 'Blog article author',
  },
];

export default images;

/**
 * Gallery data — Portfolio cards visible in reference 154.
 * ----------------------------------------------------------------------------
 * Reference: 154
 * [measured] cards use a 300×180px media area and 16px metadata padding.
 * Customise: replace image ids only after adding matching ImageSpec entries in images.ts.
 */
export interface GalleryItem {
  id: string;
  title: string;
  date: string;
}

export const galleryItems: GalleryItem[] = [
  { id: 'frontend-pages.portfolio.matt-ridley', title: 'Sug zhuilewo no.jpg', date: 'Mon, Nov 16, 2026' },
  { id: 'frontend-pages.portfolio.psalms', title: 'Emvu ewoetete cele.jpg', date: 'Mon, Nov 16, 2026' },
  { id: 'frontend-pages.portfolio.psychology-money', title: 'Rokco ujonic jeceded.jpg', date: 'Mon, Nov 16, 2026' },
  { id: 'frontend-pages.portfolio.headphones', title: 'Headphones.jpg', date: 'Mon, Nov 16, 2026' },
  { id: 'frontend-pages.portfolio.laptop', title: 'Laptop.jpg', date: 'Mon, Nov 16, 2026' },
  { id: 'frontend-pages.portfolio.controller', title: 'Controller.jpg', date: 'Mon, Nov 16, 2026' },
  { id: 'frontend-pages.portfolio.camera', title: 'Camera.jpg', date: 'Mon, Nov 16, 2026' },
  { id: 'frontend-pages.portfolio.watch', title: 'Watch.jpg', date: 'Mon, Nov 16, 2026' },
  { id: 'frontend-pages.portfolio.sneakers', title: 'Sneakers.jpg', date: 'Mon, Nov 16, 2026' },
  { id: 'frontend-pages.portfolio.plant', title: 'Plant.jpg', date: 'Mon, Nov 16, 2026' },
  { id: 'frontend-pages.portfolio.coffee', title: 'Coffee.jpg', date: 'Mon, Nov 16, 2026' },
  { id: 'frontend-pages.portfolio.workspace', title: 'Workspace.jpg', date: 'Mon, Nov 16, 2026' },
];

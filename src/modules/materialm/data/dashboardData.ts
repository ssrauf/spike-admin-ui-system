/**
 * Dashboard sample data — Materialm.
 * ----------------------------------------------------------------------------
 * Ported from vendor/materialm-nuxtjs-free/data/dashboard/dashboardData.ts.
 * Replace the arrays with API data; the components only read these shapes.
 * Image URLs are served from /public/images/materialm (see ../images.ts for sizes and specs).
 */
import type { MMColorName } from '../theme/tokens';
import { MM_IMG } from '../config';

export interface ProductRow {
  img: string;
  name: string;
  payment: string;
  paymentstatus: string;
  /** Progress bar value 0–100. */
  process: number;
  processcolor: MMColorName;
  statuscolor: MMColorName;
  statustext: string;
}

export interface BlogCardItem {
  avatar: string;
  coveravatar: string;
  read: string;
  title: string;
  link: string;
  category: string;
  name: string;
  view: string;
  comments: string;
  time: string;
}

export interface EarningRow {
  /** Full Iconify name (kept as a literal so the icon subset builder finds it). */
  icon: `solar:${string}`;
  title: string;
  subtitle: string;
  color: MMColorName;
  statuscolor: MMColorName;
  statustext: string;
}

export const ProductTableData: ProductRow[] = [
  { img: `${MM_IMG}/products/s1.jpg`, name: 'iPhone 13 pro max-Pacific Blue-128GB storage', payment: '$180', paymentstatus: 'Partially paid', process: 45, processcolor: 'warning', statuscolor: 'secondary', statustext: 'Confirmed' },
  { img: `${MM_IMG}/products/s2.jpg`, name: 'Apple MacBook Pro 13 inch-M1-8/256GB-space', payment: '$120', paymentstatus: 'Full paid', process: 100, processcolor: 'success', statuscolor: 'success', statustext: 'Confirmed' },
  { img: `${MM_IMG}/products/s3.jpg`, name: 'PlayStation 5 DualSense Wireless Controller', payment: '$120', paymentstatus: 'Cancelled', process: 100, processcolor: 'error', statuscolor: 'error', statustext: 'Cancelled' },
  { img: `${MM_IMG}/products/s5.jpg`, name: 'Amazon Basics Mesh, Mid-Back, Swivel Office', payment: '$120', paymentstatus: 'Partially paid', process: 45, processcolor: 'warning', statuscolor: 'secondary', statustext: 'Confirmed' },
  { img: `${MM_IMG}/products/s4.jpg`, name: 'Sony X85J 75 Inch Sony 4K Ultra HD LED Smart', payment: '$120', paymentstatus: 'Full paid', process: 100, processcolor: 'success', statuscolor: 'success', statustext: 'Confirmed' },
];

export const BlogCardData: BlogCardItem[] = [
  { avatar: `${MM_IMG}/profile/user-1.jpg`, coveravatar: `${MM_IMG}/blog/blog-img1.jpg`, read: '2 min Read', title: 'As yen tumbles, gadget-loving Japan goes for secondhand iPhones', link: '/materialm/dashboard', category: 'Social', name: 'Georgeanna Ramero', view: '9,125', comments: '3', time: 'Mon, Dec 19' },
  { avatar: `${MM_IMG}/profile/user-2.jpg`, coveravatar: `${MM_IMG}/blog/blog-img2.jpg`, read: '2 min Read', title: 'Intel loses bid to revive antitrust case against patent foe Fortress', link: '/materialm/dashboard', category: 'Gadget', name: 'Georgeanna Ramero', view: '4,150', comments: '38', time: 'Sun, Dec 18' },
  { avatar: `${MM_IMG}/profile/user-3.jpg`, coveravatar: `${MM_IMG}/blog/blog-img3.jpg`, read: '2 min Read', title: 'COVID outbreak deepens as more lockdowns loom in China', link: '/materialm/dashboard', category: 'Health', name: 'Georgeanna Ramero', view: '9,480', comments: '12', time: 'Sat, Dec 17' },
];

export const EarningReportsData: EarningRow[] = [
  { icon: 'solar:card-line-duotone', title: 'Bank Transfer', subtitle: 'and +1 more', color: 'primary', statuscolor: 'success', statustext: '16.3%' },
  { icon: 'solar:wallet-2-line-duotone', title: 'Net Profit', subtitle: 'and +4 more', color: 'error', statuscolor: 'success', statustext: '12.55%' },
  { icon: 'solar:course-up-line-duotone', title: 'Total Income', subtitle: 'and +4 more', color: 'secondary', statuscolor: 'success', statustext: '12.55%' },
  { icon: 'solar:waterdrops-line-duotone', title: 'Total Expenses', subtitle: 'and +2 more', color: 'info', statuscolor: 'success', statustext: '8.28%' },
  { icon: 'solar:wallet-2-line-duotone', title: 'Net Profit', subtitle: 'and +4 more', color: 'warning', statuscolor: 'success', statustext: '12.55%' },
];

/** Three-dot menu entries (Add / Edit / Delete). Icons are resolved in the components. */
export const TABLE_ACTIONS = ['Add', 'Edit', 'Delete'] as const;

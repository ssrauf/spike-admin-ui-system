/**
 * Table data — exact labels, names, prices, statuses, and dates transcribed from
 * reference screenshots 073–083. Customise rows here without changing layout.
 */

export type Tone = 'success' | 'info' | 'warning' | 'error' | 'secondary';

export interface UserRow {
  name: string;
  role?: string;
  email?: string;
  project: string;
  team: string[];
  status: string;
  tone: Tone;
  budget: string;
  weeks?: number;
}

export const users: UserRow[] = [
  { name: 'Sunil Joshi', role: 'Web Designer', email: 'sunil@gmail.com', project: 'Elite Admin', team: ['S', 'D'], status: 'Active', tone: 'success', budget: '$3.9k', weeks: 11 },
  { name: 'Andrew McDownland', role: 'Project Manager', email: 'andrew@gmail.com', project: 'Real Homes WP Theme', team: ['A', 'X', 'N'], status: 'Pending', tone: 'warning', budget: '$24.5k', weeks: 19 },
  { name: 'Christopher Jamil', role: 'Project Manager', email: 'jamil@gmail.com', project: 'MedicalPro WP Theme', team: ['X'], status: 'Completed', tone: 'info', budget: '$12.8k', weeks: 30 },
  { name: 'Nirav Joshi', role: 'Frontend Engineer', email: 'nirav@gmail.com', project: 'Hosting Press HTML', team: ['Y', 'X'], status: 'Active', tone: 'success', budget: '$2.4k', weeks: 40 },
  { name: 'Micheal Doe', role: 'Content Writer', email: 'micheal@gmail.com', project: 'Helping Hands WP Theme', team: ['S'], status: 'Cancel', tone: 'error', budget: '$9.3k', weeks: 1 },
];

export const extraUsers: UserRow[] = [
  { name: 'Olivia Rhye', project: 'Xtreme admin', team: ['O', 'R'], status: 'active', tone: 'info', budget: '' },
  { name: 'Barbara Steele', project: 'Adminpro admin', team: ['B', 'S', 'A'], status: 'cancel', tone: 'error', budget: '' },
  { name: 'Leonard Gordon', project: 'Monster admin', team: ['L', 'G'], status: 'active', tone: 'info', budget: '' },
  { name: 'Evelyn Pope', project: 'Materialpro admin', team: ['E', 'P', 'M'], status: 'pending', tone: 'success', budget: '' },
  { name: 'Tommy Garza', project: 'Elegant admin', team: ['T', 'G'], status: 'cancel', tone: 'error', budget: '' },
  { name: 'Isabel Vasquez', project: 'Modernize admin', team: ['I', 'V'], status: 'pending', tone: 'success', budget: '' },
];

export const invoiceRows = [
  { invoice: 'INV-3066', status: 'paid', tone: 'info' as Tone, customer: 'Olivia Rhye', email: 'olivia@ui.com', progress: 60 },
  { invoice: 'INV-3067', status: 'cancelled', tone: 'error' as Tone, customer: 'Barbara Steele', email: 'steele@ui.com', progress: 30 },
  { invoice: 'INV-3068', status: 'paid', tone: 'info' as Tone, customer: 'Leonard Gordon', email: 'olivia@ui.com', progress: 45 },
  { invoice: 'INV-3069', status: 'refunded', tone: 'secondary' as Tone, customer: 'Evelyn Pope', email: 'steele@ui.com', progress: 37 },
  { invoice: 'INV-3070', status: 'cancelled', tone: 'error' as Tone, customer: 'Tommy Garza', email: 'olivia@ui.com', progress: 87 },
  { invoice: 'INV-3071', status: 'refunded', tone: 'secondary' as Tone, customer: 'Isabel Vasquez', email: 'steele@ui.com', progress: 32 },
];

export const authorRows = [
  ['Top Authors', 'Successful Fellas', ['Angular', 'PHP'], '4300 Users'],
  ['Popular Authors', 'Most Successful', ['Bootstrap'], '1200 Users'],
  ['New Users', 'Awesome Users', ['Reactjs', 'Angular'], '2000 Users'],
  ['Active Customers', 'Happy Customers', ['Bootstrap'], '1500 Users'],
] as const;

export interface ProductRow {
  id: string;
  name: string;
  image: string;
  customer: string;
  inventory: string;
  price: string;
  items: number;
  category?: string;
}

export const products: ProductRow[] = [
  { id: 'butterscotch', name: 'Good butterscotch ice-cream', image: 'tables.product.butterscotch', customer: 'Sunil Joshi', inventory: 'In Stock', price: '$250', items: 2 },
  { id: 'tomato', name: 'Supreme fresh tomato available', image: 'tables.product.tomato', customer: 'John Deo', inventory: 'Out of Stock', price: '$450', items: 1 },
  { id: 'gucci', name: 'Red color candy from Gucci', image: 'tables.product.gucci', customer: 'Andrew McDownland', inventory: 'Out of Stock', price: '$150', items: 2 },
  { id: 'lamp', name: 'Stylish night lamp for night', image: 'tables.product.lamp', customer: 'Christopher Jamil', inventory: 'In Stock', price: '$550', items: 6 },
];

export const searchProducts = [
  { name: 'Cute Soft Teddybear', category: 'toys', date: 'Mon, Nov 23 2026', status: 'InStock', tone: 'success' as Tone, price: '$285', image: 'tables.search.teddy' },
  { name: 'MacBook Air Pro', category: 'fashionelectronics', date: 'Sun, Nov 22 2026', status: 'Out of Stock', tone: 'error' as Tone, price: '$650', image: 'tables.search.laptop' },
  { name: 'Gaming Console', category: 'electronics', date: 'Sun, Nov 22 2026', status: 'InStock', tone: 'success' as Tone, price: '$25', image: 'tables.search.console' },
  { name: 'Boat Headphone', category: 'electronics', date: 'Fri, Nov 20 2026', status: 'InStock', tone: 'success' as Tone, price: '$50', image: 'tables.search.headphone' },
  { name: 'Toy Dino for Fun', category: 'toys', date: 'Wed, Nov 18 2026', status: 'InStock', tone: 'success' as Tone, price: '$210', image: 'tables.search.dino' },
];

export const orders = [
  ['ORD - 0124080', 'Andrew McDownland', '11', '$457,000', '10 Jun, 2021 04:12:29', 'Completed', 'success'],
  ['ORD - 0124060', 'Andrew McDownland', '11', '$457,000', '10 Jun, 2021 04:12:29', 'Completed', 'success'],
  ['ORD - 0124568', 'Christopher Jamil', '4', '$120,000', '15 Apr, 2021 04:12:50', 'Pending', 'warning'],
  ['ORD - 0124578', 'Christopher Jamil', '4', '$120,000', '15 Apr, 2021 04:12:50', 'Pending', 'warning'],
  ['ORD - 0120146', 'John Deo', '1', '$45,000', '10 Jun, 2021 07:46:00', 'Pending', 'warning'],
] as const;

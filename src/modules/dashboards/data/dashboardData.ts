/**
 * Dashboard mock data — metrics, products and reviews copied from screenshots.
 * ----------------------------------------------------------------------------
 * Reference: 001–009, 157
 * [measured] labels and values are verbatim from the reference dashboard;
 * product/review rows are shared by the products and Latest reviews cards.
 * Customise: edit these constants to change dashboard content without changing
 * layout components.
 */

export interface ProductRow {
  id: string;
  imageSlot: string;
  name: string;
  payment: string;
  paymentLabel: string;
  paymentPercent: number;
  status: 'Confirmed' | 'Pending' | 'Cancelled';
}

export interface ReviewRow {
  id: string;
  imageSlot: string;
  avatarSlot: string;
  product: string;
  customer: string;
  email: string;
  stars: number;
  review: string;
  status: 'Confirmed' | 'Pending';
  date: string;
}

export const productRows: ProductRow[] = [
  { id: 'iphone', imageSlot: 'dashboards.product.iphone', name: 'IPhone 13 pro max–Pacific Blue–128GB–...', payment: '$400/499', paymentLabel: 'Full Paid', paymentPercent: 70, status: 'Confirmed' },
  { id: 'macbook', imageSlot: 'dashboards.product.macbook', name: 'Apple MacBook Pro 13 inch–M1–8/256GB–...', payment: '$220/499', paymentLabel: 'Full Paid', paymentPercent: 35, status: 'Pending' },
  { id: 'playstation', imageSlot: 'dashboards.product.playstation', name: 'PlayStation 5 DualSense Wireless Controller', payment: '$155/499', paymentLabel: 'Cancelled', paymentPercent: 24, status: 'Cancelled' },
  { id: 'chair', imageSlot: 'dashboards.product.chair', name: 'Amazon Basics Mesh, Mid-Back, Swivel Offic...', payment: '$190/499', paymentLabel: 'Partially Paid', paymentPercent: 40, status: 'Pending' },
  { id: 'sony', imageSlot: 'dashboards.product.sony', name: 'Sony X85J 75 Inch Sony 4K Ultra HD LED Smart...', payment: '$136/499', paymentLabel: 'Cancelled', paymentPercent: 68, status: 'Confirmed' },
];

export const reviewRows: ReviewRow[] = [
  { id: 'r1', imageSlot: 'dashboards.product.iphone', avatarSlot: 'dashboards.avatar.arlene', product: 'iPhone 13 pro max–Pacific Blue–128GB...', customer: 'Arlene McCoy', email: 'macoy@arlene.com', stars: 3, review: 'Tifel nanah retzucit viz des fomupiam pe...', status: 'Confirmed', date: 'Nov 16' },
  { id: 'r2', imageSlot: 'dashboards.product.macbook', avatarSlot: 'dashboards.avatar.jerome', product: 'Apple MacBook Pro 13 inch–M1–8/256GB–...', customer: 'Jerome Bell', email: 'belljerome@yahoo.com', stars: 3, review: 'Go inbe hu aw rehug olmovi dijanel ceh...', status: 'Pending', date: 'Nov 14' },
  { id: 'r3', imageSlot: 'dashboards.product.playstation', avatarSlot: 'dashboards.avatar.jacob', product: 'PlayStation 5 DualSense Wireless Controller', customer: 'Jacob Jones', email: 'jones009@hotmail.com', stars: 3, review: 'Safdep kus apo kagpac lasgifon...', status: 'Confirmed', date: 'Nov 16' },
  { id: 'r4', imageSlot: 'dashboards.product.chair', avatarSlot: 'dashboards.avatar.annette', product: 'Amazon Basics Mesh, Mid-Back, Swivel Offic...', customer: 'Annette Black', email: 'blackanne@yahoo.com', stars: 3, review: 'Vudketec wedwevom wagajipe wa ova ba...', status: 'Confirmed', date: 'Nov 20' },
  { id: 'r5', imageSlot: 'dashboards.product.sony', avatarSlot: 'dashboards.avatar.albert', product: 'Sony X85J 75 Inch Sony 4K Ultra HD LED Smart...', customer: 'Albert Flores', email: 'albertflo9@gmail.com', stars: 3, review: 'Gujeknet cavde helazita jaoti apubeg...', status: 'Pending', date: 'Nov 22' },
];

export const usaStates = [
  { name: 'LA', percent: 28, color: 'info' as const },
  { name: 'NY', percent: 21, color: 'primary' as const },
  { name: 'AT', percent: 18, color: 'error' as const },
  { name: 'CA', percent: 12, color: 'warning' as const },
];

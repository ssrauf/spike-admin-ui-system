/**
 * Invoice mock data — rows and form defaults copied from screenshots 012–015, 042–044.
 * ----------------------------------------------------------------------------
 * Customise: edit invoiceRows for list content and defaultInvoice for the detail,
 * create and edit form states. Values intentionally retain the source spelling.
 */

export type InvoiceStatus = 'Shipped' | 'Delivered' | 'Pending';

export interface InvoiceRow {
  id: number;
  billFrom: string;
  billTo: string;
  totalCost: number;
  status: InvoiceStatus;
}

export const invoiceRows: InvoiceRow[] = [
  { id: 101, billFrom: 'PineappleInc.', billTo: 'Redq Inc.', totalCost: 90, status: 'Shipped' },
  { id: 102, billFrom: 'Pineapple.', billTo: 'ME Inc.', totalCost: 90, status: 'Delivered' },
  { id: 103, billFrom: 'Incorporation.', billTo: 'Redwired.', totalCost: 90, status: 'Pending' },
  { id: 104, billFrom: 'PineappleTimes.', billTo: 'RFc.', totalCost: 90, status: 'Shipped' },
  { id: 105, billFrom: 'FortuneCreation', billTo: 'Soft solution.', totalCost: 90, status: 'Delivered' },
  { id: 106, billFrom: 'PineappleTimes.', billTo: 'RFc.', totalCost: 90, status: 'Shipped' },
  { id: 107, billFrom: 'FortuneCreation', billTo: 'Soft solution.', totalCost: 90, status: 'Delivered' },
];

export interface InvoiceItem {
  name: string;
  unitPrice: number;
  units: number;
}

export const defaultInvoice = {
  id: 101,
  date: 'Tuesday, November 24, 2026',
  status: 'Shipped' as InvoiceStatus,
  billFrom: 'PineappleInc.',
  billTo: 'Redq Inc.',
  fromAddress: 'Ganesh glory,Godrej garden city,Ahmedabad.',
  toAddress: 'Godrej garden city,Ahmedabad.',
  fromEmail: 'first@xabz.com',
  toEmail: 'toFirst@agth.com',
  fromPhone: '979796786',
  toPhone: '757575233',
  items: [{ name: 'Courge', unitPrice: 10, units: 9 }] as InvoiceItem[],
};

export const rbacLocations = [
  'New York, 5684 Max Summit',
  'Manhatten York, 5684 Max Summit',
  'Canada street York, 5684 Max Summit',
  'Delhi street, 5684 Max Summit',
  'UP Chawk, 5684 Max Summit',
] as const;

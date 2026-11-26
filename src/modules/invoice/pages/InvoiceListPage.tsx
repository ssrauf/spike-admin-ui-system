/**
 * InvoiceListPage — searchable invoice list with status summary tiles.
 * ----------------------------------------------------------------------------
 * Reference: 012 and 042 (light; 012 has compact sidebar state).
 * [measured] breadcrumb card 70px tall; list card begins 24px below it;
 * four 76px summary tiles sit above the 7-row table.
 * Customise: list rows and tile counts in data/invoiceData.ts.
 */
import { Breadcrumb, PageContainer } from '@/components/shared';
import { InvoiceListCard } from '../components/InvoicePrimitives';

const InvoiceListPage = () => (
  <PageContainer title="Invoice List" description="Invoice list">
    <Breadcrumb title="Invoice List" items={[{ to: '/', title: 'Home' }, { title: 'Invoice List' }]} />
    <InvoiceListCard />
  </PageContainer>
);

export default InvoiceListPage;

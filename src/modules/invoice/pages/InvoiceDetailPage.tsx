/**
 * InvoiceDetailPage — the printable invoice detail card.
 * ----------------------------------------------------------------------------
 * Reference: 013 and 043 (light; same content at two shell sidebar states).
 * [measured] header row 72px, address cards 150px, totals panel 128px.
 * Customise: detail copy and item values in data/invoiceData.ts.
 */
import { Breadcrumb, PageContainer } from '@/components/shared';
import { InvoiceDetailCard } from '../components/InvoicePrimitives';

const InvoiceDetailPage = () => (
  <PageContainer title="Invoice Detail" description="Invoice detail">
    <Breadcrumb title="Invoice Detail" items={[{ to: '/', title: 'Home' }, { title: 'Invoice Details' }]} />
    <InvoiceDetailCard />
  </PageContainer>
);

export default InvoiceDetailPage;

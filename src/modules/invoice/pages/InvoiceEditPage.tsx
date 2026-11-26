/**
 * InvoiceEditPage — populated invoice editing form.
 * ----------------------------------------------------------------------------
 * Reference: 015 (light). [measured] breadcrumb card separates the header from
 * the editor by 24px; existing item is Courge × 10 × 9 = 90.
 * Customise: edit defaults in data/invoiceData.ts and controls in InvoiceEditor.
 */
import { Breadcrumb, PageContainer } from '@/components/shared';
import { InvoiceEditor } from '../components/InvoicePrimitives';

const InvoiceEditPage = () => (
  <PageContainer title="Edit Invoice" description="Edit invoice">
    <Breadcrumb title="Edit Invoice" items={[{ to: '/', title: 'Home' }, { title: 'Invoice Edit' }]} />
    <InvoiceEditor mode="edit" />
  </PageContainer>
);

export default InvoiceEditPage;

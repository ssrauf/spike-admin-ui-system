/**
 * InvoiceCreatePage — blank invoice creation form.
 * ----------------------------------------------------------------------------
 * Reference: 014 and 044 (light; page intentionally has no breadcrumb card in
 * the source capture). [measured] form card begins directly below the header;
 * two-column fields and a 128px pale-blue totals panel.
 * Customise: default form values and line-item behavior in InvoiceEditor.
 */
import { PageContainer } from '@/components/shared';
import { InvoiceEditor } from '../components/InvoicePrimitives';

const InvoiceCreatePage = () => (
  <PageContainer title="Create Invoice" description="Create invoice">
    <InvoiceEditor mode="create" />
  </PageContainer>
);

export default InvoiceCreatePage;

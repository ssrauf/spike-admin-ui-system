/**
 * RollbaseAccessPage — CASL permission role demo.
 * ----------------------------------------------------------------------------
 * Reference: 016 and 045 (light; compact and expanded sidebar states).
 * [measured] breadcrumb card is 70px tall; permission card title row 46px;
 * role pills, pale-blue capability band, and five address permission rows.
 * Customise: role/location data in data/invoiceData.ts.
 */
import { Breadcrumb, PageContainer } from '@/components/shared';
import { RbacAccessCard } from '../components/InvoicePrimitives';

const RollbaseAccessPage = () => (
  <PageContainer title="Rollbase Access" description="Rollbase access permissions">
    <Breadcrumb title="Rollbase Access" items={[{ to: '/', title: 'Home' }, { title: 'CASL' }]} />
    <RbacAccessCard />
  </PageContainer>
);

export default RollbaseAccessPage;

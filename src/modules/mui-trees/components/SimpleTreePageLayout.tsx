/**
 * SimpleTreePageLayout — admin-shell content frame used by every tree route.
 * ----------------------------------------------------------------------------
 * Reference: 105–110.
 * [measured] The breadcrumb is the standard 68–70px white title card with a
 * 30px bottom rhythm; demo cards are separated by 20px. Customise title or
 * description here if the MUI X section gains another specimen family.
 */
import { Stack } from '@mui/material';
import { Breadcrumb, PageContainer } from '@/components/shared';

export default function SimpleTreePageLayout({ children }: { children: React.ReactNode }) {
  return (
    <PageContainer title="SimpleTreeView" description="MUI SimpleTreeView examples">
      <Breadcrumb title="SimpleTreeView" items={[{ to: '/', title: 'Home' }, { title: 'SimpleTreeView' }]} />
      <Stack spacing={2}>{children}</Stack>
    </PageContainer>
  );
}

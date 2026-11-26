/**
 * ChartPageLayout — shared admin page wrapper for MUI X chart demos.
 * ----------------------------------------------------------------------------
 * Reference: 010, 096-104
 * [measured] title breadcrumb card ~68px tall, 30px bottom gap; demo grid gap 20px.
 * Customise: page-level spacing belongs here; chart values belong in data/chartData.ts.
 */
import { Box, type SxProps, type Theme } from '@mui/material';
import { Breadcrumb, PageContainer } from '@/components/shared';
import type { ReactNode } from 'react';

interface ChartPageLayoutProps {
  title: string;
  breadcrumbTitle: string;
  children: ReactNode;
  sx?: SxProps<Theme>;
  hideBreadcrumb?: boolean;
}

export default function ChartPageLayout({ title, breadcrumbTitle, children, sx, hideBreadcrumb = false }: ChartPageLayoutProps) {
  return (
    <PageContainer title={title} description={`${title} examples`}>
      {!hideBreadcrumb && <Breadcrumb title={title} items={[{ to: '/', title: 'Home' }, { title: breadcrumbTitle }]} />}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' }, gap: 2.5, ...sx }}>
        {children}
      </Box>
    </PageContainer>
  );
}

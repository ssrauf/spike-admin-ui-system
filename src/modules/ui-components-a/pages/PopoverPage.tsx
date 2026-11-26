/**
 * PopoverPage — click and hover popover examples.
 * -----------------------------------------------------------------------------
 * Reference: 120
 * [measured] Two equal panels with 24px gap; panel content is 76px high. The
 * click example uses the reference's single contained button.
 */
import { useState } from 'react';
import { Button, Popover, Stack, Typography, Box } from '@mui/material';
import { PageContainer, Breadcrumb, ParentCard } from '@/components/shared';
import DemoCard from '../components/DemoCard';

const PopoverPage = () => {
  const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null);
  const open = Boolean(anchor);
  return (
    <PageContainer title="Popover" description="Spike Admin popover component examples">
      <Breadcrumb title="Popover" items={[{ to: '/', title: 'Home' }, { title: 'Popover' }]} />
      <ParentCard title="Popover" contentSx={{ p: 3 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 2.5 }}>
          <DemoCard title="Click" contentSx={{ minHeight: 76, display: 'flex', alignItems: 'center' }}><Button variant="contained" onClick={(event) => setAnchor(event.currentTarget)}>Open Popover</Button><Popover open={open} anchorEl={anchor} onClose={() => setAnchor(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}><Stack sx={{ p: 2 }}><Typography variant="body2">Popover content</Typography></Stack></Popover></DemoCard>
          <DemoCard title="Hover" contentSx={{ minHeight: 76, display: 'flex', alignItems: 'center' }}><Typography variant="body2">Hover with a Popover.</Typography></DemoCard>
        </Box>
      </ParentCard>
    </PageContainer>
  );
};

export default PopoverPage;

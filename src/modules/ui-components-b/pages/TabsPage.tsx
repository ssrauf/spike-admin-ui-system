/**
 * TabsPage — tab placement, icon and orientation specimens.
 * ----------------------------------------------------------------------------
 * Reference: 122 (top), 123 (scrolled lower state)
 * [measured] two-column grid, 16px gap, 204px specimen cards, with the
 * vertical example at the end. DemoTabs owns the active-tab interaction.
 */
import { Box, Tab, Tabs, Typography } from '@mui/material';
import { useState } from 'react';
import { Breadcrumb, PageContainer, ParentCard } from '@/components/shared';
import { SolarIcon } from '@/icons';
import DemoCard from '../components/DemoCard';

const items = ['Item One', 'Item Two', 'Item Three'];
const icons = ['solar:phone-line-duotone', 'solar:heart-line-duotone', 'solar:user-line-duotone'] as const;

function DemoTabs({ mode = 'text', position = 'top' }: { mode?: 'text' | 'icon' | 'label'; position?: 'top' | 'bottom' | 'left' | 'right' }) {
  const [active, setActive] = useState(0);
  const vertical = position === 'left' || position === 'right';
  return (
    <Box sx={{ display: 'flex', flexDirection: vertical ? 'row' : 'column', minHeight: 101 }}>
      <Tabs
        value={active}
        onChange={(_, next: number) => setActive(next)}
        orientation={vertical ? 'vertical' : 'horizontal'}
        variant={vertical ? 'standard' : 'standard'}
        sx={{
          order: position === 'bottom' || position === 'right' ? 2 : 0,
          minHeight: vertical ? 100 : 48,
          '& .MuiTabs-flexContainer': { flexDirection: vertical ? 'column' : 'row' },
          '& .MuiTab-root': { minWidth: mode === 'icon' ? 72 : 76, minHeight: vertical ? 48 : 48, px: 1.5, py: 0.5, fontSize: '0.75rem' },
          '& .MuiTabs-indicator': { bgcolor: 'primary.main' },
        }}
      >
        {items.map((label, index) => (
          <Tab
            key={label}
            label={mode === 'icon' ? undefined : label}
            icon={mode === 'text' ? undefined : <SolarIcon icon={icons[index]} size={16} />}
            iconPosition={mode === 'label' && position === 'bottom' ? 'bottom' : 'top'}
            sx={{ color: index === active ? 'primary.main' : index === 2 ? 'text.disabled' : 'text.primary' }}
          />
        ))}
      </Tabs>
      <Box sx={{ order: position === 'bottom' || position === 'right' ? 1 : 0, flex: 1, bgcolor: 'background.default', borderRadius: 3, p: 1.5, mt: vertical ? 0 : 1.5, ml: position === 'right' ? 1.5 : position === 'left' ? 0 : 0, mr: position === 'left' ? 1.5 : 0, minHeight: vertical ? 100 : 56 }}>
        <Typography sx={{ fontSize: '0.75rem' }}>{items[active]}</Typography>
      </Box>
    </Box>
  );
}

export default function TabsPage() {
  return (
    <PageContainer title="Tabs" description="Tabs component examples">
      <Breadcrumb title="Tabs" items={[{ to: '/', title: 'Home' }, { title: 'Tabs' }]} />
      <ParentCard title="Tabs" contentSx={{ p: 3 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' }, gap: 2 }}>
          <DemoCard title="Text"><DemoTabs /></DemoCard>
          <DemoCard title="Icon"><DemoTabs mode="icon" /></DemoCard>
          <DemoCard title="Icon with Label"><DemoTabs mode="label" /></DemoCard>
          <DemoCard title="Icon Bottom"><DemoTabs mode="label" position="bottom" /></DemoCard>
          <DemoCard title="Icon Left"><DemoTabs mode="label" position="left" /></DemoCard>
          <DemoCard title="Icon Right"><DemoTabs mode="label" position="right" /></DemoCard>
          <DemoCard title="Scrollable"><DemoTabs mode="label" /></DemoCard>
          <DemoCard title="Vertical"><DemoTabs mode="label" position="left" /></DemoCard>
        </Box>
      </ParentCard>
    </PageContainer>
  );
}

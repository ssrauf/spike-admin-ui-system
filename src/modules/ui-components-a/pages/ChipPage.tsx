/**
 * ChipPage — filled, outlined, custom-icon, disabled, and size chips.
 * -----------------------------------------------------------------------------
 * Reference: 116 (top), 117 (scrolled)
 * [measured] Chip rows wrap in a 24px-padded demo card; small chips are 22px
 * high and normal chips 32px high. Customise tone order in the data file.
 */
import { useState } from 'react';
import { Box, Chip, Stack } from '@mui/material';
import { IconCheck, IconX } from '@/icons';
import { PageContainer, Breadcrumb, ParentCard } from '@/components/shared';
import DemoCard from '../components/DemoCard';
import { chipLabels } from '../data/uiComponentsData';

const ChipSet = ({ outlined = false }: { outlined?: boolean }) => {
  const tones: Array<'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error'> = ['default', 'default', 'primary', 'primary', 'secondary', 'secondary', 'success', 'success', 'warning', 'warning', 'error', 'error'];
  return <Stack direction="row" flexWrap="wrap" gap={1}>
    {chipLabels.map((label, index) => <Chip key={`${label}-${index}`} label={label} color={tones[index]} variant={outlined ? 'outlined' : 'filled'} onDelete={label.includes('Deletable') ? () => undefined : undefined} avatar={index % 3 === 0 ? <Box component="span" sx={{ width: 20, height: 20, borderRadius: '50%', bgcolor: 'grey.400', display: 'block' }} /> : undefined} />)}
  </Stack>;
};

const ChipPage = () => {
  const [custom, setCustom] = useState(true);
  return (
    <PageContainer title="Chip" description="Spike Admin chip component examples">
      <Breadcrumb title="Chip" items={[{ to: '/', title: 'Home' }, { title: 'Chip' }]} />
      <ParentCard title="Chip" contentSx={{ p: 3 }}>
        <Stack spacing={2.5}>
          <DemoCard title="Filled"><ChipSet /></DemoCard>
          <DemoCard title="Outlined"><ChipSet outlined /></DemoCard>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 2.5 }}>
            <DemoCard title="Custom Icon"><Stack direction="row" spacing={1}><Chip color="primary" label="Custom Icon" icon={<Box component="span" sx={{ fontSize: 12 }}>M</Box>} deleteIcon={<IconCheck size={15} />} onDelete={() => setCustom(!custom)} /><Chip color="secondary" label="Custom Icon" icon={<Box component="span" sx={{ fontSize: 12 }}>S</Box>} deleteIcon={<IconCheck size={15} />} onDelete={() => undefined} /></Stack></DemoCard>
            <DemoCard title="Custom outlined Icon"><Stack direction="row" spacing={1}><Chip variant="outlined" color="primary" label="Custom Icon" icon={<Box component="span" sx={{ fontSize: 12 }}>M</Box>} deleteIcon={<IconCheck size={15} />} onDelete={() => undefined} /><Chip variant="outlined" color="secondary" label="Custom Icon" icon={<Box component="span" sx={{ fontSize: 12 }}>S</Box>} deleteIcon={<IconCheck size={15} />} onDelete={() => undefined} /></Stack></DemoCard>
            <DemoCard title="Disabled"><Stack direction="row" spacing={1}><Chip disabled label="Custom Icon" icon={<Box component="span" sx={{ fontSize: 12 }}>M</Box>} onDelete={() => undefined} deleteIcon={<IconX size={15} />} /><Chip disabled color="primary" label="Custom Icon" icon={<Box component="span" sx={{ fontSize: 12 }}>S</Box>} onDelete={() => undefined} deleteIcon={<IconX size={15} />} /></Stack></DemoCard>
            <DemoCard title="Sizes"><Stack direction="row" spacing={1}><Chip color="primary" size="small" label="Small" /><Chip color="primary" label="Normal" /></Stack></DemoCard>
          </Box>
        </Stack>
      </ParentCard>
    </PageContainer>
  );
};

export default ChipPage;

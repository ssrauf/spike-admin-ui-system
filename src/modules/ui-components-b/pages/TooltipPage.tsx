/**
 * TooltipPage — tooltip width, transition and placement specimens.
 * ----------------------------------------------------------------------------
 * Reference: 124
 * [measured] first two rows are two-column cards; Positions spans the full
 * content width. The buttons intentionally expose native MUI Tooltip behavior.
 */
import { Box, Button, Stack, Tooltip } from '@mui/material';
import { SolarIcon } from '@/icons';
import { Breadcrumb, PageContainer, ParentCard } from '@/components/shared';
import DemoCard from '../components/DemoCard';

const positionLabels = ['Top Start', 'Top', 'Top End', 'Left Start', 'Left', 'Left End', 'Right Start', 'Right', 'Right End', 'Bottom Start', 'Bottom', 'Bottom End'];
const positionColors = ['primary', 'secondary', 'warning', 'success', 'error', 'primary', 'secondary', 'warning', 'success', 'error', 'primary', 'secondary'] as const;

function TooltipButton({ label, placement = 'top', width }: { label: string; placement?: 'top' | 'bottom' | 'left' | 'right'; width?: number }) {
  return <Tooltip title={label} placement={placement} arrow={label === 'Arrow'} slotProps={{ tooltip: { sx: { maxWidth: width } } }}><Button variant="outlined" size="small" sx={{ minWidth: width ? width / 2 : undefined }}>{label}</Button></Tooltip>;
}

export default function TooltipPage() {
  return (
    <PageContainer title="Tooltip" description="Tooltip component examples">
      <Breadcrumb title="Tooltip" items={[{ to: '/', title: 'Home' }, { title: 'Tooltip' }]} />
      <ParentCard title="Tooltip" contentSx={{ p: 3 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' }, gap: 2 }}>
          <DemoCard title="Simple"><Stack direction="row" alignItems="center" justifyContent="center" spacing={2}><SolarIcon icon="solar:trash-bin-minimalistic-line-duotone" size={18} color="text.secondary" /><TooltipButton label="Button" /><SolarIcon icon="solar:trash-bin-minimalistic-line-duotone" size={18} color="error.main" /><Button variant="contained" sx={{ minWidth: 46, minHeight: 46, p: 0, borderRadius: '50%', bgcolor: 'secondary.main' }}>+</Button></Stack></DemoCard>
          <DemoCard title="Arrow"><Stack alignItems="center"><TooltipButton label="+" placement="top" /></Stack></DemoCard>
          <DemoCard title="Variable Width"><Stack direction="row" spacing={1} flexWrap="wrap"><TooltipButton label={"Default Width\n[300px]"} width={300} /><TooltipButton label={"Custom Width\n[500px]"} width={500} /><TooltipButton label={"No\nwrapping"} /></Stack></DemoCard>
          <DemoCard title="Transitions"><Stack direction="row" spacing={1}><TooltipButton label="Grow" /><TooltipButton label="Fade" /><TooltipButton label="Zoom" /></Stack></DemoCard>
          <Box sx={{ gridColumn: '1 / -1' }}><DemoCard title="Positions"><Stack direction="row" flexWrap="wrap" gap={1}><>{positionLabels.map((label, index) => <Tooltip key={label} title={label} placement={label.toLowerCase().replace(' ', '-') as 'top-start'}><Button variant="outlined" size="small" color={positionColors[index]}>{label}</Button></Tooltip>)}</></Stack></DemoCard></Box>
        </Box>
      </ParentCard>
    </PageContainer>
  );
}

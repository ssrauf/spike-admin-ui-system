/**
 * <TotalIncome /> — Materialm income KPI with a compact area sparkline.
 * ----------------------------------------------------------------------------
 * Props: none. Measured specs: 70px sparkline, lightsecondary card tint,
 * 25px wallet icon, and the vendor values $6,280 / +18% last month.
 * Usage: render below <TotalFollowers /> in the dashboard's 4-column stack.
 */
import { useState } from 'react';
import Chart from 'react-apexcharts';
import type { ApexAxisChartSeries, ApexOptions } from 'apexcharts';
import { Card, Box, IconButton, Menu, MenuItem, Typography } from '@mui/material';
import { IconDotsVertical, IconEdit, IconPlus, IconTrash } from '@tabler/icons-react';
import { SolarIcon } from '@/icons';
import { TABLE_ACTIONS } from '../../data/dashboardData';
import { MM } from '../../theme/tokens';

const series: ApexAxisChartSeries = [{ name: 'monthly earnings', data: [25, 66, 20, 40, 12, 58, 20] }];
const options: ApexOptions = {
  chart: { id: 'total-income', type: 'area', height: 70, sparkline: { enabled: true }, group: 'sparklines', fontFamily: 'inherit', foreColor: '#adb0bb' },
  colors: [MM.secondary],
  stroke: { curve: 'smooth', width: 2 },
  fill: { type: 'gradient', gradient: { shadeIntensity: 0, inverseColors: false, opacityFrom: 0, opacityTo: 0, stops: [20, 180] } },
  markers: { size: 0 },
  tooltip: { theme: 'dark', fixed: { enabled: true, position: 'right' }, x: { show: false } },
};

const actionIcons = { Add: IconPlus, Edit: IconEdit, Delete: IconTrash } as const;

function ActionMenu() {
  const [anchor, setAnchor] = useState<null | HTMLElement>(null);
  return (
    <>
      <IconButton aria-label="More income actions" onClick={(event) => setAnchor(event.currentTarget)} size="small" sx={{ width: 40, height: 40, color: MM.textSecondary }}>
        <IconDotsVertical size={20} stroke={1.5} />
      </IconButton>
      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
        {TABLE_ACTIONS.map((action) => {
          const ActionIcon = actionIcons[action];
          return <MenuItem key={action} onClick={() => setAnchor(null)}><ActionIcon size={18} stroke={1.8} />{action}</MenuItem>;
        })}
      </Menu>
    </>
  );
}

export default function TotalIncome() {
  return (
    <Card sx={{ backgroundColor: MM.lightsecondary }}>
      <Box sx={{ pt: '24px', px: '24px', pb: '8px' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 56, height: 40, borderRadius: '9999px', backgroundColor: MM.secondary, color: '#fff' }}>
              <SolarIcon icon="solar:wallet-2-line-duotone" size={25} />
            </Box>
            <Typography variant="h6" sx={{ color: MM.textSecondary, fontWeight: 500 }}>Total Income</Typography>
          </Box>
          <ActionMenu />
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 1, mt: 4 }}>
          <Box sx={{ mb: 0.5 }}>
            <Typography variant="h2" sx={{ mb: 1.5 }}>$6,280</Typography>
            <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', border: `1px solid ${MM.muted}`, borderRadius: '9999px', px: 1.5, py: 0.5, color: MM.muted, fontSize: 12, lineHeight: 1.5, fontWeight: 500, whiteSpace: 'nowrap' }}>+18% last month</Box>
          </Box>
          <Box sx={{ width: '42%', minWidth: 120, mb: 0.5 }}><Chart type="area" height={70} options={options} series={series} /></Box>
        </Box>
      </Box>
    </Card>
  );
}

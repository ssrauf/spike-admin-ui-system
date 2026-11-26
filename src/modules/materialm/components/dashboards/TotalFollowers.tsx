/**
 * <TotalFollowers /> — Materialm follower KPI with a stacked bar sparkline.
 * ----------------------------------------------------------------------------
 * Props: none. Measured specs: 80px sparkline, 25px Solar icon, lighterror
 * card tint, and the vendor values 4,562 / +23% last month.
 * Usage: render above <TotalIncome /> in the dashboard's 4-column stack.
 */
import { useState } from 'react';
import Chart from 'react-apexcharts';
import type { ApexAxisChartSeries, ApexOptions } from 'apexcharts';
import { Card, Box, IconButton, Menu, MenuItem, Typography } from '@mui/material';
import { IconDotsVertical, IconEdit, IconPlus, IconTrash } from '@tabler/icons-react';
import { SolarIcon } from '@/icons';
import { TABLE_ACTIONS } from '../../data/dashboardData';
import { MM } from '../../theme/tokens';

const series: ApexAxisChartSeries = [
  { name: '', data: [29, 52, 38, 47, 56] },
  { name: '', data: [71, 71, 71, 71, 71] },
];

const options: ApexOptions = {
  chart: { type: 'bar', height: 80, stacked: true, toolbar: { show: false }, sparkline: { enabled: true }, fontFamily: 'inherit' },
  colors: [MM.error, 'rgba(17, 28, 45, 0.10)'],
  grid: { show: false, padding: { top: 0, right: 0, bottom: 0, left: 0 } },
  plotOptions: { bar: { horizontal: false, columnWidth: '30%', borderRadius: 3, borderRadiusApplication: 'end', borderRadiusWhenStacked: 'all' } },
  dataLabels: { enabled: false },
  xaxis: { labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
  yaxis: { labels: { show: false } },
  tooltip: { theme: 'dark' },
  legend: { show: false },
};

const actionIcons = { Add: IconPlus, Edit: IconEdit, Delete: IconTrash } as const;

function ActionMenu() {
  const [anchor, setAnchor] = useState<null | HTMLElement>(null);
  return (
    <>
      <IconButton aria-label="More follower actions" onClick={(event) => setAnchor(event.currentTarget)} size="small" sx={{ width: 40, height: 40, color: MM.textSecondary }}>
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

export default function TotalFollowers() {
  return (
    <Card sx={{ backgroundColor: MM.lighterror }}>
      <Box sx={{ pt: '24px', px: '24px', pb: '8px' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 56, height: 40, borderRadius: '9999px', backgroundColor: MM.error, color: '#fff' }}>
              <SolarIcon icon="solar:users-group-rounded-bold-duotone" size={25} />
            </Box>
            <Typography variant="h6" sx={{ color: MM.textSecondary, fontWeight: 500 }}>Total followers</Typography>
          </Box>
          <ActionMenu />
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 1 }}>
          <Box sx={{ mb: 0.5 }}>
            <Typography variant="h2" sx={{ mb: 1.5 }}>4,562</Typography>
            <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', border: `1px solid ${MM.muted}`, borderRadius: '9999px', px: 1.5, py: 0.5, color: MM.muted, fontSize: 12, lineHeight: 1.5, fontWeight: 500, whiteSpace: 'nowrap' }}>+23% last month</Box>
          </Box>
          <Box sx={{ width: '42%', minWidth: 120, mt: 1 }}><Chart type="bar" height={80} options={options} series={series} /></Box>
        </Box>
      </Box>
    </Card>
  );
}

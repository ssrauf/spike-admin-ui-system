/**
 * <SalesProfit /> — the Materialm dashboard's mixed area/line sales chart.
 * ----------------------------------------------------------------------------
 * Props: none. Measured specs: 305px chart height, 24px card header padding,
 * 3px dashed grid, and the vendor's #00A1FF / #adb0bb series colours.
 * Usage: render inside the dashboard's 8-column desktop grid cell.
 */
import { useState } from 'react';
import Chart from 'react-apexcharts';
import type { ApexAxisChartSeries, ApexOptions } from 'apexcharts';
import { Card, Box, MenuItem, Select, Typography, type SelectChangeEvent } from '@mui/material';
import { MM } from '../../theme/tokens';

const series: ApexAxisChartSeries = [
  {
    type: 'area',
    name: 'This Year',
    data: [
      { x: 'Aug', y: 25 }, { x: 'Sep', y: 25 }, { x: 'Oct', y: 10 },
      { x: 'Nov', y: 10 }, { x: 'Dec', y: 45 }, { x: 'Jan', y: 45 },
      { x: 'Feb', y: 75 }, { x: 'Mar', y: 70 }, { x: 'Apr', y: 35 },
    ],
  },
  {
    type: 'line',
    name: 'Last Year',
    data: [
      { x: 'Aug', y: 50 }, { x: 'Sep', y: 50 }, { x: 'Oct', y: 25 },
      { x: 'Nov', y: 20 }, { x: 'Dec', y: 20 }, { x: 'Jan', y: 20 },
      { x: 'Feb', y: 35 }, { x: 'Mar', y: 35 }, { x: 'Apr', y: 60 },
    ],
  },
];

const options: ApexOptions = {
  chart: {
    height: 305,
    fontFamily: 'inherit',
    foreColor: '#adb0bb',
    offsetY: 10,
    animations: { speed: 500 },
    toolbar: { show: false },
  },
  colors: [MM.primary, '#adb0bb'],
  dataLabels: { enabled: false },
  fill: {
    type: 'gradient',
    gradient: { shadeIntensity: 0, inverseColors: false, opacityFrom: 0.4, opacityTo: 0.3, stops: [100] },
  },
  grid: { show: true, strokeDashArray: 3, borderColor: '#90A4AE50' },
  stroke: { curve: 'smooth', width: 2 },
  xaxis: { axisBorder: { show: false }, axisTicks: { show: false } },
  // min/max pinned so the ticks read 0/30/60/90 like the original (the original's ApexCharts version picked 90 as the nice maximum).
  yaxis: { tickAmount: 3, min: 0, max: 90 },
  legend: { show: false },
  tooltip: { theme: 'dark' },
};

export default function SalesProfit() {
  const [range, setRange] = useState('This Week');
  const handleRangeChange = (event: SelectChangeEvent) => setRange(event.target.value);

  return (
    <Card>
      <Box sx={{ px: '24px', pt: '16px', pb: '12px' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
          <Typography variant="h5">Sales Profit</Typography>
          <Select
            value={range}
            onChange={handleRangeChange}
            size="small"
            aria-label="Sales Profit period"
            sx={{
              height: 32,
              minWidth: 112,
              borderRadius: '9999px',
              fontSize: 12,
              color: MM.textSecondary,
              '& .MuiSelect-select': { py: '6px', pl: '14px', pr: '32px' },
              '& fieldset': { borderColor: MM.borderColor },
            }}
          >
            <MenuItem value="This Week">This Week</MenuItem>
            <MenuItem value="April 2025">April 2025</MenuItem>
            <MenuItem value="May 2025">May 2025</MenuItem>
            <MenuItem value="June 2025">June 2025</MenuItem>
          </Select>
        </Box>
        <Box sx={{ ml: '-16px', mr: '-8px' }}>
          <Chart type="area" height={305} options={options} series={series} />
        </Box>
      </Box>
    </Card>
  );
}

/**
 * AreaChartsPage — filled, percent, positive/negative and stacked areas.
 * ----------------------------------------------------------------------------
 * Reference: 098, 099, 100
 * [measured] Full-width cards use 48px headers and 286px bodies; the page is
 * intentionally long so the reference scroll positions expose later cards.
 * Customise: edit area series in data/chartData.ts; chart geometry is shared.
 */
import { Box } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { LineChart } from '@mui/x-charts/LineChart';
import ChartCard, { chartSx } from '../components/ChartCard';
import ChartPageLayout from '../components/ChartPageLayout';
import { areaProfits, lineProfits, months } from '../data/chartData';

const xAxis = [{ scaleType: 'point' as const, data: months }];

export default function AreaChartsPage() {
  const theme = useTheme();
  const blue = theme.palette.primary.main;
  const grey = theme.palette.grey[500];
  const coral = theme.palette.error.main;
  return (
      <ChartPageLayout title="Mui Area Chart" breadcrumbTitle="Mui Area Charts" sx={{ gridTemplateColumns: '1fr' }}>
      <ChartCard title="Simple Chart">
        <Box sx={{ width: '100%', display: 'grid', gap: 0 }}>
          <LineChart height={135} colors={['#009FFF']} xAxis={xAxis} yAxis={[{ max: 1200 }]} series={[{ data: [1000, 1000, 0, 0, 1000, 1000, 1000], area: true, showMark: false }]} hideLegend sx={chartSx} />
          <LineChart height={135} colors={[blue]} xAxis={xAxis} yAxis={[{ max: 4200 }]} series={[{ data: areaProfits, area: true, showMark: false }]} hideLegend sx={chartSx} />
        </Box>
      </ChartCard>
      <ChartCard title="FillByValue Chart">
        <Box sx={{ width: '100%', display: 'grid', gap: 0 }}>
          <LineChart
            height={150}
            colors={[blue, coral]}
            xAxis={xAxis}
            yAxis={[{ min: -2500, max: 4500 }]}
            series={[
              { data: [4000, 3200, 0, 450, 0, 0, 3500], area: true, baseline: 0, showMark: false },
              { data: [0, 0, -900, 0, -2000, -200, 0], area: true, baseline: 0, showMark: false },
            ]}
            hideLegend
            sx={chartSx}
          />
          <LineChart
            height={150}
            colors={[theme.palette.success.main, theme.palette.error.light]}
            xAxis={xAxis}
            yAxis={[{ min: -2500, max: 4500 }]}
            series={[
              { data: [4000, 3200, 0, 450, 0, 0, 3500], area: true, baseline: 0, showMark: false },
              { data: [0, 0, -900, 0, -2000, -200, 0], area: true, baseline: 0, showMark: false },
            ]}
            hideLegend
            sx={chartSx}
          />
        </Box>
      </ChartCard>
      <ChartCard title="Tiny Chart">
        <LineChart height={270} colors={[blue]} xAxis={xAxis} yAxis={[{ max: 4200 }]} series={[{ data: areaProfits, area: true, showMark: false }]} hideLegend sx={chartSx} />
      </ChartCard>
      <ChartCard title="Percent Chart">
        <LineChart height={270} colors={[blue, grey, coral]} xAxis={[{ scaleType: 'point' as const, data: ['February', 'Feb 15', 'March', 'Mar 15', 'Mar 29', 'Apr 12', 'Apr 26', 'May 10', 'May 24', 'Jun 07', 'Jun 21', 'Jul 05', 'Jul 12', 'Jul 19', 'Jul 26'] }]} yAxis={[{ min: 0, max: 100 }]} series={[{ label: 'Revenue', data: [46, 45, 45, 34, 14, 25, 33, 31, 23, 22, 26, 28, 31, 33, 36], area: true, stack: 'total', showMark: false }, { label: 'Profits', data: [27, 23, 23, 46, 70, 53, 45, 46, 53, 53, 48, 45, 44, 43, 43], area: true, stack: 'total', showMark: false }, { label: 'Expenses', data: [27, 32, 32, 20, 16, 22, 22, 23, 24, 25, 26, 27, 25, 24, 21], area: true, stack: 'total', showMark: false }]} sx={chartSx} />
      </ChartCard>
      <ChartCard title="Simple AreaChart">
        <LineChart height={270} colors={[blue]} xAxis={xAxis} yAxis={[{ max: 4500 }]} series={[{ label: 'Profits', data: lineProfits, area: true, showMark: false }]} sx={chartSx} />
      </ChartCard>
      <ChartCard title="Stacked Chart">
        <LineChart height={270} colors={[blue, grey, coral]} xAxis={xAxis} yAxis={[{ max: 13000 }]} series={[{ label: 'Revenue', data: [2500, 1500, 9800, 4000, 4700, 3900, 4300], area: true, stack: 'total', showMark: false }, { label: 'Profits', data: [3900, 3100, 2200, 2900, 2000, 2500, 3500], area: true, stack: 'total', showMark: false }, { label: 'Expenses', data: [2400, 1900, 1000, 1800, 2200, 2500, 2000], area: true, stack: 'total', showMark: false }]} sx={chartSx} />
      </ChartCard>
    </ChartPageLayout>
  );
}

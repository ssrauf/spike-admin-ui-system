/**
 * LineChartsPage — standard MUI X line chart and tiny marked line chart.
 * ----------------------------------------------------------------------------
 * Reference: 097
 * [measured] Full-width cards are 938px wide, with 48px headers and 286px bodies;
 * seven month labels run January through July and marks are hollow circles.
 * Customise: line series and axis labels live in data/chartData.ts.
 */
import { useTheme } from '@mui/material/styles';
import { LineChart } from '@mui/x-charts/LineChart';
import ChartCard, { chartSx } from '../components/ChartCard';
import ChartPageLayout from '../components/ChartPageLayout';
import { lineProfits, lineRevenue, months } from '../data/chartData';

const xAxis = [{ scaleType: 'point' as const, data: months }];

export default function LineChartsPage() {
  const theme = useTheme();
  return (
    <ChartPageLayout title="Mui Line Chart" breadcrumbTitle="Mui Line Charts" sx={{ gridTemplateColumns: '1fr' }}>
      <ChartCard title="Simple Chart" contentSx={{ minHeight: 286 }}>
        <LineChart height={270} colors={[theme.palette.primary.main, theme.palette.grey[500]]} xAxis={xAxis} yAxis={[{ max: 10000 }]} series={[{ label: 'Revenue', data: lineRevenue, showMark: true }, { label: 'Profits', data: lineProfits, showMark: true }]} sx={chartSx} />
      </ChartCard>
      <ChartCard title="Tiny Chart" contentSx={{ minHeight: 286 }}>
        <LineChart height={270} margin={{ left: 35, right: 30, top: 20, bottom: 20 }} colors={[theme.palette.primary.main]} xAxis={xAxis} yAxis={[{ max: 10000 }]} series={[{ data: lineRevenue, showMark: true }]} hideLegend sx={chartSx} />
      </ChartCard>
    </ChartPageLayout>
  );
}

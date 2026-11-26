/**
 * ScatterChartsPage — two MUI X scatter examples with matched point clouds.
 * ----------------------------------------------------------------------------
 * Reference: 102
 * [measured] Each card spans the 2-column content width (938px), with 48px
 * header and 286px body; x-axis spans 0–400 and y-axis spans 0–500.
 * Customise: point arrays are in data/chartData.ts.
 */
import { useTheme } from '@mui/material/styles';
import { ScatterChart } from '@mui/x-charts/ScatterChart';
import ChartCard, { chartSx } from '../components/ChartCard';
import ChartPageLayout from '../components/ChartPageLayout';
import { scatterA, scatterB } from '../data/chartData';

const axes = { xAxis: [{ min: 0, max: 400 }], yAxis: [{ min: 0, max: 500 }] };

export default function ScatterChartsPage() {
  const theme = useTheme();
  const series = [{ label: 'Series A', data: scatterA }, { label: 'Series B', data: scatterB }];
  return (
    <ChartPageLayout title="ScatterCharts" breadcrumbTitle="ScatterCharts" sx={{ gridTemplateColumns: '1fr' }}>
      <ChartCard title="Basic Chart"><ScatterChart height={270} colors={[theme.palette.primary.main, theme.palette.grey[500]]} {...axes} series={series} sx={chartSx} /></ChartCard>
      <ChartCard title="Scatter Dataset"><ScatterChart height={270} colors={[theme.palette.primary.main, theme.palette.grey[500]]} {...axes} series={[{ label: 'Series A', data: scatterB.slice(0, 12) }, { label: 'Series B', data: scatterA.slice(8) }]} sx={chartSx} /></ChartCard>
    </ChartPageLayout>
  );
}

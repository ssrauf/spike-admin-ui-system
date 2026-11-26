/**
 * BarChartsPage — grouped, mixed, positive/negative, and signed-stack bars.
 * ----------------------------------------------------------------------------
 * Reference: 096
 * [measured] Two-column cards, 20px gap, 48px headers, 286px chart bodies;
 * axes use Week 1–Week 7 and values in the same ranges as the capture.
 * Customise: series values and stack keys are in data/chartData.ts.
 */
import { useTheme } from '@mui/material/styles';
import { BarChart } from '@mui/x-charts/BarChart';
import ChartCard, { chartSx } from '../components/ChartCard';
import ChartPageLayout from '../components/ChartPageLayout';
import { barPageViews, barPositive, barPositiveVisitors, barRevenue, barStackedVisitors, barVisitors, weeks } from '../data/chartData';

const xAxis = [{ scaleType: 'band' as const, data: weeks }];

export default function BarChartsPage() {
  const theme = useTheme();
  const colors = [theme.palette.primary.main, theme.palette.grey[500], theme.palette.success.main];
  return (
    <ChartPageLayout title="Bar Chart" breadcrumbTitle="Bar Charts">
      <ChartCard title="Simple Chart">
        <BarChart height={270} colors={colors.slice(0, 2)} xAxis={xAxis} yAxis={[{ max: 10000 }]} series={[{ label: 'Page Views', data: barPageViews }, { label: 'Visitors', data: barVisitors }]} sx={chartSx} />
      </ChartCard>
      <ChartCard title="Mixed Chart">
        <BarChart height={270} colors={colors} xAxis={xAxis} yAxis={[{ max: 12000 }]} series={[{ label: 'Page Views', data: barPageViews }, { label: 'Visitors', data: barPositiveVisitors }, { label: 'Revenue', data: barRevenue }]} sx={chartSx} />
      </ChartCard>
      <ChartCard title="Positive And Negative Chart">
        <BarChart height={270} colors={colors} xAxis={xAxis} yAxis={[{ min: -7000, max: 10000 }]} series={[{ label: 'Page Views', data: barPositive }, { label: 'Visitors', data: barPositiveVisitors }]} sx={chartSx} />
      </ChartCard>
      <ChartCard title="StackedBySign Chart">
        <BarChart height={270} colors={colors.slice(0, 2)} xAxis={xAxis} yAxis={[{ min: -12000, max: 10000 }]} series={[{ label: 'Page Views', data: barPositive, stack: 'positive' }, { label: 'Visitors', data: barStackedVisitors, stack: 'positive' }]} sx={chartSx} />
      </ChartCard>
    </ChartPageLayout>
  );
}

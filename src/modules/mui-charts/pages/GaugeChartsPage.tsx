/**
 * GaugeChartsPage — ring, arc-design and pointer gauge examples.
 * ----------------------------------------------------------------------------
 * Reference: 104
 * [measured] First row is two 458px cards; pointer card is 458px below left.
 * Gauge value is 60 in all examples and uses the active primary palette color.
 * Customise: value, angles, and gauge sizing are passed directly to Gauge.
 */
import { useTheme } from '@mui/material/styles';
import { Gauge } from '@mui/x-charts/Gauge';
import ChartCard from '../components/ChartCard';
import ChartPageLayout from '../components/ChartPageLayout';

export default function GaugeChartsPage() {
  const theme = useTheme();
  return (
    <ChartPageLayout title="GaugeCharts" breadcrumbTitle="GaugeCharts">
      <ChartCard title="Basic Chart"><Gauge width={410} height={240} value={60} startAngle={0} endAngle={360} text="{value}" sx={{ '& .MuiGauge-referenceArc': { fill: theme.palette.grey[300] }, '& .MuiGauge-valueArc': { fill: theme.palette.primary.main } }} /></ChartCard>
      <ChartCard title="ArcDesign Chart"><Gauge width={410} height={240} value={60} startAngle={0} endAngle={360} innerRadius="72%" outerRadius="96%" text="{value}" sx={{ '& .MuiGauge-referenceArc': { fill: theme.palette.grey[400] }, '& .MuiGauge-valueArc': { fill: theme.palette.primary.main } }} /></ChartCard>
      <ChartCard title="GaugePointer Chart"><Gauge width={410} height={240} value={60} startAngle={-110} endAngle={110} innerRadius="73%" outerRadius="90%" text="" sx={{ '& .MuiGauge-referenceArc': { fill: theme.palette.grey[300] }, '& .MuiGauge-valueArc': { fill: theme.palette.primary.main }, '& .MuiGauge-valueText': { display: 'none' } }} /></ChartCard>
    </ChartPageLayout>
  );
}

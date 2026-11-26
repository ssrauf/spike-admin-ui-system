/**
 * PieChartsPage — pie and donut examples from the Spike Admin MUI chart gallery.
 * ----------------------------------------------------------------------------
 * Reference: 010, 011, 101
 * [measured] 2-column cards are ~458px wide with 20px gutters; cards expose a
 * 48px title row and ~286px body. 101 is the same page after vertical scrolling.
 * Customise: edit the series arrays below to change labels, slices, or donut sizes.
 */
import { useTheme } from '@mui/material/styles';
import { PieChart } from '@mui/x-charts/PieChart';
import ChartCard from '../components/ChartCard';
import ChartPageLayout from '../components/ChartPageLayout';

export default function PieChartsPage() {
  const theme = useTheme();
  const colors = [theme.palette.primary.main, theme.palette.grey[500], theme.palette.error.main, theme.palette.info.main, theme.palette.warning.main, theme.palette.success.main];
  const labelColors = ['#5E87FF', '#0174BA', '#01C0C8', '#CCDA4E']; // [measured] 101 customized/center pie palette
  const paddingColors = ['#5E87FF', '#0174BA', '#01C0C8', '#95CFD5', '#FFCD56']; // [measured] 101 padding-angle pie palette

  return (
    <ChartPageLayout title="PieCharts" breadcrumbTitle="PieCharts">
      <ChartCard title="Basic Chart">
        <PieChart
          height={270}
          series={[{ data: [{ value: 22, label: 'series A' }, { value: 34, label: 'series B' }, { value: 44, label: 'series C' }] }]}
          colors={colors.slice(0, 3)}
          slotProps={{ legend: { direction: 'vertical', position: { vertical: 'middle', horizontal: 'end' } } }}
          sx={{ ...{ width: '100%' }, '& .MuiChartsLegend-label': { fill: theme.palette.text.secondary, fontSize: 12 } }}
        />
      </ChartCard>
      <ChartCard title="TwoLevel Chart">
        <PieChart
          height={270}
          series={[
            { innerRadius: 0, outerRadius: 62, data: [{ value: 400, label: 'Group A' }, { value: 300, label: 'Group B' }, { value: 300, label: 'Group C' }] },
            { innerRadius: 72, outerRadius: 96, data: [{ value: 100, label: 'Group A' }, { value: 200, label: 'Group B' }, { value: 150, label: 'Group C' }, { value: 170, label: 'Group D' }, { value: 120, label: 'Group E' }, { value: 80, label: 'Group F' }] },
          ]}
          colors={colors}
          hideLegend
        />
      </ChartCard>
      <ChartCard title="StraightAngle Chart">
        <PieChart
          height={270}
          series={[{ startAngle: -90, endAngle: 90, cx: '50%', cy: '80%', outerRadius: 115, data: [{ value: 25, label: 'Group A' }, { value: 20, label: 'Group B' }, { value: 18, label: 'Group C' }, { value: 15, label: 'Group D' }, { value: 22, label: 'Group E' }] }]}
          colors={colors}
          slotProps={{ legend: { direction: 'vertical', position: { vertical: 'middle', horizontal: 'end' } } }}
        />
      </ChartCard>
      <ChartCard title="TwoSimple Chart">
        <PieChart height={270} series={[{ innerRadius: 45, outerRadius: 82, data: [{ value: 10 }, { value: 20 }, { value: 30 }, { value: 24 }, { value: 16 }] }, { innerRadius: 0, outerRadius: 46, cx: '28%', cy: '72%', data: [{ value: 25 }, { value: 35 }, { value: 40 }] }]} colors={colors} hideLegend />
      </ChartCard>
      <ChartCard title="CustomizedLabel Chart">
        <PieChart height={270} series={[{ arcLabel: (item) => `${Math.round(item.value / 3)}%`, arcLabelMinAngle: 15, data: [{ value: 33, label: 'A' }, { value: 25, label: 'B' }, { value: 25, label: 'C' }, { value: 17, label: 'D' }] }]} colors={labelColors} hideLegend />
      </ChartCard>
      <ChartCard title="CenterLabel Chart">
        <PieChart height={270} series={[{ innerRadius: 68, outerRadius: 96, data: [{ value: 10, label: 'A' }, { value: 20, label: 'B' }, { value: 35, label: 'C' }, { value: 35, label: 'D' }] }]} colors={labelColors} hideLegend>
          <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" fill={theme.palette.text.primary} fontSize="16">Center label</text>
        </PieChart>
      </ChartCard>
      <ChartCard title="PaddingAngle Chart">
        <PieChart height={270} series={[{ innerRadius: 60, outerRadius: 96, paddingAngle: 6, cornerRadius: 0, data: [{ value: 32 }, { value: 21 }, { value: 19 }, { value: 15 }, { value: 13 }] }]} colors={paddingColors} hideLegend />
      </ChartCard>
      <ChartCard title="OnSeriesItemClick Chart">
        <PieChart height={270} series={[{ data: [{ value: 22, label: 'Series A (no Id)' }, { value: 35, label: 'Series B' }, { value: 43, label: 'Series C' }] }]} colors={[theme.palette.warning.main, theme.palette.primary.main, theme.palette.info.main]} slotProps={{ legend: { direction: 'vertical', position: { vertical: 'middle', horizontal: 'end' } } }} />
      </ChartCard>
    </ChartPageLayout>
  );
}

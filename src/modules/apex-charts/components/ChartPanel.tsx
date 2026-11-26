/**
 * ChartPanel — section card used by every ApexCharts example.
 * ----------------------------------------------------------------------------
 * Reference: 129–135, 152
 * [measured] Single chart card header is 47px; split cards use a 2-column
 * 20px gap. ParentCard supplies the theme radius, shadow/border and divider.
 * Customise: change `chartHeight` per panel or tune ParentCard contentSx here.
 */
import Chart from 'react-apexcharts';
import type { ApexAxisChartSeries, ApexNonAxisChartSeries, ApexOptions } from 'apexcharts';
import { ParentCard } from '@/components/shared';

interface ChartPanelProps {
  title: string;
  type: 'line' | 'area' | 'bar' | 'candlestick' | 'donut' | 'pie' | 'radialBar' | 'radar';
  options: ApexOptions;
  series: ApexAxisChartSeries | ApexNonAxisChartSeries;
  chartHeight: number;
}

const ChartPanel = ({ title, type, options, series, chartHeight }: ChartPanelProps) => (
  <ParentCard title={title} contentSx={{ p: 3, '&:last-child': { pb: 3 } }}>
    <Chart options={options} series={series} type={type} height={chartHeight} />
  </ParentCard>
);

export default ChartPanel;

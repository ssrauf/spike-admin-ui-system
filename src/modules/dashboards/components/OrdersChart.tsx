/**
 * OrdersChart — dual-series line chart in the Total Orders card.
 * ----------------------------------------------------------------------------
 * Reference: 001–003, 157.
 * [measured] card chart area ~500×190px; seven weekday labels; two smooth
 * series with 0k–32k horizontal scale. Customise: edit the series values or
 * `CHART_HEIGHT` below; colours always come from the active theme palette.
 */
import Chart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';
import { useTheme } from '@mui/material/styles';

const CHART_HEIGHT = 205; // [measured] 001–003

const OrdersChart = () => {
  const theme = useTheme();
  const options: ApexOptions = {
    chart: { type: 'line', toolbar: { show: false }, zoom: { enabled: false }, animations: { enabled: false }, foreColor: theme.palette.text.secondary },
    colors: [theme.palette.primary.main, theme.palette.info.main],
    stroke: { curve: 'smooth', width: 2.5 },
    markers: { size: 0 },
    grid: { borderColor: theme.palette.divider, strokeDashArray: 0, padding: { left: 8, right: 4, top: 4, bottom: 0 } },
    xaxis: { categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], labels: { style: { colors: theme.palette.text.secondary, fontSize: '11px' } }, axisBorder: { show: false }, axisTicks: { show: false } },
    yaxis: { min: 0, max: 32000, tickAmount: 4, labels: { formatter: (value) => `${Math.round(value / 1000)}k`, style: { colors: theme.palette.text.secondary, fontSize: '10px' } } },
    legend: { show: false },
    tooltip: { theme: theme.palette.mode },
  };
  const series = [
    { name: 'Orders', data: [0, 20000, 15000, 18000, 14000, 25000, 32000] },
    { name: 'Updates', data: [0, 11000, 19000, 13000, 25000, 16000, 24000] },
  ];
  return <Chart options={options} series={series} type="line" height={CHART_HEIGHT} width="100%" />;
};

export default OrdersChart;

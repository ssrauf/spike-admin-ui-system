/**
 * ApexChartsPage — all chart examples under the Spike Admin Charts menu.
 * ----------------------------------------------------------------------------
 * Reference: 129 (line), 130 (gradient), 131 (area), 132 (candlestick),
 * 133 (column), 134 (doughtnut & pie), 135 and 152 (radialbar & radar).
 * [measured] Admin content uses the shell's 24px top gap; breadcrumb is the
 * shared ~68px title card and chart cards use 20px grid gaps.
 * Customise: route-to-chart mapping is in `pageByPath`; typed values are in
 * `data/chartData.ts`; palette-based series colours are defined below.
 */
import { useMemo } from 'react';
import { Box, useTheme } from '@mui/material';
import type { Theme } from '@mui/material/styles';
import type { ApexOptions } from 'apexcharts';
import { useLocation } from 'react-router';
import { Breadcrumb, PageContainer } from '@/components/shared';
import ChartPanel from '../components/ChartPanel';
import {
  areaCategories,
  areaSeries,
  candleSeries,
  columnCategories,
  columnSeries,
  gradientCategories,
  gradientSeries,
  lineCategories,
  lineSeries,
  pieLabels,
  pieSeries,
  radarCategories,
  radarSeries,
  radialSeries,
} from '../data/chartData';

type ChartPageKey = 'line' | 'gradient' | 'area' | 'candlestick' | 'column' | 'doughnut' | 'radialbar';
type ApexType = 'line' | 'area' | 'bar' | 'candlestick' | 'donut' | 'pie' | 'radialBar' | 'radar';

interface ChartDefinition {
  title: string;
  key: ChartPageKey;
  split?: boolean;
}

const pageByPath: Record<string, ChartDefinition> = {
  '/charts/line': { key: 'line', title: 'Line Chart' },
  '/charts/gradient': { key: 'gradient', title: 'Gradient Chart' },
  '/charts/area': { key: 'area', title: 'Area Chart' },
  '/charts/candlestick': { key: 'candlestick', title: 'Candlestick Chart' },
  '/charts/column': { key: 'column', title: 'Column Chart' },
  '/charts/doughnut': { key: 'doughnut', title: 'Doughtnut Chart', split: true },
  '/charts/radialbar': { key: 'radialbar', title: 'Radialbar Chart', split: true },
};

const baseOptions = (theme: Theme): ApexOptions => ({
  chart: {
    toolbar: { show: false },
    zoom: { enabled: false },
    animations: { enabled: false },
    foreColor: theme.palette.text.secondary,
    fontFamily: theme.typography.fontFamily,
    parentHeightOffset: 0,
  },
  dataLabels: { enabled: false },
  grid: { borderColor: theme.palette.divider, strokeDashArray: 0, padding: { left: 12, right: 8, top: 4, bottom: 0 } },
  legend: { fontSize: '12px', labels: { colors: theme.palette.text.secondary } },
  tooltip: { theme: theme.palette.mode === 'dark' ? 'dark' : 'light' },
  stroke: { width: 2, curve: 'straight' },
  xaxis: { axisBorder: { color: theme.palette.divider }, axisTicks: { color: theme.palette.divider }, labels: { style: { colors: theme.palette.text.secondary, fontSize: '11px' } } },
  yaxis: { labels: { style: { colors: [theme.palette.text.secondary], fontSize: '11px' } } },
});

const lineConfig = (theme: Theme) => ({
  type: 'line' as ApexType,
  title: 'Line Chart',
  series: lineSeries,
  options: {
    ...baseOptions(theme),
    colors: [theme.palette.primary.main, theme.palette.grey[400]],
    dataLabels: {
      enabled: true,
      background: { enabled: true, borderRadius: 0, borderWidth: 0, opacity: 1, padding: 2, dropShadow: { enabled: false } },
      style: { fontSize: '10px', fontWeight: 400, colors: [theme.palette.background.paper] },
      offsetY: 0,
    },
    stroke: { width: 2, curve: 'straight' },
    markers: { size: 0, hover: { size: 5 } },
    xaxis: { ...baseOptions(theme).xaxis, categories: lineCategories, title: { text: 'Month', style: { fontSize: '11px', fontWeight: 400 } } },
    yaxis: { ...baseOptions(theme).yaxis, min: 7, max: 42, tickAmount: 5 },
  } as ApexOptions,
});

const gradientConfig = (theme: Theme) => ({
  type: 'area' as ApexType,
  title: 'Gradient Chart',
  series: gradientSeries,
  options: {
    ...baseOptions(theme),
    colors: [theme.palette.primary.main],
    stroke: { width: 4, curve: 'smooth' },
    fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.48, opacityTo: 0.08, stops: [0, 95, 100] } },
    markers: { size: 3, strokeColors: theme.palette.background.paper, strokeWidth: 2, hover: { size: 5 } },
    xaxis: { ...baseOptions(theme).xaxis, categories: gradientCategories, tickAmount: 10 },
    yaxis: { ...baseOptions(theme).yaxis, min: 0, max: 40, tickAmount: 10 },
  } as ApexOptions,
});

const areaConfig = (theme: Theme) => ({
  type: 'area' as ApexType,
  title: 'Area Chart',
  series: areaSeries,
  options: {
    ...baseOptions(theme),
    colors: [theme.palette.primary.main, theme.palette.grey[500]],
    stroke: { width: 2, curve: 'smooth' },
    fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.36, opacityTo: 0.1, stops: [0, 100] } },
    markers: { size: 0, hover: { size: 5 } },
    xaxis: { ...baseOptions(theme).xaxis, categories: areaCategories },
    yaxis: { ...baseOptions(theme).yaxis, min: 0, max: 120, tickAmount: 4 },
    legend: { ...baseOptions(theme).legend, position: 'bottom', horizontalAlign: 'center', offsetY: 2 },
  } as ApexOptions,
});

const candleConfig = (theme: Theme) => ({
  type: 'candlestick' as ApexType,
  title: 'Candlestick Chart',
  series: candleSeries,
  options: {
    ...baseOptions(theme),
    plotOptions: { candlestick: { colors: { upward: theme.palette.primary.main, downward: theme.palette.grey[500] }, wick: { useFillColor: true } } },
    xaxis: { ...baseOptions(theme).xaxis, type: 'datetime' },
    yaxis: { ...baseOptions(theme).yaxis, min: 6550, max: 6660, tickAmount: 5 },
    grid: { ...baseOptions(theme).grid, padding: { left: 12, right: 26, top: 4, bottom: 0 } },
  } as ApexOptions,
});

const columnConfig = (theme: Theme) => ({
  type: 'bar' as ApexType,
  title: 'Column Chart',
  series: columnSeries,
  options: {
    ...baseOptions(theme),
    colors: [theme.palette.primary.main, theme.palette.grey[500], theme.palette.error.main],
    plotOptions: { bar: { columnWidth: '24%', borderRadius: 0 } },
    xaxis: { ...baseOptions(theme).xaxis, categories: columnCategories },
    yaxis: { ...baseOptions(theme).yaxis, min: 0, max: 120, tickAmount: 4, title: { text: '(thousands)', style: { fontSize: '11px', fontWeight: 400 } } },
    legend: { ...baseOptions(theme).legend, position: 'bottom', horizontalAlign: 'center', offsetY: 2 },
  } as ApexOptions,
});

const donutOptions = (theme: Theme, chartType: 'donut' | 'pie'): ApexOptions => ({
  ...baseOptions(theme),
  chart: { ...baseOptions(theme).chart, type: chartType },
  colors: [theme.palette.primary.main, theme.palette.info.light, theme.palette.grey[500], theme.palette.grey[200], theme.palette.warning.main],
  labels: pieLabels,
  stroke: { colors: [theme.palette.background.paper], width: 2 },
  legend: { ...baseOptions(theme).legend, position: 'bottom', horizontalAlign: 'center', offsetY: -2 },
  plotOptions: { pie: { expandOnClick: false, donut: { size: '62%', labels: { show: false } } } },
});

const radialOptions = (theme: Theme): ApexOptions => ({
  ...baseOptions(theme),
  chart: { ...baseOptions(theme).chart, type: 'radialBar' },
  colors: [theme.palette.primary.main, theme.palette.grey[500], theme.palette.success.main, theme.palette.warning.main],
  plotOptions: {
    radialBar: {
      hollow: { size: '30%' },
      track: { background: theme.palette.grey[100], strokeWidth: '100%' },
      dataLabels: { name: { show: true, fontSize: '14px', color: theme.palette.text.secondary, offsetY: -8 }, value: { show: true, fontSize: '14px', color: theme.palette.text.secondary, offsetY: 16, formatter: () => '249' } },
    },
  },
  labels: ['Total'],
  legend: { show: false },
});

const radarOptions = (theme: Theme): ApexOptions => ({
  ...baseOptions(theme),
  chart: { ...baseOptions(theme).chart, type: 'radar' },
  colors: [theme.palette.primary.main],
  xaxis: { categories: radarCategories, labels: { style: { colors: radarCategories.map(() => theme.palette.text.secondary), fontSize: '10px' } } },
  yaxis: { min: 0, max: 120, tickAmount: 4, labels: { style: { colors: [theme.palette.text.secondary], fontSize: '10px' } } },
  markers: { size: 2, colors: [theme.palette.primary.main], strokeColors: theme.palette.background.paper, strokeWidth: 1 },
  fill: { opacity: 0.24 },
  stroke: { width: 2 },
  plotOptions: { radar: { polygons: { strokeColors: theme.palette.divider, connectorColors: theme.palette.divider, fill: { colors: [theme.palette.background.paper, theme.palette.background.paper] } } } },
  legend: { show: false },
});

const getSingleConfig = (key: ChartPageKey, theme: Theme) => {
  if (key === 'line') return lineConfig(theme);
  if (key === 'gradient') return gradientConfig(theme);
  if (key === 'area') return areaConfig(theme);
  if (key === 'candlestick') return candleConfig(theme);
  return columnConfig(theme);
};

const ApexChartsPage = () => {
  const { pathname } = useLocation();
  const theme = useTheme();
  const definition = pageByPath[pathname] ?? pageByPath['/charts/line'];
  const single = useMemo(() => getSingleConfig(definition.key, theme), [definition.key, theme]);

  return (
    <PageContainer title={definition.title} description={`ApexCharts ${definition.title}`}>
      <Breadcrumb title={definition.title} items={[{ to: '/', title: 'Home' }, { title: definition.title }]} />
      {definition.key === 'doughnut' ? (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' }, gap: 2.5 }}>
          <ChartPanel title="Doughtnut Charts" type="donut" options={donutOptions(theme, 'donut')} series={pieSeries} chartHeight={210} />
          <ChartPanel title="Pie Charts" type="pie" options={donutOptions(theme, 'pie')} series={pieSeries} chartHeight={210} />
        </Box>
      ) : definition.key === 'radialbar' ? (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' }, gap: 2.5 }}>
          <ChartPanel title="Radialbar Charts" type="radialBar" options={radialOptions(theme)} series={radialSeries} chartHeight={230} />
          <ChartPanel title="Radar Charts" type="radar" options={radarOptions(theme)} series={radarSeries} chartHeight={230} />
        </Box>
      ) : (
        <ChartPanel title={single.title} type={single.type} options={single.options} series={single.series} chartHeight={250} />
      )}
    </PageContainer>
  );
};

export default ApexChartsPage;

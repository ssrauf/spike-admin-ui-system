/**
 * Routes — module: mui-charts.
 * ----------------------------------------------------------------------------
 * Reference: 010, 011, 096-104
 * [measured] Every capture uses the full admin shell. Paths are transcribed from
 * the browser address bars; the area page is captured at multiple scroll offsets.
 * Customise: add a route here and a matching page file for new MUI X demos.
 */
import type { AppRoute } from '@/routes/types';
import { lazyPage } from '@/routes/lazyPage';

const routes: AppRoute[] = [
  { path: '/muicharts/piecharts', title: 'PieCharts', layout: 'full', screenshots: ['010', '011', '101'], element: lazyPage(() => import('./pages/PieChartsPage')) },
  { path: '/muicharts/barcharts', title: 'Bar Chart', layout: 'full', screenshots: ['096'], element: lazyPage(() => import('./pages/BarChartsPage')) },
  { path: '/muicharts/linecharts/line', title: 'Mui Line Chart', layout: 'full', screenshots: ['097'], element: lazyPage(() => import('./pages/LineChartsPage')) },
  { path: '/muicharts/linecharts/area', title: 'Mui Area Chart', layout: 'full', screenshots: ['098', '099', '100'], element: lazyPage(() => import('./pages/AreaChartsPage')) },
  { path: '/muicharts/scattercharts', title: 'ScatterCharts', layout: 'full', screenshots: ['102'], element: lazyPage(() => import('./pages/ScatterChartsPage')) },
  { path: '/muicharts/sparklinecharts', title: 'SparkLineCharts', layout: 'full', screenshots: ['103'], element: lazyPage(() => import('./pages/SparklineChartsPage')) },
  { path: '/muicharts/gaugecharts', title: 'GaugeCharts', layout: 'full', screenshots: ['104'], element: lazyPage(() => import('./pages/GaugeChartsPage')) },
];

export default routes;

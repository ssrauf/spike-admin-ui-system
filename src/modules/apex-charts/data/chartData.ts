/**
 * Apex chart datasets — the values and labels visible in screenshots 129–135.
 * ----------------------------------------------------------------------------
 * [measured] Categories, data labels and visible y-axis ranges are transcribed
 * from the 1920px reference captures. Customise chart content in this file;
 * palette-aware colours and chart options live in the page renderer.
 */
import type { ApexAxisChartSeries, ApexNonAxisChartSeries } from 'apexcharts';

export const lineCategories = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
export const lineSeries: ApexAxisChartSeries = [
  { name: 'High - 2013', data: [28, 29, 33, 36, 32, 32, 33] },
  { name: 'Low - 2013', data: [12, 11, 14, 18, 17, 13, 13] },
];

export const gradientCategories = [
  "Feb '00", "Mar '00", "Apr '00", "May '00", "Jun '00", "Jul '00", "Aug '00", "Sep '00",
  "Oct '00", "Nov '00", "Dec '00", '2001', "Feb '01", "Mar '01", "Apr '01", "May '01", "Jun '01",
];
export const gradientSeries: ApexAxisChartSeries = [{ name: 'Likes', data: [3, 2, 9, 8, 34, 19, 22, 9, 12, 4, 19, 5, 13, 9, 17, 2, 6, 4] }];

export const areaCategories = ['19:00', '20:00', '21:00', '22:00', '23:00', '19 Sep'];
export const areaSeries: ApexAxisChartSeries = [
  { name: 'Sales Summery 1', data: [30, 39, 26, 50, 44, 100] },
  { name: 'Sales Summery 2', data: [10, 30, 36, 32, 35, 42] },
];

export interface CandlePoint {
  x: string;
  y: [number, number, number, number];
}
export const candleSeries: ApexAxisChartSeries = [
  {
    name: 'candle',
    data: [
      ['2020-10-05T23:00:00', 6630, 6642, 6615, 6637],
      ['2020-10-06T00:00:00', 6637, 6648, 6628, 6635],
      ['2020-10-06T01:00:00', 6635, 6650, 6629, 6645],
      ['2020-10-06T02:00:00', 6645, 6652, 6612, 6625],
      ['2020-10-06T03:00:00', 6625, 6631, 6600, 6605],
      ['2020-10-06T04:00:00', 6605, 6615, 6598, 6608],
      ['2020-10-06T05:00:00', 6608, 6620, 6600, 6612],
      ['2020-10-06T06:00:00', 6612, 6630, 6608, 6625],
      ['2020-10-06T07:00:00', 6625, 6630, 6610, 6614],
      ['2020-10-06T08:00:00', 6614, 6634, 6608, 6624],
      ['2020-10-06T09:00:00', 6624, 6630, 6618, 6620],
      ['2020-10-06T10:00:00', 6620, 6635, 6605, 6628],
      ['2020-10-06T11:00:00', 6628, 6637, 6588, 6592],
      ['2020-10-06T12:00:00', 6592, 6608, 6580, 6598],
      ['2020-10-06T13:00:00', 6598, 6604, 6575, 6582],
      ['2020-10-06T14:00:00', 6582, 6594, 6572, 6578],
      ['2020-10-06T15:00:00', 6578, 6590, 6560, 6582],
      ['2020-10-06T16:00:00', 6582, 6600, 6578, 6590],
      ['2020-10-06T17:00:00', 6590, 6605, 6585, 6598],
      ['2020-10-06T18:00:00', 6598, 6608, 6590, 6604],
      ['2020-10-06T19:00:00', 6604, 6610, 6597, 6600],
      ['2020-10-06T20:00:00', 6600, 6608, 6585, 6592],
      ['2020-10-06T21:00:00', 6592, 6604, 6588, 6598],
      ['2020-10-06T22:00:00', 6598, 6610, 6595, 6604],
    ].map(([x, open, high, low, close]) => ({ x: String(x), y: [Number(open), Number(high), Number(low), Number(close)] })),
  },
];

export const columnCategories = ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'];
export const columnSeries: ApexAxisChartSeries = [
  { name: 'Desktop', data: [42, 53, 55, 54, 60, 57, 61, 58, 64] },
  { name: 'Mobile', data: [75, 83, 100, 97, 89, 96, 88, 112, 91] },
  { name: 'Other', data: [33, 40, 34, 25, 43, 46, 50, 49, 40] },
];

export const pieSeries: ApexNonAxisChartSeries = [32, 18, 20, 12, 25];
export const pieLabels = ['series-1', 'series-2', 'series-3', 'series-4', 'series-5'];

export const radialSeries: ApexNonAxisChartSeries = [79, 68, 55, 42];
export const radarCategories = ['January', 'February', 'March', 'April', 'May', 'June'];
export const radarSeries: ApexAxisChartSeries = [{ name: 'Series 1', data: [90, 60, 30, 20, 120, 70] }];

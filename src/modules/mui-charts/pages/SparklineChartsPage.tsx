/**
 * SparklineChartsPage — compact line/bar/area combinations from the gallery.
 * ----------------------------------------------------------------------------
 * Reference: 103
 * [measured] Full-width cards are ~938px wide and ~174px tall; each body has a
 * 48px header and low-profile 90px chart with no visible axes.
 * Customise: spark arrays and toggles below control each demonstration.
 */
import { useState } from 'react';
import { Box, FormControlLabel, Switch } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { SparkLineChart } from '@mui/x-charts/SparkLineChart';
import ChartCard from '../components/ChartCard';
import ChartPageLayout from '../components/ChartPageLayout';
import { sparkArea, sparkBars, sparkLine } from '../data/chartData';

export default function SparklineChartsPage() {
  const theme = useTheme();
  const [showHighlight, setShowHighlight] = useState(true);
  const [showTooltip, setShowTooltip] = useState(true);
  const chartProps = { height: 110, margin: 5, color: theme.palette.primary.main, disableClipping: true } as const;
  return (
    <ChartPageLayout title="SparkLineCharts" breadcrumbTitle="SparkLineCharts" sx={{ gridTemplateColumns: '1fr' }}>
      <ChartCard title="Basic Chart" contentSx={{ minHeight: 108, py: 1 }}>
        <Box sx={{ width: '100%', display: 'flex', alignItems: 'center', gap: 1 }}>
          <SparkLineChart {...chartProps} data={sparkLine} />
          <SparkLineChart {...chartProps} data={sparkBars} plotType="bar" />
        </Box>
      </ChartCard>
      <ChartCard title="AreaSparkLine Chart" contentSx={{ minHeight: 108, py: 1 }}>
        <Box sx={{ width: '100%', display: 'flex', alignItems: 'center' }}><SparkLineChart {...chartProps} data={sparkArea} area curve="natural" showHighlight={false} /></Box>
      </ChartCard>
      <ChartCard title="Customization Chart" contentSx={{ minHeight: 108, py: 1 }}>
        <Box sx={{ width: '100%' }}>
          <Box sx={{ display: 'flex', gap: 1, mb: 0.5 }}>
            <FormControlLabel control={<Switch size="small" checked={showHighlight} onChange={(e) => setShowHighlight(e.target.checked)} />} label="showHighlight" sx={{ mr: 1, '& .MuiFormControlLabel-label': { fontSize: 12 } }} />
            <FormControlLabel control={<Switch size="small" checked={showTooltip} onChange={(e) => setShowTooltip(e.target.checked)} />} label="showTooltip" sx={{ '& .MuiFormControlLabel-label': { fontSize: 12 } }} />
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center' }}><SparkLineChart {...chartProps} data={sparkLine} showHighlight={showHighlight} showTooltip={showTooltip} /><SparkLineChart {...chartProps} data={sparkBars} plotType="bar" showHighlight={showHighlight} showTooltip={showTooltip} /></Box>
        </Box>
      </ChartCard>
    </ChartPageLayout>
  );
}

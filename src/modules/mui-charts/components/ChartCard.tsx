/**
 * ChartCard — titled white demo card used throughout the MUI X chart pages.
 * ----------------------------------------------------------------------------
 * Reference: 010, 096-104
 * [measured] card header 48px (16px horizontal / 14px vertical), 20px grid gap,
 *            chart content inset 24px; reference cards use a tiny code glyph at right.
 * Customise: change CARD_CONTENT_HEIGHT or sx at call sites for a different demo.
 */
import { Box, Card, Divider, Stack, Typography, type SxProps, type Theme } from '@mui/material';
import { IconCode } from '@tabler/icons-react';
import type { ReactNode } from 'react';

const CARD_CONTENT_HEIGHT = 286; // [measured] 010, 096-104: card body target height

interface ChartCardProps {
  title: string;
  children: ReactNode;
  sx?: SxProps<Theme>;
  contentSx?: SxProps<Theme>;
}

export default function ChartCard({ title, children, sx, contentSx }: ChartCardProps) {
  return (
    <Card sx={{ overflow: 'hidden', ...sx }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2.5, py: 1.5, minHeight: 48 }}>
        <Typography variant="h6" sx={{ fontSize: '0.9375rem', fontWeight: 600 }}>{title}</Typography>
        <IconCode size={15} stroke={1.8} color="currentColor" aria-label="View code" />
      </Stack>
      <Divider />
      <Box sx={{ minHeight: CARD_CONTENT_HEIGHT, p: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', ...contentSx }}>
        {children}
      </Box>
    </Card>
  );
}

export const chartSx = {
  width: '100%',
  '& .MuiChartsAxis-tickLabel': { fill: 'text.secondary', fontSize: 11 },
  '& .MuiChartsAxis-line, & .MuiChartsAxis-tick': { stroke: 'text.secondary' },
  '& .MuiChartsLegend-label': { fill: 'text.secondary', fontSize: 12 },
} as const;

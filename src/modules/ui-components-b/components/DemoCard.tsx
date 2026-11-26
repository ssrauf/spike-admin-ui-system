/**
 * DemoCard — bordered component specimen used throughout UI Components B.
 * ----------------------------------------------------------------------------
 * Reference: 121–128 (light)
 * [measured] card header 48px high, content padding 24px, 1px divider and
 * 12px radius. Change the local constants below to tune all specimens together.
 */
import { Box, Card, Divider, Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';

const HEADER_PX = 48; // [measured] 121–128
const BODY_PX = 24; // [measured] 121–128

export interface DemoCardProps {
  title: string;
  children: ReactNode;
  minHeight?: number;
}

export default function DemoCard({ title, children, minHeight }: DemoCardProps) {
  return (
    <Card sx={{ border: (theme) => `1px solid ${theme.palette.divider}`, boxShadow: 'none', borderRadius: 3, overflow: 'hidden', minHeight }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2.5, minHeight: HEADER_PX }}>
        <Typography sx={{ fontSize: '0.9375rem', fontWeight: 600 }}>{title}</Typography>
        <Typography color="text.primary" sx={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '-0.04em' }} aria-label="view code">
          &lt;/&gt;
        </Typography>
      </Stack>
      <Divider />
      <Box sx={{ p: `${BODY_PX}px` }}>{children}</Box>
    </Card>
  );
}

/**
 * WidgetPrimitives — repeated visual building blocks for the Widgets module.
 * ----------------------------------------------------------------------------
 * Reference: 048–055
 * [measured] cards use 14px radius, 24px internal padding, and 18–20px titles;
 * chart cards use 14px radius and palette-derived series colours.
 * Customise: spacing constants and chart geometry are at the top of this file.
 */
import { Box, Card, Divider, Stack, Typography, type SxProps, type Theme } from '@mui/material';
import { IconCode, IconEye, IconMessageCircle } from '@/icons';
import ImageSlot from '@/components/shared/ImageSlot';

const CARD_RADIUS = 14; // [measured] 048–055

export const WidgetCard = ({ children, sx }: { children: React.ReactNode; sx?: SxProps<Theme> }) => (
  <Card sx={{ borderRadius: `${CARD_RADIUS}px !important`, overflow: 'hidden', ...sx }}>{children}</Card>
);

export const CodeTitle = ({ children }: { children: React.ReactNode }) => (
  <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2.5, py: 1.75, minHeight: 56 }}>
    <Typography variant="h6" sx={{ fontSize: '1rem' }}>{children}</Typography>
    <IconCode size={16} stroke={1.8} color="currentColor" />
  </Stack>
);

export const ImageThumb = ({ id, height, sx }: { id: string; height: number; sx?: SxProps<Theme> }) => (
  <ImageSlot id={id} width="100%" height={height} shape="rect" compact sx={{ borderRadius: '0 !important', ...sx }} />
);

export const ArticleMeta = ({ views, comments, date }: { views: string; comments: string; date: string }) => (
  <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mt: 2.5, color: 'text.secondary' }}>
    <Stack direction="row" spacing={2}>
      <Stack direction="row" spacing={0.75} alignItems="center"><IconEye size={16} stroke={1.8} /><Typography variant="body2">{views}</Typography></Stack>
      <Stack direction="row" spacing={0.75} alignItems="center"><IconMessageCircle size={16} stroke={1.8} /><Typography variant="body2">{comments}</Typography></Stack>
    </Stack>
    <Typography variant="caption">○ {date}</Typography>
  </Stack>
);

export const AreaSparkline = ({ variant = 'one', height = 82 }: { variant?: 'one' | 'two'; height?: number }) => (
  <Box sx={{ height, width: '100%', mt: 1, overflow: 'hidden' }}>
    <svg width="100%" height="100%" viewBox="0 0 300 90" preserveAspectRatio="none" aria-label="area chart">
      <defs><linearGradient id={`widget-area-${variant}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="currentColor" stopOpacity=".26" /><stop offset="100%" stopColor="currentColor" stopOpacity=".03" /></linearGradient></defs>
      <path d={variant === 'one' ? 'M0 82 L30 48 L64 62 L96 22 L130 36 L163 36 L196 5 L230 34 L265 42 L300 20 L300 90 L0 90 Z' : 'M0 80 L30 45 L63 70 L96 61 L129 0 L160 72 L193 24 L228 65 L260 38 L300 78 L300 90 L0 90 Z'} fill={`url(#widget-area-${variant})`} stroke="none" />
      <path d={variant === 'one' ? 'M0 82 L30 48 L64 62 L96 22 L130 36 L163 36 L196 5 L230 34 L265 42 L300 20' : 'M0 80 L30 45 L63 70 L96 61 L129 0 L160 72 L193 24 L228 65 L260 38 L300 78'} fill="none" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  </Box>
);

export const BarSparkline = ({ color = 'primary.main', count = 7, tall = 54 }: { color?: string; count?: number; tall?: number }) => (
  <Stack direction="row" alignItems="end" justifyContent="space-around" sx={{ height: tall + 8, mt: 1, px: 1, color }}>
    {Array.from({ length: count }, (_, i) => <Box key={i} sx={{ width: 12, height: [30, 22, tall, 42, 18, 34, 28][i % 7], borderRadius: 2, bgcolor: i === 2 ? color : 'action.hover' }} />)}
  </Stack>
);

export const Donut = ({ value, size = 144 }: { value: string; size?: number }) => (
  <Box sx={{ width: size, height: size, borderRadius: '50%', background: (theme) => `conic-gradient(${theme.palette.primary.main} 0 35%, ${theme.palette.grey[100]} 35% 100%)`, display: 'grid', placeItems: 'center', flexShrink: 0 }}>
    <Box sx={{ width: size - 26, height: size - 26, borderRadius: '50%', bgcolor: 'background.paper', display: 'grid', placeItems: 'center' }}><Typography fontWeight={600}>{value}</Typography></Box>
  </Box>
);

export const SectionTitle = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <Box><Typography variant="h6" sx={{ fontSize: '1rem' }}>{title}</Typography>{subtitle && <Typography variant="body2" color="text.secondary">{subtitle}</Typography>}</Box>
);

export const ChartGrid = ({ children }: { children: React.ReactNode }) => <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' }, gap: 2.5 }}>{children}</Box>;

export const DividerLine = () => <Divider sx={{ my: 2 }} />;

/**
 * MarketingShell — shared chrome for the standalone Spike Admin frontend pages.
 * ----------------------------------------------------------------------------
 * Reference: 153, 154, 155, 156 (light marketing shell)
 * [measured] centered content width 1170px; announcement bar 46px; sticky nav 100px.
 * Customise: navigation labels/paths in NAV_ITEMS and the content width in CONTENT_WIDTH.
 */
import { Box, Chip, IconButton, Stack, Typography } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import { Link as RouterLink } from 'react-router';
import type { ReactNode } from 'react';
import { IconX, SpikeLogoMark } from '@/icons';

const CONTENT_WIDTH = 1170; // [measured] 153–156, physical reference content width.

const NAV_ITEMS = [
  { label: 'About Spike', to: '/frontend-pages/about', key: 'about' },
  { label: 'Blog', to: '/frontend-pages/blog', key: 'blog' },
  { label: 'Portfolio', to: '/frontend-pages/portfolio', key: 'portfolio', isNew: true },
  { label: 'Dashboard', to: '/dashboards/modern', key: 'dashboard' },
  { label: 'Pricing', to: '/account-pricing-faq/pricing', key: 'pricing' },
  { label: 'Contact', to: '/frontend-pages/contact', key: 'contact' },
] as const;

type ActiveNav = (typeof NAV_ITEMS)[number]['key'];

export const MarketingShell = ({ active, children }: { active: ActiveNav; children: ReactNode }) => {
  const theme = useTheme();
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', color: 'text.primary' }}>
      <Box sx={{ height: 46, bgcolor: 'background.dark', color: 'common.white', overflow: 'hidden' }}>
        <Box sx={{ width: `min(${CONTENT_WIDTH}px, calc(100% - 32px))`, height: '100%', mx: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          <Stack direction="row" spacing={1} alignItems="center">
            <Chip label="New" size="small" sx={{ height: 25, bgcolor: 'grey.100', color: 'text.primary', fontSize: 14, borderRadius: 1 }} />
            <Typography variant="caption" sx={{ fontSize: 15, color: 'common.white' }}>Frontend Pages Included</Typography>
          </Stack>
          <IconButton aria-label="close announcement" size="small" sx={{ position: 'absolute', insetInlineEnd: -4, color: 'common.white' }}>
            <IconX size={20} stroke={1.5} />
          </IconButton>
        </Box>
      </Box>
      <Box component="nav" sx={{ position: 'sticky', top: 0, zIndex: 10, bgcolor: 'primary.light' }}>
        <Box sx={{ width: `min(${CONTENT_WIDTH}px, calc(100% - 40px))`, minHeight: 100, mx: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 3.75 }}>
          <Box component={RouterLink} to="/frontend-pages/about" sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.primary', flexShrink: 0 }}>
            <SpikeLogoMark size={35} />
            <Typography sx={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em' }}>Spike Admin</Typography>
          </Box>
          <Stack direction="row" alignItems="center" spacing={{ xs: 1.25, md: 3.1 }} sx={{ flexWrap: 'wrap', justifyContent: 'center' }}>
            {NAV_ITEMS.map((item) => {
              const selected = active === item.key;
              return (
                <Box
                  key={item.key}
                  component={RouterLink}
                  to={item.to}
                  sx={{
                    display: 'inline-flex', alignItems: 'center', gap: 0.9, px: selected ? 1.9 : 0, py: selected ? 0.95 : 0,
                    borderRadius: 2, color: selected ? 'primary.main' : 'text.primary', fontSize: 16, whiteSpace: 'nowrap',
                    bgcolor: selected ? alpha(theme.palette.primary.main, 0.08) : 'transparent',
                    '&:hover': { color: 'primary.main' },
                  }}
                >
                  {item.label}
                  {'isNew' in item && item.isNew && <Chip label="New" size="small" sx={{ height: 25, px: 0.3, color: 'primary.main', bgcolor: 'primary.light', fontSize: 14 }} />}
                </Box>
              );
            })}
          </Stack>
          <Box component={RouterLink} to="/auth/auth1/login" sx={{ px: 2.2, py: 0.95, borderRadius: 2, bgcolor: 'primary.main', color: 'primary.contrastText', fontSize: 16, flexShrink: 0, '&:hover': { bgcolor: 'primary.dark' } }}>
            Log In
          </Box>
        </Box>
      </Box>
      {children}
    </Box>
  );
};

export const MarketingContentWidth = CONTENT_WIDTH;

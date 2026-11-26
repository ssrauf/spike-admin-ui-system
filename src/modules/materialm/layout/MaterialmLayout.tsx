/**
 * <MaterialmLayout /> — page chrome for every Materialm admin page.
 * ----------------------------------------------------------------------------
 *   [PromoTopbar?]  (hidden unless SHOW_PROMO_TOPBAR)
 *   [Sidebar 270]   [Header 70]
 *                   [rounded 24px page panel → content max-width 1200]
 *
 * Wraps its children in <MaterialmThemeProvider>, so MUI components inside look like Materialm.
 * Used by routes.tsx: every page is declared as `withLayout(<Page/>)`.
 *
 * Measured on the original at 1440px: sidebar 270, header 70, panel radius 24, panel padding 48/20/24,
 * content column max 1200 with 20px side padding (8px below 1200).
 */
import { useEffect, useState, type ReactNode } from 'react';
import { Box, useMediaQuery } from '@mui/material';
import MaterialmThemeProvider from '../theme/MaterialmThemeProvider';
import { MM, MM_LAYOUT } from '../theme/tokens';
import { SHOW_PROMO_TOPBAR } from '../config';
import PromoTopbar from './PromoTopbar';
import Sidebar from './Sidebar';
import Header from './Header';

/** Inner part (needs the nested theme for useMediaQuery breakpoints). */
function Frame({ children }: { children: ReactNode }) {
  const mobile = useMediaQuery('(max-width:1279.95px)'); // Vuetify "mdAndDown"
  const [open, setOpen] = useState(false);
  const top = SHOW_PROMO_TOPBAR ? MM_LAYOUT.promoBarHeight : 0;
  useEffect(() => {
    if (!mobile) setOpen(false);
  }, [mobile]);
  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: MM.background, color: MM.textPrimary, fontFamily: '"Inter", sans-serif' }}>
      {SHOW_PROMO_TOPBAR && <PromoTopbar />}
      <Sidebar mobile={mobile} open={open} onClose={() => setOpen(false)} top={top} />
      <Box sx={{ ml: mobile ? '10px' : `${MM_LAYOUT.sidebarWidth}px`, mr: mobile ? '10px' : 0 }}>
        <Header onMenuClick={() => setOpen(true)} showMenuButton={mobile} top={top} />
        <Box
          component="main"
          sx={{
            minHeight: `calc(100vh - ${top + MM_LAYOUT.headerHeight}px)`,
            borderRadius: `${MM_LAYOUT.pageRadius}px`,
            backgroundColor: MM.background,
            pt: { xs: '48px', sm: '48px' },
            px: { xs: '10px', sm: '20px' },
            pb: '24px',
          }}
        >
          <Box sx={{ maxWidth: MM_LAYOUT.contentMaxWidth, mx: 'auto', px: { xs: '8px', lg: '20px' } }}>{children}</Box>
        </Box>
      </Box>
    </Box>
  );
}

export default function MaterialmLayout({ children }: { children: ReactNode }) {
  return (
    <MaterialmThemeProvider>
      <Frame>{children}</Frame>
    </MaterialmThemeProvider>
  );
}

/**
 * <AuthLayout /> — blank, centred layout for Login / Register.
 * The background is the page colour plus a 30 % radial gradient (#d2f1df → #d3d7fa → #bad8f4),
 * exactly like `.authentication::before` in the original.
 */
export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <MaterialmThemeProvider>
      <Box sx={{ position: 'relative', minHeight: '100vh', backgroundColor: MM.background, fontFamily: '"Inter", sans-serif', color: MM.textPrimary, overflow: 'hidden' }}>
        <Box
          aria-hidden
          sx={{ position: 'absolute', inset: 0, opacity: 0.3, background: 'radial-gradient(rgb(210, 241, 223), rgb(211, 215, 250), rgb(186, 216, 244)) 0% 0% / 400% 400%' }}
        />
        <Box sx={{ position: 'relative', zIndex: 1, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', p: '12px' }}>{children}</Box>
      </Box>
    </MaterialmThemeProvider>
  );
}

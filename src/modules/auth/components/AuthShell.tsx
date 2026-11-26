/**
 * AuthShell — shared blank-layout canvas for Spike Admin auth and utility pages.
 * ----------------------------------------------------------------------------
 * Reference: 136–143 (light). [measured] viewport canvas fills 100vh; cyan
 * organic blob is ~240px at upper-right and coral circle is ~240px lower-left.
 * Customise: adjust CARD_WIDTHS or the decorative shape constants to tune the
 * responsive composition without changing individual page content.
 */
import { Box, Card, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router';
import { SpikeLogoMark } from '@/icons';
import ImageSlot from '@/components/shared/ImageSlot';

const CARD_WIDTHS = {
  wide: 1320, // [measured] 138/139 reference pixels
  login: 1128, // [measured] 136 reference pixels
  compact: 450, // [measured] 137/140 reference pixels
};

export type AuthCardVariant = 'wide' | 'login' | 'compact';

interface AuthShellProps {
  variant: AuthCardVariant;
  children: React.ReactNode;
  logoInside?: boolean;
}

export const AuthBrand = ({ centered = false }: { centered?: boolean }) => (
  <Stack direction="row" alignItems="center" spacing={1} component={RouterLink} to="/auth/auth1/login" sx={{ color: 'text.primary', textDecoration: 'none', width: 'fit-content', ...(centered ? { mx: 'auto' } : {}) }}>
    <SpikeLogoMark size={31} />
    <Typography sx={{ fontSize: '1.125rem', lineHeight: 1, fontWeight: 600 }}>Spike Admin</Typography>
  </Stack>
);

export const AuthIllustration = ({ width = 390, height = 360 }: { width?: number; height?: number }) => (
  <ImageSlot id="auth.auth.hero" width={width} height={height} fit="contain" alt="Spike Admin security illustration" sx={{ backgroundColor: 'transparent', border: 0 }} />
);

const AuthShell = ({ variant, children, logoInside = false }: AuthShellProps) => (
  <Box sx={{ minHeight: '100vh', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', px: { xs: 2, sm: 3 }, py: 3, bgcolor: 'background.default' }}>
    <Box aria-hidden="true" sx={{ position: 'absolute', width: { xs: 170, md: 300 }, height: { xs: 170, md: 310 }, top: { xs: 55, md: 20 }, right: { xs: -28, md: 260 }, borderRadius: '45% 55% 40% 60%', bgcolor: 'info.main', opacity: 0.88, transform: 'rotate(-14deg)' }} />
    <Box aria-hidden="true" sx={{ position: 'absolute', width: { xs: 165, md: 300 }, height: { xs: 165, md: 300 }, bottom: { xs: -28, md: 38 }, left: { xs: -28, md: 260 }, borderRadius: '50%', bgcolor: 'error.main', opacity: 0.88 }} />
    <Card sx={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: CARD_WIDTHS[variant], height: variant === 'compact' ? undefined : variant === 'login' ? 710 : 692, minHeight: variant === 'compact' ? 0 : undefined, boxShadow: '0 10px 36px rgba(80, 105, 148, 0.12)', overflow: 'hidden' }}>
      {logoInside && <Box sx={{ position: 'absolute', top: 28, left: 54, zIndex: 2 }}><AuthBrand /></Box>}
      {children}
    </Card>
  </Box>
);

export default AuthShell;

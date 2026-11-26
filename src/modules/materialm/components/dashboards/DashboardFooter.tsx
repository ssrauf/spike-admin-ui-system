/**
 * <DashboardFooter /> — the small vendor attribution below the dashboard.
 * ----------------------------------------------------------------------------
 * Props: none. Measured specs: centered 14px muted text with a primary
 * Wrappixel link. Usage: render below the dashboard content grid.
 */
import { Box } from '@mui/material';
import { MM } from '../../theme/tokens';

export default function DashboardFooter() {
  return (
    <Box sx={{ mt: 2, textAlign: 'center', color: MM.muted, fontSize: 14, lineHeight: '21px' }}>
      Design and Developed by{' '}
      <Box component="a" href="https://wrappixel.com" target="_blank" rel="noreferrer" sx={{ pl: 0.5, color: MM.primary, textDecoration: 'none' }}>wrappixel.com</Box>
    </Box>
  );
}

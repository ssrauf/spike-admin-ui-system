/**
 * <Logo /> — the "MaterialM" wordmark (SVG 152×29). Click goes to the Materialm dashboard.
 * Replace /public/images/materialm/logos/logo.svg with your own brand (keep ~152×29 or adjust below).
 */
import { Box } from '@mui/material';
import { Link } from 'react-router';
import { MM_BASE, MM_IMG } from '../config';

export default function Logo({ width = 152, height = 29 }: { width?: number; height?: number }) {
  return (
    <Box component={Link} to={`${MM_BASE}/dashboard`} sx={{ display: 'inline-block', lineHeight: 0 }}>
      <img src={`${MM_IMG}/logos/logo.svg`} alt="MaterialM" width={width} height={height} />
    </Box>
  );
}

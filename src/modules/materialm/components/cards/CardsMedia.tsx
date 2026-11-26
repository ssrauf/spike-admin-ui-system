/**
 * <CardsMedia /> — image-led travel card from the vendor's media example.
 * ----------------------------------------------------------------------------
 * The cover image is 200px high; title overlays the lower edge in white,
 * followed by subtitle, beach details, and two orange text actions.
 *
 * Usage: <CardsMedia /> inside the page's <UiChildCard /> section.
 */
import { Box, Card, CardActions, CardContent, CardHeader, Typography } from '@mui/material';
import MButton from '../shared/MButton';
import { MM_IMG } from '../../config';
import { MM } from '../../theme/tokens';

export function CardsMedia() {
  return (
    <Card elevation={0} sx={{ borderRadius: '24px', boxShadow: 'none', overflow: 'hidden' }}>
      <Box sx={{ position: 'relative', height: 200, color: '#fff' }}>
        <img
          src={`${MM_IMG}/blog/blog-img2.jpg`}
          alt="Whitehaven Beach"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
        <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(transparent 48%, rgba(0,0,0,.62))' }} />
        <Typography sx={{ position: 'absolute', right: 24, bottom: 16, left: 24, color: '#fff', fontSize: 18, lineHeight: '25.6px', fontWeight: 600 }}>Top 10 Australian beaches</Typography>
      </Box>
      <CardHeader title="Number 10" sx={{ p: '16px 24px 0' }} titleTypographyProps={{ sx: { fontSize: 14, lineHeight: '21px', fontWeight: 400, color: MM.textSecondary } }} />
      <CardContent sx={{ p: '8px 24px 0', '&:last-child': { pb: 0 } }}>
        <Typography sx={{ fontSize: 14, lineHeight: '21px', color: MM.textPrimary }}>Whitehaven Beach</Typography>
        <Typography sx={{ fontSize: 14, lineHeight: '21px', color: MM.textSecondary }}>Whitsunday Island, Whitsunday Islands</Typography>
      </CardContent>
      <CardActions sx={{ p: '16px 16px 16px 8px', gap: '4px' }}>
        <MButton variant="text" sx={{ color: '#fb8c00' }}>Share</MButton>
        <MButton variant="text" sx={{ color: '#fb8c00' }}>Explore</MButton>
      </CardActions>
    </Card>
  );
}

export default CardsMedia;

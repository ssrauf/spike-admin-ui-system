/**
 * UtilityPages — the centered 404 and maintenance states.
 * ----------------------------------------------------------------------------
 * Reference: 141–143. [measured] utility artwork is ~410px wide, followed by
 * a 32px heading, 18px supporting copy, and a 30px compact primary button.
 * Customise: swap only the ImageSlot specs to replace the supplied artwork;
 * the vertical rhythm and theme colors are intentionally shared.
 */
import { Box, Button, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router';
import ImageSlot from '@/components/shared/ImageSlot';

export const ErrorPage = () => (
  <UtilityPage imageId="auth.utility.error" imageWidth={420} imageHeight={295} title="Opps!!!" description="This page you are looking for could not be found." />
);

export const MaintenancePage = () => (
  <UtilityPage imageId="auth.utility.maintenance" imageWidth={420} imageHeight={223} title="Maintenance Mode!!!" description="Website is Under Construction. Check back later!" />
);

const UtilityPage = ({ imageId, imageWidth, imageHeight, title, description }: { imageId: string; imageWidth: number; imageHeight: number; title: string; description: string }) => (
  <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default', px: 2 }}>
    <Stack alignItems="center" spacing={2.5} sx={{ mt: { xs: 0, md: 4 } }}>
      <ImageSlot id={imageId} width={imageWidth} height={imageHeight} fit="contain" alt={title} sx={{ backgroundColor: 'transparent', border: 0 }} />
      <Typography variant="h2" sx={{ fontSize: '2rem', lineHeight: 1.2, mt: 1 }}>{title}</Typography>
      <Typography sx={{ fontSize: '1.125rem', fontWeight: 600, color: 'text.primary' }}>{description}</Typography>
      <Button component={RouterLink} to="/" variant="contained" size="small" sx={{ minHeight: 30, px: 2, mt: 0.25 }}>Go Back to Home</Button>
    </Stack>
  </Box>
);

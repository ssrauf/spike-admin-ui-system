/**
 * PhotosCard — 3×3 avatar gallery shown in the profile sidebar.
 * -----------------------------------------------------------------------------
 * Reference: 025, 029, 158. Standard profile cards use 74px square tiles with
 * 16px gaps; the reference-only 158 crop uses a 582×440 fixed presentation.
 * Customise: photoSlots in data and the optional tightCrop mode.
 */
import { Box, Card, CardContent, Grid, Typography } from '@mui/material';
import ImageSlot from '@/components/shared/ImageSlot';
import { photoSlots } from '@/modules/user-profile/data/profileData';

interface PhotosCardProps {
  tightCrop?: boolean;
}

const PhotosCard = ({ tightCrop = false }: PhotosCardProps) => (
  <Card
    sx={tightCrop ? {
      width: 'calc(100vw - 28px)',
      height: 424,
      mx: '14px',
      mt: '8px',
      borderRadius: '14px',
      boxShadow: 'none',
      overflow: 'hidden',
    } : undefined}
  >
    <CardContent sx={tightCrop ? {
      p: '28px 30px',
      '&:last-child': { pb: '28px' },
    } : { p: 3, '&:last-child': { pb: 3 } }}>
      <Typography variant="h5" sx={{ mb: 2, fontSize: tightCrop ? '1.25rem' : '1.125rem' }}>Photos</Typography>
      {tightCrop ? (
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 92px)', columnGap: '80px', rowGap: '20px' }}>
          {photoSlots.map((id) => <ImageSlot key={id} id={id} width={92} height={92} shape="rounded" compact />)}
        </Box>
      ) : (
        <Grid container spacing={2}>
          {photoSlots.map((id) => <Grid key={id} size={{ xs: 4 }}><ImageSlot id={id} width="100%" height={74} shape="rounded" compact /></Grid>)}
        </Grid>
      )}
    </CardContent>
  </Card>
);

export default PhotosCard;

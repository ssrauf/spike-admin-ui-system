/**
 * <CardsProps /> — Vuetify's prop-driven card example, rebuilt for Materialm.
 * ----------------------------------------------------------------------------
 * Displays the same title, subtitle and body text as the vendor's `v-card` props
 * example. The inner card is elevation 0, has a 24px radius, and uses the
 * Materialm title/subtitle/body measurements.
 *
 * Usage: <CardsProps /> inside the page's <UiChildCard /> section.
 */
import { Card, CardContent, CardHeader, Typography } from '@mui/material';
import { MM } from '../../theme/tokens';

export function CardsProps() {
  return (
    <Card elevation={0} sx={{ borderRadius: '24px', boxShadow: 'none' }}>
      <CardHeader
        title="This is a title"
        subheader="This is a subtitle"
        sx={{ p: '24px', pb: 0 }}
        titleTypographyProps={{ sx: { fontSize: 18, lineHeight: '25.6px', fontWeight: 600, color: MM.heading } }}
        subheaderTypographyProps={{ sx: { mt: '4px', fontSize: 14, lineHeight: '21px', color: MM.textSecondary } }}
      />
      <CardContent sx={{ p: '24px', pt: '12px', '&:last-child': { pb: '24px' } }}>
        <Typography sx={{ fontSize: 14, lineHeight: '21px', color: MM.textPrimary }}>This is content</Typography>
      </CardContent>
    </Card>
  );
}

export default CardsProps;

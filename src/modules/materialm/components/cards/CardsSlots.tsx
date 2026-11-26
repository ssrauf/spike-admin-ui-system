/**
 * <CardsSlots /> — Vuetify's slot-driven card example, rebuilt for Materialm.
 * ----------------------------------------------------------------------------
 * Uses the same visible content as CardsProps, but keeps title, subtitle and
 * text as explicit React regions to mirror the vendor's named slots.
 *
 * Usage: <CardsSlots /> inside the page's <UiChildCard /> section.
 */
import { Card, CardContent, CardHeader, Typography } from '@mui/material';
import { MM } from '../../theme/tokens';

export function CardsSlots() {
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

export default CardsSlots;

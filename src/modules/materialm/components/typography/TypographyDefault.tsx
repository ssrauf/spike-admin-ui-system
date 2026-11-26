/**
 * TypographyDefault — Materialm's six semantic text-color examples.
 * ----------------------------------------------------------------------------
 * Port of vendor/materialm-nuxtjs-free/components/style-components/Default-Text.vue.
 * Each outlined sample uses 24px padding, a 1px #e0e6eb border, 24px radius,
 * and the body scale from MM_TYPE via the nested Materialm theme.
 */
import { Card, Stack, Typography } from '@mui/material';
import { MM } from '../../theme/tokens';

const examples = [
  ['Text Primary', MM.primary, 'primary'],
  ['Text Secondary', MM.textSecondary, 'text.secondary'],
  ['Text Info', MM.info, 'text.secondary'],
  ['Text Warning', MM.warning, MM.warning],
  ['Text Error', MM.error, MM.error],
  ['Text Success', MM.success, MM.success],
] as const;

const sampleSx = { p: '24px', border: `1px solid ${MM.borderColor}`, borderRadius: '24px', boxShadow: 'none', letterSpacing: '0.25px' } as const;
const copy = 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos blanditiis tenetur';

export default function TypographyDefault() {
  return (
    <Stack spacing={2}>
      {examples.map(([title, headingColor, bodyColor]) => (
        <Card key={title} variant="outlined" sx={sampleSx}>
          <Typography variant="h5" sx={{ color: headingColor, letterSpacing: '0.25px' }}>{title}</Typography>
          <Typography variant="body1" sx={{ color: bodyColor, letterSpacing: '0.25px' }}>{copy}</Typography>
        </Card>
      ))}
    </Stack>
  );
}

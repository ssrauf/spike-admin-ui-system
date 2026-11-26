/**
 * TypographyHeadings — Materialm's h1–h6 and supporting typography scale.
 * ----------------------------------------------------------------------------
 * Port of vendor/materialm-nuxtjs-free/components/style-components/Headings.vue.
 * Each outlined sample uses 24px padding, a 1px #e0e6eb border, 24px radius,
 * and the values from MM_TYPE.
 */
import { Card, Stack, Typography } from '@mui/material';
import { MM, MM_TYPE } from '../../theme/tokens';

const headings = [
  ['h1', 'h1.Heading', 'font size: 36 | line-height: 60 | font weight: 600'],
  ['h2', 'h2.Heading', 'font size: 30 | line-height: 36 | font weight: 600'],
  ['h3', 'h3.Heading', 'font size: 22 | line-height: 32 | font weight: 600'],
  ['h4', 'h4.Heading', 'font size: 20 | line-height: 25 | font weight: 600'],
  ['h5', 'h5.Heading', 'font size: 18 | line-height: 25 | font weight: 600'],
  ['h6', 'h6.Heading', 'font size: 16 | line-height: 25 | font weight: 600'],
] as const;

const supporting = [
  ['subtitle1', 'Subtitle 1.', 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos blanditiis tenetur', 'font size: 15 | line-height: 17.6 | font weight: 400'],
  ['subtitle2', 'Subtitle 2.', 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos blanditiis tenetur', 'font size: 13 | line-height: 16 | font weight: 400'],
  ['body1', 'Body 1.', 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos blanditiis tenetur', 'font size: 14 | line-height: 24 | font weight: 400'],
  ['body2', 'Body 2.', 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos blanditiis tenetur', 'font size: 12 | line-height: 24 | font weight: 400'],
  ['caption', 'Caption.', 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos blanditiis tenetur', 'font size: 14 | line-height: 24 | font weight: 400'],
  ['overline', 'OVERLINE.', 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos blanditiis tenetur', 'font size: 12 | line-height: 24 | font weight: 400'],
] as const;

const sampleSx = { p: '24px', border: `1px solid ${MM.borderColor}`, borderRadius: '24px', boxShadow: 'none', letterSpacing: '0.25px' } as const;

export default function TypographyHeadings() {
  return (
    <Stack spacing={2}>
      {headings.map(([variant, label, meta]) => (
        <Card key={variant} variant="outlined" sx={sampleSx}>
          <Typography variant={variant} sx={{ fontSize: MM_TYPE[variant].size, lineHeight: `${MM_TYPE[variant].line}px`, fontWeight: MM_TYPE[variant].weight, letterSpacing: '0.25px' }}>{label}</Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: '2px', letterSpacing: '0.25px' }}>{meta}</Typography>
        </Card>
      ))}
      {supporting.map(([variant, label, copy, meta]) => (
        <Card key={variant} variant="outlined" sx={sampleSx}>
          <Typography variant={variant} sx={{ fontSize: MM_TYPE[variant].size, lineHeight: `${MM_TYPE[variant].line}px`, fontWeight: MM_TYPE[variant].weight, letterSpacing: '0.25px' }}>{label} <BoxCopy>{copy}</BoxCopy></Typography>
          <Typography variant="body2" color="text.secondary" sx={{ display: 'block', mt: '2px', letterSpacing: '0.25px' }}>{meta}</Typography>
        </Card>
      ))}
    </Stack>
  );
}

function BoxCopy({ children }: { children: string }) {
  return <span>{` ${children}`}</span>;
}

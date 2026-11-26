/**
 * TypographyPage — heading, semantic colour and body-style specimens.
 * ----------------------------------------------------------------------------
 * Reference: 126 (top), 127 (scrolled colour states), 128 (scrolled body states)
 * [measured] each specimen is a full-width card with a 48px header and
 * 24px body padding. Change the `typographyRows` content to customise copy.
 */
import { Box, Stack, Typography } from '@mui/material';
import { Breadcrumb, PageContainer, ParentCard } from '@/components/shared';
import DemoCard from '../components/DemoCard';
import { lorem } from '../data/componentData';

const headingRows = [
  { name: 'h1. Heading', size: 30, line: 45 },
  { name: 'h2. Heading', size: 24, line: 36 },
  { name: 'h3. Heading', size: 21, line: 31.5 },
  { name: 'h4. Heading', size: 18, line: 27 },
  { name: 'h5. Heading', size: 16, line: 24 },
  { name: 'h6. Heading', size: 14, line: 21 },
];

const colorRows = [
  ['Text Info', 'info.main'],
  ['Text Primary', 'primary.main'],
  ['Text Warning', 'warning.main'],
  ['Text Error', 'error.main'],
  ['Text Success', 'success.main'],
] as const;

export default function TypographyPage() {
  return (
    <PageContainer title="Typography" description="Typography component examples">
      <Breadcrumb title="Typography" items={[{ to: '/', title: 'Home' }, { title: 'Typography' }]} />
      <ParentCard title="Default Text" contentSx={{ p: 3 }}>
        <Stack spacing={2}>
          {headingRows.map((row) => <DemoCard key={row.name} title="Heading"><Typography sx={{ fontSize: row.size, lineHeight: `${row.line}px`, fontWeight: 500 }}>{row.name}</Typography><Typography sx={{ fontSize: '0.75rem', lineHeight: 1.2 }}>font size: {row.size} | line-height: {row.line} | font weight: 500</Typography></DemoCard>)}
          {colorRows.map(([name, color]) => <DemoCard key={name} title={name}><Typography sx={{ color, fontSize: '0.9375rem', fontWeight: 600 }}>{name}</Typography><Typography sx={{ color, fontSize: '0.75rem' }}>{lorem}</Typography></DemoCard>)}
          <DemoCard title="Subtitle"><Typography sx={{ fontSize: 16, lineHeight: '28px', fontWeight: 400 }}>subtitle1. {lorem}</Typography><Typography sx={{ fontSize: '0.75rem' }}>font size: 16 | line-height: 28 | font weight: 400</Typography></DemoCard>
          <DemoCard title="Subtitle"><Typography sx={{ fontSize: 14, lineHeight: '21px', fontWeight: 400 }}>subtitle2. {lorem}</Typography><Typography sx={{ fontSize: '0.75rem' }}>font size: 14 | line-height: 21 | font weight: 400</Typography></DemoCard>
          <DemoCard title=""><Typography sx={{ fontSize: 16, lineHeight: '24px', fontWeight: 400 }}>body1. {lorem}</Typography><Typography sx={{ fontSize: '0.75rem' }}>font size: 16 | line-height: 24 | font weight: 400</Typography></DemoCard>
          <DemoCard title=""><Typography sx={{ fontSize: 14, lineHeight: '20px', fontWeight: 400 }}>body2. {lorem}</Typography><Typography sx={{ fontSize: '0.75rem' }}>font size: 14 | line-height: 20 | font weight: 400</Typography></DemoCard>
          <DemoCard title=""><Typography sx={{ fontSize: 12, lineHeight: '19px', fontWeight: 400 }}>caption. {lorem}</Typography><Typography sx={{ fontSize: '0.75rem' }}>font size: 12 | line-height: 19 | font weight: 400</Typography></DemoCard>
          <DemoCard title=""><Typography sx={{ fontSize: 12, lineHeight: '31px', fontWeight: 400, textTransform: 'uppercase' }}>OVERLINE. {lorem}</Typography><Typography sx={{ fontSize: '0.75rem' }}>font size: 12 | line-height: 31 | font weight: 400</Typography></DemoCard>
        </Stack>
      </ParentCard>
      <Box sx={{ height: 2 }} />
    </PageContainer>
  );
}

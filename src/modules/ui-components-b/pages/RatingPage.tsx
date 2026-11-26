/**
 * RatingPage — MUI rating specimens shown on the Rating route.
 * ----------------------------------------------------------------------------
 * Reference: 121 (light)
 * [measured] page title card begins 164px from viewport top, specimen grid has
 * 3 columns, 16px gaps, and 116px-tall cards. Change RATINGS_GAP or the values
 * in each DemoCard to customise the specimen set.
 */
import { Box, Rating, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import { Breadcrumb, PageContainer, ParentCard } from '@/components/shared';
import DemoCard from '../components/DemoCard';

const RATINGS_GAP = 2; // [measured] 121

function StarRating({ value, disabled = false, precision = 1, size = 'medium' }: { value: number | null; disabled?: boolean; precision?: number; size?: 'small' | 'medium' | 'large' }) {
  const [current, setCurrent] = useState<number | null>(value);
  return <Rating value={current} onChange={(_, next) => setCurrent(next)} precision={precision} disabled={disabled} size={size} />;
}

function FaceRating() {
  const faces = ['☹', '☹', '☹', '☹', '☹'];
  return (
    <Stack direction="row" spacing={0.5}>
      {faces.map((face, index) => (
        <Box key={`${face}-${index}`} component="span" sx={{ fontSize: 17, lineHeight: 1, color: index === 1 ? 'error.main' : 'text.disabled' }}>
          {face}
        </Box>
      ))}
    </Stack>
  );
}

function HeartRating() {
  const [value, setValue] = useState(2);
  return (
    <Rating
      value={value}
      onChange={(_, next) => setValue(next ?? 0)}
      icon={<Box component="span" sx={{ color: 'error.main', fontSize: 21, lineHeight: 1 }}>♥</Box>}
      emptyIcon={<Box component="span" sx={{ color: 'text.disabled', fontSize: 21, lineHeight: 1 }}>♡</Box>}
    />
  );
}

export default function RatingPage() {
  return (
    <PageContainer title="Rating" description="Rating component examples">
      <Breadcrumb title="Rating" items={[{ to: '/', title: 'Home' }, { title: 'Rating' }]} />
      <ParentCard title="Rating" contentSx={{ p: 3 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' }, gap: RATINGS_GAP }}>
          <DemoCard title="Controlled"><StarRating value={2} /></DemoCard>
          <DemoCard title="Read Only"><Rating value={2} readOnly /></DemoCard>
          <DemoCard title="Disabled"><StarRating value={2} disabled /></DemoCard>
          <DemoCard title="No Rating"><StarRating value={null} /></DemoCard>
          <DemoCard title="Rating precision"><StarRating value={2.5} precision={0.5} /></DemoCard>
          <DemoCard title="Hover feedback"><Rating value={2} precision={0.5} /><Typography component="span" sx={{ ml: 1, fontSize: '0.75rem', color: 'text.secondary' }}>Poor+</Typography></DemoCard>
          <DemoCard title="Custom Icon Set"><HeartRating /></DemoCard>
          <DemoCard title="10 Stars"><Rating value={2} max={10} /></DemoCard>
          <DemoCard title="Radio Group"><FaceRating /></DemoCard>
          <DemoCard title="Sizes" minHeight={132}>
            <Stack spacing={1}>
              <Rating value={2} size="small" />
              <Rating value={2} size="medium" />
              <Rating value={2} size="large" />
            </Stack>
          </DemoCard>
        </Box>
      </ParentCard>
    </PageContainer>
  );
}

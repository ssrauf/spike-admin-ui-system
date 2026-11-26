/**
 * SamplePage — Materialm's minimal sample page.
 * ----------------------------------------------------------------------------
 * Port of vendor/materialm-nuxtjs-free/pages/pages/sample-page.vue. The card
 * title and body copy are kept verbatim from the source.
 */
import { Typography } from '@mui/material';
import { UiParentCard } from '../components/shared/UiCards';

export default function SamplePage() {
  return (
    <UiParentCard title="Sample Page">
      <Typography variant="body1">This is a sample page </Typography>
    </UiParentCard>
  );
}

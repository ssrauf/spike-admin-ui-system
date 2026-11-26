/**
 * Typography — Materialm's Basic Typography page.
 * ----------------------------------------------------------------------------
 * Port of vendor/materialm-nuxtjs-free/pages/utilities/typography.vue. The
 * headings and default-text examples are separated by the source's 24px card gap.
 */
import { Stack } from '@mui/material';
import { UiParentCard } from '../components/shared/UiCards';
import TypographyHeadings from '../components/typography/TypographyHeadings';
import TypographyDefault from '../components/typography/TypographyDefault';

export default function TypographyPage() {
  return (
    <Stack spacing={3}>
      <UiParentCard title="Basic Typography"><TypographyHeadings /></UiParentCard>
      <UiParentCard title="Default Text"><TypographyDefault /></UiParentCard>
    </Stack>
  );
}

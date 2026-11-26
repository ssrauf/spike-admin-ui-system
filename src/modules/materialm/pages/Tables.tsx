/**
 * Tables — Materialm UI tables page.
 * ----------------------------------------------------------------------------
 * Port of vendor/materialm-nuxtjs-free/pages/ui/Tables.vue. Each table keeps
 * the original full-width child-card sequence and uses the shared VTable.
 */
import { Stack } from '@mui/material';
import { UiChildCard } from '../components/shared/UiCards';
import TableGeneral from '../components/tables/TableGeneral';
import TableDark from '../components/tables/TableDark';
import TableFixedHeader from '../components/tables/TableFixedHeader';

export default function Tables() {
  return (
    <Stack spacing={3}>
      <UiChildCard title="General Table"><TableGeneral /></UiChildCard>
      <UiChildCard title="Dark Table"><TableDark /></UiChildCard>
      <UiChildCard title="Header Fixed Table"><TableFixedHeader /></UiChildCard>
    </Stack>
  );
}

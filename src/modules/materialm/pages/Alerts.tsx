/**
 * Alerts — Materialm UI alerts page.
 * ----------------------------------------------------------------------------
 * Port of vendor/materialm-nuxtjs-free/pages/ui/Alerts.vue. The source has no
 * rendered breadcrumb/title component; its first card begins in the page shell's
 * measured title band, so this page intentionally renders only the three cards.
 */
import { Stack } from '@mui/material';
import { UiChildCard } from '../components/shared/UiCards';
import AlertBasic from '../components/alerts/AlertBasic';
import AlertFilled from '../components/alerts/AlertFilled';
import AlertClosable from '../components/alerts/AlertClosable';

export default function Alerts() {
  return (
    <Stack spacing={3}>
      <UiChildCard title="Alert Basic"><AlertBasic /></UiChildCard>
      <UiChildCard title="Alert Filled"><AlertFilled /></UiChildCard>
      <UiChildCard title="Alert Closable"><AlertClosable /></UiChildCard>
    </Stack>
  );
}

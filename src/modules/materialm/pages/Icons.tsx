/**
 * Icons — Materialm's embedded Tabler icon browser page.
 * ----------------------------------------------------------------------------
 * Port of vendor/materialm-nuxtjs-free/pages/pages/Icons.vue. The iframe is
 * intentionally the same external source, full content width, and 650px height.
 */
import { Box } from '@mui/material';
import { UiParentCard } from '../components/shared/UiCards';

export default function Icons() {
  return (
    <UiParentCard title="Tabler Icons">
      <Box sx={{ px: { xs: 0, sm: '28px' }, pt: 0 }}>
        <iframe src="https://tabler-icons.io/" title="Inline Frame Example" frameBorder="0" width="100%" height="650" />
      </Box>
    </UiParentCard>
  );
}

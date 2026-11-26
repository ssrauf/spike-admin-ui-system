/**
 * Shadow — Materialm's 0–24 elevation sample page.
 * ----------------------------------------------------------------------------
 * Port of vendor/materialm-nuxtjs-free/pages/utilities/shadow.vue. Each blue
 * chip uses the measured MM_ELEVATION shadow string and wraps like the source.
 */
import { Box } from '@mui/material';
import MChip from '../components/shared/MChip';
import { UiParentCard } from '../components/shared/UiCards';
import { MM_ELEVATION } from '../theme/tokens';

export default function Shadow() {
  return (
    <UiParentCard title="Shadow">
      <Box sx={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: { xs: '20px', sm: '24px' }, px: { xs: 0, sm: '12px' }, py: '4px' }}>
        {MM_ELEVATION.map((shadow, index) => (
          <MChip key={index} color="primary" variant="flat" sx={{ width: 73, height: 52, justifyContent: 'center', px: 0, boxShadow: shadow }}>
            {index}
          </MChip>
        ))}
      </Box>
    </UiParentCard>
  );
}

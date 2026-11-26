/**
 * ButtonBase — Materialm's default button variant comparison.
 * ----------------------------------------------------------------------------
 * Port of vendor/materialm-nuxtjs-free/components/ui-components/button/BaseButtons.vue.
 * MButton retains Vuetify's elevated, flat, tonal, outlined, text, and plain
 * variant names and measured heights.
 */
import Box from '@mui/material/Box';
import MButton from '../shared/MButton';

export default function ButtonBase() {
  return (
    <Box sx={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap', justifyContent: { xs: 'center', sm: 'space-between' } }}>
      <MButton>elevates (default)</MButton>
      <MButton variant="flat" color="primary">flat</MButton>
      <MButton variant="tonal" color="primary">tonal</MButton>
      <MButton variant="outlined" color="primary">outlined</MButton>
      <MButton variant="text" color="primary">text</MButton>
      <MButton variant="plain" color="primary">plain</MButton>
    </Box>
  );
}

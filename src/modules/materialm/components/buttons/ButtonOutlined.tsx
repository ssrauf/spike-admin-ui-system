/**
 * ButtonOutlined — Materialm's outlined and disabled button examples.
 * ----------------------------------------------------------------------------
 * Port of vendor/materialm-nuxtjs-free/components/ui-components/button/OutlinedButtons.vue.
 */
import Box from '@mui/material/Box';
import MButton from '../shared/MButton';

export default function ButtonOutlined() {
  return (
    <Box sx={{ display: 'flex', gap: '12px', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
      <MButton color="primary" variant="outlined">primary</MButton>
      <MButton color="secondary" variant="outlined">secondary</MButton>
      <MButton variant="flat" disabled>Disabled</MButton>
      <MButton color="info" variant="outlined">link</MButton>
    </Box>
  );
}

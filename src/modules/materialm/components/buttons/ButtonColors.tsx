/**
 * ButtonColors — Materialm's solid brand-color button comparison.
 * ----------------------------------------------------------------------------
 * Port of vendor/materialm-nuxtjs-free/components/ui-components/button/ColorsButtons.vue.
 */
import Box from '@mui/material/Box';
import MButton from '../shared/MButton';

const colors = ['primary', 'secondary', 'error', 'warning', 'success'] as const;

export default function ButtonColors() {
  return (
    <Box sx={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
      {colors.map((color) => <MButton key={color} color={color} variant="flat">{color}</MButton>)}
    </Box>
  );
}

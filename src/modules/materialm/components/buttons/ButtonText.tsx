/**
 * ButtonText — Materialm's text-only color button examples.
 * ----------------------------------------------------------------------------
 * Port of vendor/materialm-nuxtjs-free/components/ui-components/button/TextButtons.vue.
 */
import Box from '@mui/material/Box';
import MButton from '../shared/MButton';

const colors = ['primary', 'secondary', 'success', 'error', 'warning'] as const;

export default function ButtonText() {
  return (
    <Box sx={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
      {colors.map((color) => <MButton key={color} color={color} variant="text">{color}</MButton>)}
    </Box>
  );
}

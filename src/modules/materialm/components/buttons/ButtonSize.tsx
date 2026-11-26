/**
 * ButtonSize — Materialm's five measured button sizes.
 * ----------------------------------------------------------------------------
 * Port of vendor/materialm-nuxtjs-free/components/ui-components/button/SizeButtons.vue.
 */
import Box from '@mui/material/Box';
import MButton from '../shared/MButton';

const sizes = [
  ['x-small', 'Extra small'],
  ['small', 'Small'],
  ['default', 'Normal'],
  ['large', 'Large'],
  ['x-large', 'Extra large'],
] as const;

export default function ButtonSize() {
  return (
    <Box sx={{ display: 'flex', gap: '8px', justifyContent: 'space-around', alignItems: 'center', flexWrap: 'wrap' }}>
      {sizes.map(([size, label]) => <MButton key={size} size={size} color="primary" variant="flat">{label}</MButton>)}
    </Box>
  );
}

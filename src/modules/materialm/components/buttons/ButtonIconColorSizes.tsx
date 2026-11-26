/**
 * ButtonIconColorSizes — Materialm's colored icon buttons across five sizes.
 * ----------------------------------------------------------------------------
 * Port of vendor/materialm-nuxtjs-free/components/ui-components/button/IconColorSizes.vue.
 * IconBell is the @tabler/icons-react equivalent of the vendor BellIcon.
 */
import Box from '@mui/material/Box';
import { IconBell } from '@tabler/icons-react';
import MButton from '../shared/MButton';

const examples = [
  ['primary', 'x-small'],
  ['secondary', 'small'],
  ['success', 'default'],
  ['error', 'large'],
  ['warning', 'x-large'],
] as const;

export default function ButtonIconColorSizes() {
  return (
    <Box sx={{ display: 'flex', gap: '12px', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
      {examples.map(([color, size]) => <MButton key={`${color}-${size}`} color={color} size={size} variant="flat" icon aria-label={`${color} bell`}><IconBell stroke={1.5} /></MButton>)}
    </Box>
  );
}

/**
 * AlertFilled — Materialm's four solid alert examples.
 * ----------------------------------------------------------------------------
 * Port of vendor/materialm-nuxtjs-free/components/ui-components/alert/Filled.vue.
 * The flat MAlert variant supplies the original status icon and white text.
 */
import Stack from '@mui/material/Stack';
import MAlert from '../shared/MAlert';

const alerts = [
  ['error', 'This is an error alert — check it out!'],
  ['warning', 'This is a warning alert — check it out!'],
  ['info', 'This is an info alert — check it out!'],
  ['success', 'This is a success alert — check it out!'],
] as const;

export default function AlertFilled() {
  return (
    <Stack spacing={1.5}>
      {alerts.map(([color, text]) => (
        <MAlert key={color} color={color} variant="flat">
          {text}
        </MAlert>
      ))}
    </Stack>
  );
}

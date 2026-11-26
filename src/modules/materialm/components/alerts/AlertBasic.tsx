/**
 * AlertBasic — Materialm's four tonal alert examples.
 * ----------------------------------------------------------------------------
 * Port of vendor/materialm-nuxtjs-free/components/ui-components/alert/Basic.vue.
 * Uses MAlert so the original 16px padding, 4px radius, tonal wash, and 14px
 * text are shared with the rest of the Materialm module.
 */
import Stack from '@mui/material/Stack';
import MAlert from '../shared/MAlert';

const alerts = [
  ['error', 'This is an error alert — check it out!'],
  ['warning', 'This is a warning alert — check it out!'],
  ['info', 'This is an info alert — check it out!'],
  ['success', 'This is a success alert — check it out!'],
] as const;

export default function AlertBasic() {
  return (
    <Stack spacing={1.5}>
      {alerts.map(([color, text]) => (
        <MAlert key={color} color={color} variant="tonal">
          {text}
        </MAlert>
      ))}
    </Stack>
  );
}

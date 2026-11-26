/**
 * Buttons — Materialm UI buttons page.
 * ----------------------------------------------------------------------------
 * Port of vendor/materialm-nuxtjs-free/pages/ui/Buttons.vue. The source uses
 * one full-width card, then paired lg=6 cards, a full-width size card, and a
 * final paired row; the CSS grid below keeps those exact responsive groupings.
 */
import { Box } from '@mui/material';
import { UiChildCard } from '../components/shared/UiCards';
import ButtonBase from '../components/buttons/ButtonBase';
import ButtonColors from '../components/buttons/ButtonColors';
import ButtonOutlined from '../components/buttons/ButtonOutlined';
import ButtonSize from '../components/buttons/ButtonSize';
import ButtonText from '../components/buttons/ButtonText';
import ButtonIconColorSizes from '../components/buttons/ButtonIconColorSizes';

export default function Buttons() {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'repeat(2, minmax(0, 1fr))' }, gap: 3 }}>
      <UiChildCard title="Default" sx={{ gridColumn: { xs: 'auto', lg: '1 / -1' } }}><ButtonBase /></UiChildCard>
      <UiChildCard title="Colors"><ButtonColors /></UiChildCard>
      <UiChildCard title="Outlined"><ButtonOutlined /></UiChildCard>
      <UiChildCard title="Size" sx={{ gridColumn: { xs: 'auto', lg: '1 / -1' } }}><ButtonSize /></UiChildCard>
      <UiChildCard title="Text Color"><ButtonText /></UiChildCard>
      <UiChildCard title="Icon Size"><ButtonIconColorSizes /></UiChildCard>
    </Box>
  );
}

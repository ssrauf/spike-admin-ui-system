/**
 * Materialm Cards page — the React port of vendor/pages/ui/Cards.vue.
 * ----------------------------------------------------------------------------
 * Six demos are arranged in Vuetify's 12-column layout: two equal columns at
 * lg (1280px) and one column below it. Each demo is wrapped by the shared
 * UiChildCard section shell with the vendor's original title.
 *
 * Route wiring is intentionally owned by the module's route manifest; this file
 * only exports the page component.
 */
import { Box } from '@mui/material';
import { UiChildCard } from '../components/shared/UiCards';
import CardsContentWrap from '../components/cards/CardsContentWrap';
import CardsMedia from '../components/cards/CardsMedia';
import CardsProps from '../components/cards/CardsProps';
import CardsSlots from '../components/cards/CardsSlots';
import CardsTwitter from '../components/cards/CardsTwitter';
import CardsWeather from '../components/cards/CardsWeather';

export default function Cards() {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'repeat(2, minmax(0, 1fr))' },
        gap: '24px',
        alignItems: 'stretch',
        '& > *': { minWidth: 0 },
      }}
    >
      <UiChildCard title="With Props"><CardsProps /></UiChildCard>
      <UiChildCard title="With Slots"><CardsSlots /></UiChildCard>
      <UiChildCard title="Content Wrap" sx={{ height: '100%' }}><CardsContentWrap /></UiChildCard>
      <UiChildCard title="Card Media" sx={{ height: '100%' }}><CardsMedia /></UiChildCard>
      <UiChildCard title="Weather Card" sx={{ height: '100%' }}><CardsWeather /></UiChildCard>
      <UiChildCard title="Twitter Card"><CardsTwitter /></UiChildCard>
    </Box>
  );
}

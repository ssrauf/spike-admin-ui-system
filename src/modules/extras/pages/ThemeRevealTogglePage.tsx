/**
 * ThemeRevealTogglePage — live demo of the animated light / dark mode switch.
 * ----------------------------------------------------------------------------
 * Reference: none (extra component added by this repo, not in the Spike screenshots).
 * Component : <ThemeRevealToggle/>  →  src/components/animated/theme-reveal-toggle/README.md
 *
 * The page shows the three label variants, plus a plain-language description of the effect.
 * Click any toggle: the whole app switches theme with an organic blob reveal that starts from a
 * different screen position each time.
 */
import { Box, Stack, Typography } from '@mui/material';
import { Breadcrumb, PageContainer, ParentCard, ChildCard } from '@/components/shared';
import { ThemeRevealToggle } from '@/components/animated';
import { useCustomizer } from '@/context/CustomizerContext';

const EFFECT_STEPS = [
  ['Icon morph', 'The sun morphs into a crescent moon; its 8 rays retract one after another.'],
  ['Page reveal', 'The new theme grows over the page as a soft 12-lobed blob (about 1.2–1.4 s).'],
  ['Varied origin', 'The blob starts from a corner, edge or the centre, never the same spot twice in a row.'],
  ['Safe fallback', 'No View Transitions support or "reduce motion" on: the theme simply switches instantly.'],
] as const;

export default function ThemeRevealTogglePage() {
  const { state } = useCustomizer();
  return (
    <PageContainer title="Theme Reveal Toggle" description="Animated light and dark mode switch">
      <Breadcrumb title="Theme Reveal Toggle" items={[{ to: '/', title: 'Home' }, { title: 'Extras' }, { title: 'Theme Reveal Toggle' }]} />
      <ParentCard title="Theme Reveal Toggle — animated light / dark mode switch">
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Current mode: <b>{state.mode}</b>. Click a switch and watch the whole page change theme.
        </Typography>
        <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' } }}>
          <ChildCard title="With label (default)">
            <Stack alignItems="center" py={3}><ThemeRevealToggle /></Stack>
          </ChildCard>
          <ChildCard title="Icon only">
            <Stack alignItems="center" py={3}><ThemeRevealToggle showLabel={false} /></Stack>
          </ChildCard>
          <ChildCard title="Custom label">
            <Stack alignItems="center" py={3}><ThemeRevealToggle label="Appearance" /></Stack>
          </ChildCard>
        </Box>
        <Typography variant="h5" sx={{ mt: 4, mb: 2 }}>What the effect does</Typography>
        <Stack spacing={1.5}>
          {EFFECT_STEPS.map(([name, text]) => (
            <Typography key={name}><b>{name}.</b> <Box component="span" sx={{ color: 'text.secondary' }}>{text}</Box></Typography>
          ))}
        </Stack>
      </ParentCard>
    </PageContainer>
  );
}

/**
 * ThemeRevealToggle — animated LIGHT / DARK MODE switch  (component name: "Theme Reveal Toggle")
 * ============================================================================
 *  WHAT IT IS
 *    A button that switches the whole app between light mode and dark mode.
 *    It has two animated parts:
 *      1. ICON MORPH  — the glyph morphs between a sun (light) and a moon (dark);
 *                       the sun's 8 rays retract and the body turns 45°.
 *      2. PAGE REVEAL — the new theme does not just "pop in": it grows over the page as a
 *                       soft, 12-lobed organic blob (a clip-path wipe, ~1.2–1.4 s, eased).
 *                       The blob starts from a different place on the screen every time
 *                       (corners, edge midpoints or centre) and never repeats the same
 *                       spot twice in a row. Built on the browser View Transitions API.
 *
 *  FALLBACKS (all automatic, nothing to configure)
 *    • Browser without View Transitions / clip-path path() → theme switches instantly.
 *    • "Reduce motion" turned on in the OS → theme switches instantly, icon does not morph.
 *    • Tab hidden, window resized or page scrolled mid-reveal → reveal finishes at once.
 *
 *  HOW IT CONNECTS TO THE APP
 *    The animation code (vendor/cojeev-theme-toggle.tsx) only knows `<html data-mode="light|dark">`.
 *    The app's real light/dark state lives in the customizer (`useCustomizer().state.mode`).
 *    This wrapper keeps the two in sync in BOTH directions:
 *       toggle click ─► applyTheme() sets data-mode inside the view transition
 *                   ─► MutationObserver ─► customizer `mode` (flushSync, so the MUI theme
 *                      is already repainted when the browser takes the "after" snapshot)
 *       header moon/sun button, Settings drawer, saved setting on load
 *                   ─► customizer `mode` ─► effect writes data-mode (+ `dark` class), no animation
 *
 *  USAGE
 *    import { ThemeRevealToggle } from '@/components/animated';
 *    <ThemeRevealToggle />                         // sun/moon icon + "Light"/"Dark" label
 *    <ThemeRevealToggle showLabel={false} />       // icon only
 *    <ThemeRevealToggle label="Appearance" />      // custom label
 *    <ThemeRevealToggle responsive />              // label on desktop, 44px icon target on mobile
 *
 *  PROPS (all optional): showLabel, label, responsive, plus any Button prop (className, aria-*, …).
 *
 *  CUSTOMISING (see ./README.md for the long version)
 *    • Reveal speed / duration / blob shape → vendor file: `applyTheme` (duration) and `themeRevealPath`.
 *    • Where the reveal starts → vendor file: `variedThemeOrigin` (zones list) or pass an explicit
 *      origin: `applyTheme('dark', false, undefined, { origin: { x, y } })`.
 *    • Button colours/size → the `.v-theme-toggle` rules inside `COJEEV_CSS` (bottom of vendor file).
 *    • Turn animations off app-wide → localStorage key `v-motion` = {"mode":"off"} (read on page load) or the OS "reduce motion" setting.
 * ----------------------------------------------------------------------------
 */
import { useEffect } from 'react';
import { flushSync } from 'react-dom';
import { useCustomizer } from '@/context/CustomizerContext';
import { ThemeToggle, applyTheme, type ThemeMode, type ThemeToggleProps } from './vendor/cojeev-theme-toggle';

/** Read the mode currently written on <html> (data-mode wins over the `dark` class). */
const readDomMode = (root: HTMLElement): ThemeMode =>
  root.dataset.mode ? (root.dataset.mode === 'dark' ? 'dark' : 'light') : root.classList.contains('dark') ? 'dark' : 'light';

/**
 * Two-way sync between `<html data-mode>` and the customizer mode.
 * Mounted by <ThemeRevealToggle/>; you can also call it yourself in a layout component.
 */
export const useThemeRevealSync = (): void => {
  const { state, set } = useCustomizer();

  /* customizer -> DOM (instant, no animation). Also runs once on mount. */
  useEffect(() => {
    const root = document.documentElement;
    if (readDomMode(root) !== state.mode || !root.dataset.mode) root.dataset.mode = state.mode;
    root.classList.toggle('dark', state.mode === 'dark');
  }, [state.mode]);

  /* DOM -> customizer (this is how the animated applyTheme() result reaches React). */
  useEffect(() => {
    const root = document.documentElement;
    const observer = new MutationObserver(() => {
      const next = readDomMode(root);
      root.classList.toggle('dark', next === 'dark');
      // flushSync: React must commit the new MUI theme before the view-transition "after" snapshot.
      flushSync(() => set('mode', next));
    });
    observer.observe(root, { attributes: true, attributeFilter: ['data-mode'] });
    return () => observer.disconnect();
  }, [set]);
};

export type ThemeRevealToggleProps = Omit<ThemeToggleProps, 'mode' | 'onModeChange'>;

/** The animated light/dark switch. Drop it anywhere inside <CustomizerProvider>. */
export const ThemeRevealToggle = (props: ThemeRevealToggleProps) => {
  const { state } = useCustomizer();
  useThemeRevealSync();
  return (
    <ThemeToggle
      {...props}
      mode={state.mode}
      onModeChange={(next, details) => applyTheme(next, false, undefined, { origin: details?.origin })}
    />
  );
};

export default ThemeRevealToggle;

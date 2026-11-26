/**
 * MaterialmThemeProvider — MUI theme that makes MUI look like the Materialm (Vuetify) template.
 * ----------------------------------------------------------------------------
 * Wrap anything from this module in <MaterialmThemeProvider>. It is a NESTED theme: it only affects
 * its own subtree, so the Spike theme and the customizer are untouched everywhere else.
 *
 * What it sets (all values come from ./tokens.ts):
 *   • palette      – primary/secondary/info/success/warning/error, text, divider, background
 *   • typography   – Inter, the Materialm h1–h6 / subtitle / body / button scale
 *   • breakpoints  – Vuetify's grid (sm 600, md 960, lg 1280, xl 1920) so layouts switch at the same widths
 *   • MuiCard      – 24px radius + the soft card shadow
 *
 * Light mode only: the free Materialm template has no dark theme. Do not wire it to the customizer's mode.
 */
import { useMemo, type ReactNode } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import '@fontsource/inter/300.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import { MM, MM_CARD_SHADOW, MM_FONT, MM_RADIUS, MM_TYPE } from './tokens';

const variant = (v: { size: number; line: number; weight: number }, color?: string) => ({
  fontFamily: MM_FONT,
  fontSize: v.size,
  lineHeight: `${v.line}px`,
  fontWeight: v.weight,
  letterSpacing: 0,
  ...(color ? { color } : {}),
});

export const createMaterialmTheme = () =>
  createTheme({
    // Vuetify breakpoints: xs <600, sm 600, md 960, lg 1280, xl 1920
    breakpoints: { values: { xs: 0, sm: 600, md: 960, lg: 1280, xl: 1920 } },
    palette: {
      mode: 'light',
      primary: { main: MM.primary, contrastText: '#fff' },
      secondary: { main: MM.secondary, contrastText: '#fff' },
      info: { main: MM.info, contrastText: '#fff' },
      success: { main: MM.success, contrastText: '#fff' },
      warning: { main: MM.warning, contrastText: '#fff' },
      error: { main: MM.error, contrastText: '#fff' },
      text: { primary: MM.textPrimary, secondary: MM.textSecondary },
      divider: MM.borderColor,
      background: { default: MM.background, paper: MM.surface },
    },
    shape: { borderRadius: 8 },
    typography: {
      fontFamily: MM_FONT,
      h1: variant(MM_TYPE.h1, MM.heading),
      h2: variant(MM_TYPE.h2, MM.heading),
      h3: variant(MM_TYPE.h3, MM.heading),
      h4: variant(MM_TYPE.h4, MM.heading),
      h5: variant(MM_TYPE.h5, MM.heading),
      h6: variant(MM_TYPE.h6, MM.heading),
      subtitle1: variant(MM_TYPE.subtitle1),
      subtitle2: variant(MM_TYPE.subtitle2),
      body1: variant(MM_TYPE.body1),
      body2: variant(MM_TYPE.body2),
      caption: variant(MM_TYPE.caption),
      overline: { ...variant(MM_TYPE.overline), textTransform: 'none' },
      button: { ...variant(MM_TYPE.button), textTransform: 'capitalize' },
    },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: MM_RADIUS.xl,
            boxShadow: MM_CARD_SHADOW,
            backgroundImage: 'none',
            color: MM.textPrimary,
            overflow: 'visible',
          },
        },
      },
      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    },
  });

export default function MaterialmThemeProvider({ children }: { children: ReactNode }) {
  const theme = useMemo(createMaterialmTheme, []);
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}

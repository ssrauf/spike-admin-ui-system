/**
 * Materialm design tokens (single source of truth for this module).
 * ----------------------------------------------------------------------------
 * Every value was read from the ORIGINAL running template (Materialm Nuxt free v1.0.0, Vuetify 3.7)
 * with getComputedStyle, and cross-checked against vendor/materialm-nuxtjs-free/theme/LightTheme.ts
 * and assets/scss/*.scss. Nothing here is guessed.
 *
 * To re-skin the whole Materialm module, edit this file only.
 * (The rest of the app uses the Spike tokens in src/theme/tokens — the two sets are independent.)
 */

/** Colour palette — Vuetify theme "BLUE_THEME" (light only; the free template has no dark mode). */
export const MM = {
  // Brand / semantic
  primary: '#00A1FF',
  secondary: '#8965E5',
  info: '#46caeb',
  success: '#00ceb6',
  warning: '#ffae1f',
  error: '#ff6692',
  // Soft tints used for tonal chips, icon bubbles and KPI card backgrounds
  lightprimary: '#e5f5ff',
  lightsecondary: '#e7e2f3',
  lightsuccess: '#d2f9f4',
  lighterror: '#ffe4ec',
  lightinfo: '#e1f5fa',
  lightwarning: '#fff1cc',
  // Text
  textPrimary: '#111c2d',
  textSecondary: '#7b8893',
  /** Heading colour (Vuetify "grey200"): every .text-h1…h6 uses this. */
  heading: '#29343d',
  /** "muted" utility colour (e.g. "Design and Developed by"). */
  muted: '#526b7a',
  // Surfaces & lines
  borderColor: '#e0e6eb',
  containerBg: '#F8FAFD',
  background: '#F8FAFD',
  hoverColor: '#EFF4FA',
  surface: '#ffffff',
  grey100: '#EAEFF4',
  light: '#EFF4FA',
} as const;

export type MMColorName = 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';

/** Colour name → tint name (for `bg-light<color>` equivalents). */
export const MM_TINT: Record<MMColorName, string> = {
  primary: MM.lightprimary,
  secondary: MM.lightsecondary,
  info: MM.lightinfo,
  success: MM.lightsuccess,
  warning: MM.lightwarning,
  error: MM.lighterror,
};

/** Font family (Inter, bundled via @fontsource in MaterialmThemeProvider). */
export const MM_FONT = '"Inter", sans-serif';

/**
 * Typography scale — values from assets/scss/_variables.scss ($typography), measured on screen.
 * size px / line-height px / weight.
 */
export const MM_TYPE = {
  h1: { size: 36, line: 60, weight: 600 },
  h2: { size: 30, line: 36, weight: 600 },
  h3: { size: 22, line: 32, weight: 600 },
  h4: { size: 20, line: 25.6, weight: 600 },
  h5: { size: 18, line: 25.6, weight: 600 },
  h6: { size: 16, line: 19.2, weight: 600 },
  subtitle1: { size: 15, line: 17.6, weight: 400 },
  subtitle2: { size: 13, line: 16, weight: 400 },
  body1: { size: 14, line: 21, weight: 400 },
  body2: { size: 12, line: 18, weight: 400 },
  button: { size: 13, line: 16, weight: 600 },
  caption: { size: 14, line: 21, weight: 400 },
  overline: { size: 12, line: 18, weight: 400 },
} as const;

/** Radii (Vuetify "rounded" scale: root radius 8px). */
export const MM_RADIUS = { sm: 4, xs: 9, md: 12, lg: 16, xl: 24, pill: 9999 } as const;

/** Global card shadow used by every v-card (Vuetify elevation 10 is overridden to this soft shadow). */
export const MM_CARD_SHADOW = '0px 1px 4px 0px rgba(133, 146, 173, 0.2)';

/** Sidebar shadow. */
export const MM_SIDEBAR_SHADOW = '7px 7px 10px 0px rgba(0, 0, 0, 0.03)';

/**
 * Elevation 0–24, exactly as rendered by the original /utilities/shadow page.
 * Note elevation 10 is the soft card shadow above (the template re-maps it).
 */
export const MM_ELEVATION: readonly string[] = [
  "rgba(0, 0, 0, 0.2) 0px 0px 0px 0px, rgba(0, 0, 0, 0.14) 0px 0px 0px 0px, rgba(0, 0, 0, 0.12) 0px 0px 0px 0px",
  "rgba(0, 0, 0, 0.2) 0px 2px 1px -1px, rgba(0, 0, 0, 0.14) 0px 1px 1px 0px, rgba(0, 0, 0, 0.12) 0px 1px 3px 0px",
  "rgba(0, 0, 0, 0.2) 0px 3px 1px -2px, rgba(0, 0, 0, 0.14) 0px 2px 2px 0px, rgba(0, 0, 0, 0.12) 0px 1px 5px 0px",
  "rgba(0, 0, 0, 0.2) 0px 3px 3px -2px, rgba(0, 0, 0, 0.14) 0px 3px 4px 0px, rgba(0, 0, 0, 0.12) 0px 1px 8px 0px",
  "rgba(0, 0, 0, 0.2) 0px 2px 4px -1px, rgba(0, 0, 0, 0.14) 0px 4px 5px 0px, rgba(0, 0, 0, 0.12) 0px 1px 10px 0px",
  "rgba(0, 0, 0, 0.2) 0px 3px 5px -1px, rgba(0, 0, 0, 0.14) 0px 5px 8px 0px, rgba(0, 0, 0, 0.12) 0px 1px 14px 0px",
  "rgba(0, 0, 0, 0.2) 0px 3px 5px -1px, rgba(0, 0, 0, 0.14) 0px 6px 10px 0px, rgba(0, 0, 0, 0.12) 0px 1px 18px 0px",
  "rgba(0, 0, 0, 0.2) 0px 4px 5px -2px, rgba(0, 0, 0, 0.14) 0px 7px 10px 1px, rgba(0, 0, 0, 0.12) 0px 2px 16px 1px",
  "rgba(0, 0, 0, 0.2) 0px 5px 5px -3px, rgba(0, 0, 0, 0.14) 0px 8px 10px 1px, rgba(0, 0, 0, 0.12) 0px 3px 14px 2px",
  "rgba(0, 0, 0, 0.05) 0px 9px 17.5px 0px",
  "rgba(133, 146, 173, 0.2) 0px 1px 4px 0px",
  "rgba(0, 0, 0, 0.2) 0px 6px 7px -4px, rgba(0, 0, 0, 0.14) 0px 11px 15px 1px, rgba(0, 0, 0, 0.12) 0px 4px 20px 3px",
  "rgba(0, 0, 0, 0.2) 0px 7px 8px -4px, rgba(0, 0, 0, 0.14) 0px 12px 17px 2px, rgba(0, 0, 0, 0.12) 0px 5px 22px 4px",
  "rgba(0, 0, 0, 0.2) 0px 7px 8px -4px, rgba(0, 0, 0, 0.14) 0px 13px 19px 2px, rgba(0, 0, 0, 0.12) 0px 5px 24px 4px",
  "rgba(0, 0, 0, 0.2) 0px 7px 9px -4px, rgba(0, 0, 0, 0.14) 0px 14px 21px 2px, rgba(0, 0, 0, 0.12) 0px 5px 26px 4px",
  "rgba(0, 0, 0, 0.2) 0px 8px 9px -5px, rgba(0, 0, 0, 0.14) 0px 15px 22px 2px, rgba(0, 0, 0, 0.12) 0px 6px 28px 5px",
  "rgba(0, 0, 0, 0.2) 0px 8px 10px -5px, rgba(0, 0, 0, 0.14) 0px 16px 24px 2px, rgba(0, 0, 0, 0.12) 0px 6px 30px 5px",
  "rgba(0, 0, 0, 0.2) 0px 8px 11px -5px, rgba(0, 0, 0, 0.14) 0px 17px 26px 2px, rgba(0, 0, 0, 0.12) 0px 6px 32px 5px",
  "rgba(0, 0, 0, 0.2) 0px 9px 11px -5px, rgba(0, 0, 0, 0.14) 0px 18px 28px 2px, rgba(0, 0, 0, 0.12) 0px 7px 34px 6px",
  "rgba(0, 0, 0, 0.2) 0px 9px 12px -6px, rgba(0, 0, 0, 0.14) 0px 19px 29px 2px, rgba(0, 0, 0, 0.12) 0px 7px 36px 6px",
  "rgba(0, 0, 0, 0.2) 0px 10px 13px -6px, rgba(0, 0, 0, 0.14) 0px 20px 31px 3px, rgba(0, 0, 0, 0.12) 0px 8px 38px 7px",
  "rgba(0, 0, 0, 0.2) 0px 10px 13px -6px, rgba(0, 0, 0, 0.14) 0px 21px 33px 3px, rgba(0, 0, 0, 0.12) 0px 8px 40px 7px",
  "rgba(0, 0, 0, 0.2) 0px 10px 14px -6px, rgba(0, 0, 0, 0.14) 0px 22px 35px 3px, rgba(0, 0, 0, 0.12) 0px 8px 42px 7px",
  "rgba(0, 0, 0, 0.2) 0px 11px 14px -7px, rgba(0, 0, 0, 0.14) 0px 23px 36px 3px, rgba(0, 0, 0, 0.12) 0px 9px 44px 8px",
  "rgba(0, 0, 0, 0.2) 0px 11px 15px -7px, rgba(0, 0, 0, 0.14) 0px 24px 38px 3px, rgba(0, 0, 0, 0.12) 0px 9px 46px 8px",
];

/** Layout measurements (px) read from the original at 1440 px wide. */
export const MM_LAYOUT = {
  promoBarHeight: 72,
  sidebarWidth: 270,
  headerHeight: 70,
  pageRadius: 24,
  pagePaddingTop: 48,
  contentMaxWidth: 1200,
} as const;

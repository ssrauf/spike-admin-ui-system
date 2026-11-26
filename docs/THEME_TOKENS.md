# Theme Tokens

Every visual value in the system (colour, type, radius, shadow, spacing) comes from a **token**. Tokens live in
`src/theme/tokens/` and `src/config/theme.config.ts`, and `src/theme/createAppTheme.ts` turns them into one MUI theme.
Change a token and every screen updates. Do not hard-code hex values in components; use the theme keys in the
**Use in code** columns.

All hex values were sampled from the 158 reference screenshots after converting them from the capture monitor's
ICC profile (BenQ GW2486TC) to sRGB, so they match what a browser renders. Values marked *measured* come straight
from the screenshots.

![Colour tokens: presets, status colours and neutrals](./assets/palette.svg)

*Generated from the token files by `npm run docs:palette`.*

| File | Owns |
|---|---|
| `src/config/theme.config.ts` | Customizer defaults (`DEFAULT_CUSTOMIZER`), layout constants (`LAYOUT`), brand identity (`BRAND`) |
| `src/theme/tokens/palette.ts` | Status colours, greys, text, backgrounds, divider, hover, nav caption, shadows (light and dark) |
| `src/theme/tokens/presets.ts` | Primary and secondary colour presets (6 original, 6 extra, plus a custom colour picker) |
| `src/theme/tokens/typography.ts` | Font families and the type scale |
| `src/theme/createAppTheme.ts` | Builds the MUI theme and global component overrides |
| `src/theme/mui-augment.d.ts` | TypeScript types for `theme.tokens` and custom palette keys |

---

## 1. Brand colours (presets)

`primary` and `secondary` come from the **active preset** (Settings drawer → Theme Colors). Each preset defines
`main` (buttons, active text, icons, chart series), `light` (tinted backgrounds of chips, active nav pills, icon
boxes) and `dark` (hover or pressed state), separately for light and dark mode.

### Original six swatches (*measured*, screenshot 145)

| Preset id | Label | `primary.main` | `primary.light` (light mode) | `primary.light` (dark mode) | `primary.dark` |
|---|---|---|---|---|---|
| `BLUE_THEME` (default) | Blue | `#0085DB` | `#E5F3FB` | `#253662` | `#0074BA` |
| `AQUA_THEME` | Aqua | `#0174BA` | `#EBF3FE` | `#103C65` | `#00639E` |
| `PURPLE_THEME` | Purple | `#763EBD` | `#F2ECF9` | `#26153C` | `#6E35B7` |
| `GREEN_THEME` | Green | `#097EA4` | `#E6F6FA` | `#0B3E49` | `#056B8C` |
| `CYAN_THEME` | Cyan | `#01C0C8` | `#EBF9FA` | `#003638` | `#00A9B0` |
| `ORANGE_THEME` | Orange | `#FA896B` | `#FDEDE8` | `#402E32` | `#F48162` |

In the reference UI, **secondary is a neutral grey**, not an accent colour. It is used by the Contacts badge,
the Notes and Account Setting active pills and the second pie-chart series. All six original presets share it:

| Token | Light mode | Dark mode |
|---|---|---|
| `secondary.main` | `#707A82` | `#707A82` |
| `secondary.light` | `#E7ECF0` | `#2A3747` |
| `secondary.dark` | `#5F6870` | `#5F6870` |

### Extra presets (added for other brands; they have a real accent secondary)

| Preset id | `primary.main` (light / dark mode) | `secondary.main` (light / dark mode) |
|---|---|---|
| `INDIGO_THEME` | `#4F46E5` / `#6366F1` | `#06B6D4` / `#22D3EE` |
| `ROSE_THEME` | `#E11D74` / `#EC4899` | `#7C3AED` / `#8B5CF6` |
| `EMERALD_THEME` | `#059669` / `#10B981` | `#0EA5E9` / `#38BDF8` |
| `AMBER_THEME` | `#D97706` / `#F59E0B` | `#2563EB` / `#3B82F6` |
| `SLATE_THEME` | `#334155` / `#94A3B8` | `#0EA5E9` / `#38BDF8` |
| `CRIMSON_THEME` | `#DC2626` / `#EF4444` | `#F59E0B` / `#FBBF24` |

### Custom colour (`CUSTOM_THEME`)

The Settings drawer has two colour pickers (primary and secondary). `buildCustomPreset()` derives the rest:

| Derived token | Formula |
|---|---|
| `light` (light mode) | `mix(main, '#FFFFFF', 0.90)` (90 % towards white) |
| `light` (dark mode) | `mix(main, '#111C2D', 0.72)` (72 % towards the dark paper colour) |
| `dark` | `mix(main, '#000000', 0.12)` |

**Add a preset:** copy one object in `THEME_PRESETS`, give it a new id and add that id to the `ThemePresetId`
union in `src/config/theme.config.ts`. The swatch appears in the Settings drawer automatically (in "Theme Colors"
when `original: true`, otherwise in "More Colors").

## 2. Status colours (shared by every preset)

| Key | `main` | `light` (light mode) | `light` (dark mode) | `dark` | Use in code |
|---|---|---|---|---|---|
| success | `#4BD08B` | `#DFFFF3` | `#1B3C47` | `#3CB476` | `success.main`, `success.light` |
| info | `#46CAEB` | `#E1F5FA` | `#223662` | `#2FB1D2` | `info.main`, `info.light` |
| warning | `#F8C076` | `#FFF6EA` | `#4D3929` | `#E6A853` | `warning.main`, `warning.light` |
| error | `#FB977D` | `#FFEDE9` | `#4B313D` | `#F27B5C` | `error.main`, `error.light` |

`contrastText` is `#FFFFFF` for all four. The tinted **icon box** pattern used across dashboards (a 45–48 px
rounded square with a coloured icon) is `bgcolor: '<key>.light'` with `color: '<key>.main'`.

## 3. Neutrals, text and surfaces

| Token | Light mode | Dark mode | Where it appears | Use in code |
|---|---|---|---|---|
| `text.primary` | `#111C2D` | `#EAEFF4` | Headings, body text, table values | `color: 'text.primary'` |
| `text.secondary` | `#707A82` | `#7C8FAC` | Subtitles, captions, muted labels | `color: 'text.secondary'` |
| `text.disabled` | `#A1AAB2` | `#5A6A85` | Disabled controls | `color: 'text.disabled'` |
| `background.default` | `#F0F5F9` | `#15273A` | Page background behind cards | `bgcolor: 'background.default'` |
| `background.paper` | `#FFFFFF` | `#111C2D` | Cards, sidebar, header, menus | `bgcolor: 'background.paper'` |
| `background.dark` | `#2A3547` | `#1B2A3F` | Dark banners and tooltips | `bgcolor: 'background.dark'` |
| `divider` | `#E5EAEF` | `#333F55` | Card dividers, table rows, borders | `borderColor: 'divider'` |
| `action.hover` | `#F6F9FC` | `#1E2C42` | Row, menu and list hover | `theme.tokens.hover` |
| nav caption | `#94979E` | `#888E97` | Sidebar section labels (HOME, APPS…) | `theme.tokens.navCaption` |

### Grey scale

| Key | Light mode | Dark mode |
|---|---|---|
| `grey.100` | `#F2F6FA` | `#333F55` |
| `grey.200` | `#EAEFF4` | `#465670` |
| `grey.300` | `#DFE5EF` | `#7C8FAC` |
| `grey.400` | `#7C8FAC` | `#DFE5EF` |
| `grey.500` | `#5A6A85` | `#EAEFF4` |
| `grey.600` | `#111C2D` | `#F2F6FA` |

Input borders use `grey.300` in light mode and `grey.200` in dark mode; on hover they use `grey.400` and `grey.300`.

## 4. Typography

Font: **Plus Jakarta Sans** (*measured*), bundled offline through `@fontsource/plus-jakarta-sans`. The Settings
drawer can switch to Inter or the system font stack and scale the whole type ramp (Font Size, 87.5–112.5 %).

| Variant | Size | Weight | Line height | Typical use |
|---|---|---|---|---|
| `h1` | 36 px (2.25rem) | 600 | 44 px | Auth and landing hero titles |
| `h2` | 30 px (1.875rem) | 600 | 36 px | Landing section titles |
| `h3` | 24 px (1.5rem) | 600 | 28 px | Large KPI numbers |
| `h4` | 21 px (1.3125rem) | 600 | 25.6 px | Page and breadcrumb titles |
| `h5` | 18 px (1.125rem) | 600 | 25.6 px | Card titles ("Payments", "Total Orders") |
| `h6` | 16 px (1rem) | 600 | 19.2 px | Sub-titles, list headings |
| `body1` | 14 px (0.875rem) | 400 | 21.3 px | Default text |
| `body2` | 12 px (0.75rem) | 400 | 16 px | Helper text, small captions |
| `subtitle1` / `subtitle2` | 14 px | 400 | normal | Card subtitles (usually `color: 'text.secondary'`) |
| `button` | 14 px | 500 | normal | All buttons (`textTransform: 'none'`) |
| `caption` | 12 px | 400 | normal | Footnotes, chart labels |
| `overline` | 12 px | 600 | normal | Small uppercase labels (letter-spacing 0.04em) |

Sidebar labels are 14 px / 400, sidebar captions 12 px / 600 uppercase, the logo word-mark 21 px / 600.

## 5. Shape, radius and shadows

| Token | Value | Notes |
|---|---|---|
| Global radius (`theme.shape.borderRadius`, `theme.tokens.radius`) | **18 px** default, 4–24 px slider | Cards, buttons, dialogs, chips |
| Input radius | `max(4, round(radius × 0.5))`, 9 px by default | Keeps text fields from looking like pills |
| Menus, popovers, alerts | `min(radius, 12)` | |
| Pagination items | `min(radius, 10)` | |
| Tooltip | 10 px | |

| Shadow token | Light mode | Dark mode | Used by |
|---|---|---|---|
| `card` | `0px 12px 30px -2px rgba(58,75,116,0.14)` | `0px 12px 30px -2px rgba(0,0,0,0.35)` | Every `Card` when Card With = Shadow |
| `dropdown` | `0px 7px 30px 0px rgba(90,114,123,0.11)` | `0px 7px 30px 0px rgba(0,0,0,0.45)` | Menus, popovers |
| `fab` | `0px 6px 16px rgba(0,133,219,0.35)` | `0px 6px 16px rgba(0,0,0,0.45)` | Settings gear button |
| `customizerOption` | `0px 6px 20px -4px rgba(58,75,116,0.16)` | `0px 6px 20px -4px rgba(0,0,0,0.5)` | Option cards in the Settings drawer |

When **Card With = Border**, cards drop the shadow and use `1px solid divider`.

## 6. Layout constants (`LAYOUT` in `src/config/theme.config.ts`)

| Constant | Value | Meaning |
|---|---|---|
| `sidebarWidth` | 270 | Full sidebar (floating white card) |
| `miniSidebarWidth` | 87 | Collapsed sidebar |
| `outerGap` | 20 | Gap between the browser edge and the floating sidebar and header |
| `headerHeight` | 70 | Top bar |
| `navItemHeight` | 50 | One sidebar pill |
| `boxedMaxWidth` | 1200 | Boxed container (content 1152 after 24 px padding) |
| `containerPadding` | 24 | Page container side padding |
| `customizerWidth` | 320 | Settings drawer |
| `horizontalNavHeight` | 64 | Top navigation bar in the horizontal layout |
| `mobileBreakpoint` | 1200 | Below this width the sidebar becomes a temporary drawer |

Breakpoints: `xs 0`, `sm 600`, `md 900`, `lg 1200`, `xl 1536`. Card content padding is **30 px** (*measured*).

## 7. Global component overrides (`createAppTheme.ts`)

| Component | Look |
|---|---|
| `MuiCard` | elevation 0, global radius, card shadow or 1 px divider border, smooth 0.25 s transitions |
| `MuiCardContent` | 30 px padding |
| `MuiCardHeader` | 18 px × 24 px padding, 18 px / 600 title |
| `MuiButton` | no elevation, global radius, no uppercase, 500 weight, 7 × 16 px padding (large 10 × 24, small 4 × 12) |
| `MuiChip` | 500 weight, 12 px text, global radius; small chips 22 px tall |
| `MuiOutlinedInput` | input radius, grey border, 12 × 14 px padding (small 8 × 14) |
| `MuiTableCell` | divider bottom border, 14 × 16 px padding; head 15 px / 600 |
| `MuiTab` | no uppercase, 500 weight, 48 px tall |
| `MuiTooltip` | `#111C2D` background (dark mode `grey.100`), 13 px, 10 px radius |
| `MuiMenu`, `MuiPopover` | dropdown shadow, `min(radius, 12)` radius |
| `MuiLinearProgress` | 5 px tall, 6 px radius, track = page background |
| `MuiAccordion` | no divider line, no shadow |
| Scrollbars | 7 px, thumb `text.secondary` at 35 % opacity |

## 8. Reading tokens in code

```tsx
import { useTheme } from '@mui/material/styles';

// Preferred: theme keys inside sx (follow presets and dark mode automatically)
<Box sx={{ bgcolor: 'primary.light', color: 'primary.main', borderRadius: 2 }} />

// Custom tokens (typed in src/theme/mui-augment.d.ts)
const theme = useTheme();
theme.tokens.radius;        // current global radius (px)
theme.tokens.cardStyle;     // 'shadow' | 'border'
theme.tokens.shadows.card;  // current card shadow string
theme.tokens.navCaption;    // sidebar caption colour
```

Note that in `sx`, `borderRadius: 2` means 2 × `theme.shape.borderRadius`. Use a string with units (`'8px'`) for an
exact radius.

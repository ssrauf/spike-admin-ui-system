# Module `materialm` — Materialm admin template (React + MUI port)

A second, self-contained design system, hand-ported from the open-source **Materialm Nuxt.js Free**
template by WrapPixel (see `vendor/materialm-nuxtjs-free/ATTRIBUTION.md` for source and licence
status: advertised as MIT, no LICENSE file in the GitHub repo — credit WrapPixel).

It does **not** share chrome with the Spike pages: every route is `layout: 'none'` and wraps itself in
`MaterialmLayout` (admin pages) or `AuthLayout` (login / register) and a nested MUI theme.

## Routes (all under `/materialm`)

| Path | Page file | Reference screenshot |
| --- | --- | --- |
| `/materialm/dashboard` | `pages/Dashboard.tsx` | `reference/materialm/dashboard.png` |
| `/materialm/ui/alerts` | `pages/Alerts.tsx` | `alerts.png` |
| `/materialm/ui/buttons` | `pages/Buttons.tsx` | `buttons.png` |
| `/materialm/ui/cards` | `pages/Cards.tsx` | `cards.png` |
| `/materialm/ui/tables` | `pages/Tables.tsx` | `tables.png` |
| `/materialm/pages/icons` | `pages/Icons.tsx` | `icons.png` |
| `/materialm/pages/sample-page` | `pages/SamplePage.tsx` | `sample-page.png` |
| `/materialm/utilities/shadow` | `pages/Shadow.tsx` | `shadow.png` |
| `/materialm/utilities/typography` | `pages/Typography.tsx` | `typography.png` |
| `/materialm/auth/login` | `pages/Login.tsx` | `login.png` |
| `/materialm/auth/register` | `pages/Register.tsx` | `register.png` |

## Folder map

```
materialm/
├─ config.ts                    switches + links (SHOW_PROMO_TOPBAR, VENDOR_LINKS, MM_BASE, MM_IMG)
├─ theme/
│  ├─ tokens.ts                 palette MM, tints, type scale, radii, shadows, 25 elevations, layout sizes
│  └─ MaterialmThemeProvider    nested MUI theme (Inter font, Vuetify breakpoints 600/960/1280/1920)
├─ layout/
│  ├─ MaterialmLayout.tsx       admin chrome (+ exported AuthLayout)
│  ├─ Sidebar.tsx               270px menu: NavGroup / NavItem / NavCollapse / UpgradeBox
│  ├─ Header.tsx                70px bar: bell, "Check Pro Template", profile menu
│  ├─ PromoTopbar.tsx           WrapPixel advertisement (hidden by default)
│  └─ Logo.tsx
├─ data/
│  ├─ sidebarItems.ts           MATERIALM_MENU (62 entries)
│  └─ dashboardData.ts          products, blog cards, earning reports
├─ components/
│  ├─ shared/   MButton · MChip · MAlert · VTable · UiCards (UiParentCard, UiChildCard)  — the Vuetify look-alikes
│  ├─ dashboards/  SalesProfit · TotalFollowers · TotalIncome · PopularProducts · EarningReport · BlogCards
│  ├─ alerts/ buttons/ cards/ tables/ typography/   one component per demo group of the original
│  └─ auth/AuthForms.tsx        LoginCard · RegisterCard · LabeledField
├─ pages/                       one default-exported page per route
├─ images.ts                    image slots (ids `materialm.*`)
└─ routes.tsx
```

## Primitives you will reuse

| Component | Replaces (Vuetify) | Key props |
| --- | --- | --- |
| `MButton` | `v-btn` | `variant` elevated/flat/tonal/outlined/text/plain · `color` · `size` x-small…x-large · `icon` · `rounded="pill"` · `block` · `to`/`href` |
| `MChip` | `v-chip` | `variant` tonal/flat · `color` · `size` x-small/small/default |
| `MAlert` | `v-alert` | `variant` tonal/flat · `color` (success/info/warning/error) · `border="start"` · `title` · `closable` |
| `VTable` | `v-table` | `dark` · `fixedHeader` · `height` · `variant="revenue"` |
| `UiParentCard` / `UiChildCard` | page section cards | `title` · `action` |

## Customising

* Colours, fonts, radii, shadows → `theme/tokens.ts` (single source; the MUI theme and all components read it).
* Show the vendor promo bar → `SHOW_PROMO_TOPBAR = true` in `config.ts`.
* Sidebar entries → `data/sidebarItems.ts`. Sample data → `data/dashboardData.ts`.
* Images → drop a file on the `suggestedPath` in `images.ts`; see `docs/IMAGE_SPECIFICATIONS.md`.

## Known deliberate deviations from the original

* The WrapPixel promo bar and the Nuxt devtools badge are not reproduced by default.
* The three-dot menu icon in the Popular Products rows is `textSecondary` (the original uses `grey100`,
  which is nearly invisible on white).
* The original typo "Remeber this Device" is kept on the login form, so screenshots match.
* "Pro" menu items link to the vendor's Pro demo in a new tab (no pages are created for them).
* The free template's dev build does not define several utility classes used in its markup (`font-weight-semibold`,
  `textSecondary`, `text-12`, `text-muted`), so in the screenshots, e.g. the Earning Reports titles and the Cards demo
  buttons render plain. The port applies the evidently intended styles (semibold titles, muted 12px subtitles, orange text buttons).
* Disabled solid buttons use `#e0e0e0` (Vuetify's 12% underlay) — matches the screenshots.
* Dashboard chart y-axis is pinned to 0/30/60/90 to match the original's tick labels.

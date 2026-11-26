# Layout Shell

The **shell** is everything around a page: the floating sidebar, the header with its five dropdowns, the
horizontal navigation, the Settings gear and drawer, and the welcome toast. Every page module renders inside it.
All dimensions below were measured on the 1920 px reference captures (1 screenshot pixel = 1 CSS pixel) and are
tuned so the rebuilt shell lands within 1–3 px of the references.

| Reference | Shows |
|---|---|
| `002` / `003` | Dashboard, light and dark, full sidebar, boxed container; `003` also shows the welcome toast |
| `001`, `152`, `157` | Mini (collapsed) sidebar |
| `006`–`010` | Sidebar scrolled through every menu section (light and dark) |
| `144`–`146` | Settings gear and drawer |
| `147`–`151` | Profile, Notifications, Cart, Language and Search dropdowns |

```
src/layouts/
├── blank/BlankLayout.tsx              auth, error, maintenance and landing pages (no chrome)
└── full/
    ├── FullLayout.tsx                 sidebar + header + container + customizer + welcome toast
    ├── vertical/
    │   ├── sidebar/
    │   │   ├── MenuItems.ts           ★ the menu: sections, labels, icons, links, badges, active tints
    │   │   ├── Sidebar.tsx            floating card, full / mini / mobile drawer, hover-expand
    │   │   ├── SidebarItems.tsx       renders MenuItems, active-route matching
    │   │   ├── NavItems.tsx           NavGroup (caption), NavItem (pill), NavCollapse (group); NAV geometry
    │   │   └── SidebarProfile.tsx     bottom profile card (avatar, name, role, logout)
    │   └── header/
    │       ├── Header.tsx             header bar layout
    │       ├── HeaderParts.tsx        shared header button and dropdown primitives
    │       ├── Search.tsx             "Try to searching" pill → Quick Page Links popover
    │       ├── Language.tsx           flag button → language menu
    │       ├── Cart.tsx               cart button → Shopping Cart drawer
    │       ├── Notifications.tsx      bell → Notifications menu
    │       ├── Profile.tsx            avatar + name → User Profile menu
    │       └── data.ts                demo content of the dropdowns (edit freely)
    ├── horizontal/HorizontalNav.tsx   top navigation bar (Layout Type = Horizontal)
    └── shared/
        ├── customizer/                Settings gear + drawer (see CUSTOMIZER.md)
        ├── logo/Logo.tsx              rocket mark + "Spike Admin" word-mark
        └── welcome/WelcomeSnackbar.tsx  "Welcome To Spike" toast (once per session)
```

## 1. Page frame

| Element | Measurement |
|---|---|
| Page background | `background.default` (`#F0F5F9` light, `#15273A` dark) |
| Outer gap | 20 px between the viewport and the floating sidebar and header (`LAYOUT.outerGap`) |
| Sidebar card | 270 px wide (`LAYOUT.sidebarWidth`), full height minus 2 × 20 px, `background.paper`, global radius, card shadow |
| Content area | Starts at the sidebar's right edge and ends 20 px before the viewport edge |
| Container | Boxed: max-width 1200 px with 24 px padding (1152 px content), centred. Full: fluid with 24 px padding |
| Header card | Inside the container, 70 px tall (`LAYOUT.headerHeight`), 20 px from the top |
| Below 1200 px | Sidebar becomes a temporary drawer, opened by the hamburger |

## 2. Sidebar

### Logo row

Rocket mark (`SpikeLogoMark`, 32 × 32 px, re-tints with the primary colour) followed by the "Spike Admin" word-mark
at 21 px / 600, 12 px gap; row padding 19 px horizontal and 4 px bottom.

### Menu geometry (`NAV` in `NavItems.tsx`)

| Element | Value |
|---|---|
| Section caption | 12 px / 600 uppercase, colour `tokens.navCaption`, 30 px top margin (26 px for the first), 10 px bottom, line height 26 px, 30 px left inset |
| Item pill | 50 px tall, 2 px gap; starts flush with the sidebar's left edge and stops 24 px before its right edge; right side fully rounded |
| Icon | 24 px Solar icon, 30 px from the sidebar edge |
| Label | 14 px / 400, 73 px from the sidebar edge |
| Child item | 6 px dot at 50 px, label at 82 px; active child = 600 weight with a dark dot (no pill) |
| Badge | 22 px round chip (Contacts "2" grey, Chip "9" error) or an outlined pill ("outline") |
| Mini sidebar | 87 px wide; captions become "…"; labels hidden; hovering expands it to full width as an overlay |

### Active tints

Each menu item has its own active colour, sampled from the references and set with `color` in `MenuItems.ts`. The
active pill uses `<color>.light` as background and `<color>.main` for label and icon (`activeText: 'accent'`).
`activeText: 'icon'` tints only the icon (Pricing); `activeText: 'neutral'` keeps label and icon dark (MUI
Charts, MUI Trees, React Table groups).

| Item | Active colour | Item | Active colour |
|---|---|---|---|
| Dashboard 1 | primary | Tables: Basic | success |
| Users v2 | success | Tables: Collapsible | warning |
| Invoice | warning | Tables: Enhanced | error |
| Roll Base Access | success | Tables: Fixed Header | info |
| FAQ | success | Tables: Pagination | primary |
| Account Setting | secondary | Tables: Search | secondary |
| Notes | secondary | Ui Components | warning |
| Calendar | success | Charts: Line | info |
| Widgets | error | Charts: Gradient | primary |
| Form Elements | info | Charts: Area | secondary |
| Charts: Candlestick | warning | Charts: Column | error |
| Charts: Doughnut & Pie | info | | |

### Profile card

At the bottom of the sidebar: 82 px tall, 24 px from the sidebar edges and bottom, `primary.light` background,
40 px avatar (`shell.user.avatar`), "Mike" 16 px / 600 and "Admin" 14 px muted, and a primary logout icon button
(`solar:logout-line-duotone`).

### Editing the menu

`MenuItems.ts` is the single source of truth for both the vertical sidebar and the horizontal navigation. Its
header comment documents every field (`href`, `children`, `color`, `activeText`, `chip`, `chipColor`, `variant`,
`subtitle`, `disabled`, `external`). Menu links whose page was not part of the screenshots open the
**NotCaptured** page, which explains that the reference did not include that screen.

## 3. Header (screenshot 002, crops 147–151)

Left to right: hamburger, flexible space, search pill, then a row of icon buttons at a 57 px pitch, then the
profile button.

| Element | Measurement | Icon |
|---|---|---|
| Hamburger | 24 px from the card's left edge | `solar:list-line-duotone` |
| Search pill | 178 × 42 px, radius 20, divider border, 20 px icon and "Try to searching" (14 px, muted) | `solar:magnifier-linear` |
| Language | 20 px round flag | `public/images/flags/*.svg` |
| Cart | Badge "0" in primary | `solar:cart-3-line-duotone` |
| Theme toggle | Moon in light mode, sun in dark mode | `solar:moon-line-duotone` / `solar:sun-2-line-duotone` |
| Notifications | Green status dot | `solar:bell-bing-line-duotone` |
| Profile | 45 px avatar, "Mike Nielsen" 16 px / 600, "Admin" 14 px muted; 40 px right padding | `shell.user.avatar` |

### Dropdowns

| Dropdown | Size and layout | Reference |
|---|---|---|
| **User Profile** | 360 px wide, 32 px side padding, 42 px top, 40 px bottom. "User Profile" 18 px / 600 (26 px gap), 95 px avatar, name 16 px / 600, role, mail icon with `info@spike.com`, divider, three 77 px rows with 45 px tinted icon boxes (radius 8): My Profile (primary, `solar:wallet-2-line-duotone`), My Inbox (success, `solar:shield-minimalistic-line-duotone`), My Tasks (error, `solar:card-2-line-duotone`); full-width "Log out" contained pill | `147` |
| **Notifications** | 360 px wide, 32 px side padding. Title 18 px / 600 with a "5 new" primary chip; five 80 px rows with 48 px avatars, title and subtitle; full-width outlined "See all Notifications" pill | `148` |
| **Shopping Cart** | Right drawer, 24 px padding. "Shopping Cart" 18 px / 600 with close (×), 27 px top; empty-state illustration 200 px wide (`shell.cart.empty`); "Cart is Empty" 18 px / 600 centred; "Go back to Shopping" contained pill | `149` |
| **Language** | 200 px wide, 53 px rows with 20 px flags: English (UK), 中国人 (Chinese), français (French), عربي (Arabic) | `150` |
| **Quick Page Links** | 528 px wide. 438 × 44 px search input with close (×), divider, "Quick Page Links" 18 px / 600, then a scrolling list (about 585 px) of 53 px rows with a 14 px title and 12 px path | `151` |

Dropdown content (names, notifications, quick links) is demo data in `header/data.ts`.

## 4. Horizontal layout

With **Layout Type = Horizontal**, the sidebar is replaced by `HorizontalNav.tsx`: a 64 px bar below the header,
built from the same `MenuItems.ts`. Every section caption (Home, Apps, Pages…) becomes a top-level button; hovering
opens a dropdown with that section's items, and nested groups open as fly-out sub-menus. The active section is
tinted with the primary colour. In this layout the header shows the logo instead of the hamburger.

## 5. Welcome toast (screenshot 003)

A filled primary toast at the top-right (about 292 × 68 px): info icon, "Welcome To Spike" 14 px / 500, "Easy to
customize the Template!!!" 12 px, close (×). It is shown once per browser session
(`sessionStorage['spike-ui-system:welcome-shown']`).

## 6. Dark mode and RTL

Dark mode swaps the palette (see THEME_TOKENS.md). The sidebar, header and menus use `background.paper`
(`#111C2D`) on a `#15273A` page, and the captions become `#888E97`. RTL (Theme Direction) mirrors the whole shell
through `stylis-plugin-rtl` and `<html dir="rtl">`: the sidebar docks right and the gear and Settings drawer move
left.

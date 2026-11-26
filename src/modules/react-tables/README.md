# Module: react-tables — React (TanStack) tables

## Pages

| Route | Page file | Screenshots | Layout |
|---|---|---|---|
| `/react-tables/dense` | `pages/DensePage.tsx` | 084 | full |
| `/react-tables/filter` | `pages/FilterPage.tsx` | 085, 086 | full |
| `/react-tables/row-selection` | `pages/RowSelectionPage.tsx` | 087 | full |
| `/react-tables/pagination` | `pages/PaginationPage.tsx` | 088 | full |
| `/react-tables/sorting` | `pages/SortingPage.tsx` | 089 | full |
| `/react-tables/column-visibility` | `pages/ColumnVisibilityPage.tsx` | 090 | full |
| `/react-tables/drag-n-drop` | `pages/DragDropPage.tsx` | 091 | full |
| `/react-tables/editable` | `pages/EditablePage.tsx` | 092 | full |
| `/react-tables/empty` | `pages/EmptyPage.tsx` | 093 | full |
| `/react-tables/expanding` | `pages/ExpandingPage.tsx` | 094 | full |
| `/react-tables/sticky` | `pages/StickyPage.tsx` | 095 | full |

## Screenshot analysis

### 084 — Dense Table (`/react-tables/dense`)
- Layout: admin shell, breadcrumb card, then a single table card approximately 936px wide. The table card has a 54px title/download row, a 68px action strip, and compact 49px body rows.
- Elements: `Dense Table` title; blue `Toggle Density` button; columns `Customer`, `Status`, `Email Address`, `Teams`; six rows: Olivia Rhye / `@rhye`, Barbara Steele / `@steele`, Leonard Gordon / `@gordon`, Evelyn Pope / `@pope`, Tommy Garza / `@garza`, Isabel Vasquez / `@vasquez`. Active/offline pills and colored team chips match the supplied state.
- Interactions: toggle density button is present as the density control; download icon is available in the card header.
- Images: `react-tables.avatar.olivia`, `.barbara`, `.leonard`, `.evelyn`, `.tommy`, `.isabel`.

### 085 — Filter Table (`/react-tables/filter` initial viewport)
- Layout: breadcrumb followed by one table card. Header columns are `Invoice`, `Status`, `Customer`, `Progress`; the second header row contains invoice/status/customer/progress filters.
- Elements: rows begin `INV-3066` through `INV-3073`, with Paid, Cancelled, Refunded, and progress bars (60%, 30%, 45%, 15%, 20%, 65%, 45%, 54%). Customer cells show avatar, name, and role.
- Interactions: invoice/customer/progress text fields and status dropdown afford filtering; sorting infrastructure is shared with the TanStack table.
- Images: `react-tables.avatar.sunil`, `.andrew`, `.christopher`, `.nirav`, `.micheal`.

### 086 — Filter Table (scrolled state)
- Layout: same `/react-tables/filter` route after vertical scrolling. The header is out of the viewport while lower rows and the footer are visible.
- Elements: lower invoice rows through `INV-3075`; footer reads `Force Rerender`, `15 Rows`, `Page 1 of 2 | Go to page:`, page field, page-size select, and first/previous/next/last controls.
- Interactions: footer controls are functional-looking MUI controls; the filter state is retained while scrolling.
- Images: same avatar slots as 085.

### 087 — Row Selection Table (`/react-tables/row-selection`)
- Layout: one 936px card with title/download header and a checkbox column. Five normal-height rows.
- Elements: headers `Users`, `Project Name`, `Team`, `Status`, `Budget`; rows Sunil Joshi / Elite Admin / `$3.9k`, Andrew McDownland / Real Homes WP Theme / `$24.5k`, Christopher Jamil / MedicalPro WP Theme / `$12.8k`, Nirav Joshi / Hosting Press HTML / `$2.4k`, Micheal Doe / Helping Hands WP Theme / `$9.3k`. Team initials are stacked circles and statuses are Active, Pending, Completed, Active, Cancel.
- Interactions: each row checkbox toggles selection; header checkbox is shown for select-all affordance.
- Images: `react-tables.avatar.sunil`, `.andrew`, `.christopher`, `.nirav`, `.micheal`.

### 088 — Pagination Table (`/react-tables/pagination`)
- Layout: pagination table is shown in a scrolled browser state. The card contains project/member rows and a footer.
- Elements: visible rows include Barbara Steele / Adminpro admin / cancel, Isabel Vasquez / Modernize admin / pending, Olivia Rhye / Xtreme admin / active, Barbara Steele again, Leonard Gordon / Monster admin / active, Evelyn Pope / Materialpro admin / pending, Leonard Gordon again, Evelyn Pope again, Tommy Garza / Elegant admin / cancel. Footer shows `17 Rows`, page 1 of 2, go-to-page field, 10-row selector, and arrow controls.
- Interactions: page-size select and navigation buttons are rendered as controls; force rerender button is present.
- Images: `react-tables.avatar.barbara`, `.isabel`, `.olivia`, `.leonard`, `.evelyn`, `.tommy`.

### 089 — Sorting Table (`/react-tables/sorting`)
- Layout: one invoice table card, 54px header and 56px body rows; the viewport shows the first eight invoice rows.
- Elements: `Invoice`, `Status`, `Customer`, `Progress`; rows begin INV-3066 through INV-3073 with the exact customer names, roles, statuses, and percentages from the reference.
- Interactions: clicking the Status header toggles TanStack sorting state.
- Images: `react-tables.avatar.sunil`, `.andrew`, `.christopher`, `.nirav`, `.micheal`.

### 090 — Column Visibility Table (`/react-tables/column-visibility`)
- Layout: a compact controls strip sits below the card header, followed by a five-row project table.
- Elements: checked controls `Toggle All`, `imgsrc`, `pname`, `teams`, `status`, `budget`; table columns `Users`, `Project Name`, `Team`, `Status`, `Budget`; five project rows and budgets `$3.9k`, `$24.5k`, `$12.8k`, `$2.4k`, `$9.3k`.
- Interactions: each checkbox hides/shows its corresponding column; Toggle All switches the full set.
- Images: `react-tables.avatar.sunil`, `.andrew`, `.christopher`, `.nirav`, `.micheal`.

### 091 — Drag & Drop Table (`/react-tables/drag-n-drop`)
- Layout: two stacked cards. The first is `Row Drag & Drop Table`; the second begins `Column drag & drop Table` and continues below the viewport.
- Elements: first table has grip glyphs, Users, Project Name, Team, Status, Budget and five project rows. Second table repeats the same data with ellipsis-style column affordance represented by its compact header.
- Interactions: clicking the row-drag table cycles the first row to the end, providing a cheap deterministic reorder interaction.
- Images: `react-tables.avatar.sunil`, `.andrew`, `.christopher`, `.nirav`, `.micheal`.

### 092 — Editable Table (`/react-tables/editable`)
- Layout: single table card with `User`, `Project Name`, `Status`, `edit` columns and normal-height rows.
- Elements: Olivia Rhye, Barbara Steele, Isabel Vasquez, Olivia Rhye, Barbara Steele, Leonard Gordon, Evelyn Pope, Leonard Gordon; projects Xtreme admin, Adminpro admin, Modernize admin, Monster admin, Materialpro admin; active/cancel/pending chips; blue pencil actions.
- Interactions: project names are inline text fields and commit their value on blur; pencil buttons are visible affordances.
- Images: `react-tables.avatar.olivia`, `.barbara`, `.isabel`, `.leonard`, `.evelyn`.

### 093 — Empty Table (`/react-tables/empty`)
- Layout: table card includes a search field, a seven-column filter row, 190px empty body, and a final header row.
- Elements: `search 0 records...`; filters `Users`, `Name`, `Post`, `Project Name`, `Teams`, `Status`, `Budget` with placeholders `Search imgs`, `Search name`, `Search post`, `Search pname`, `Search teams`, `Search status`, `Search budget`; centered yellow folder/question illustration; bottom headings repeat the seven columns.
- Interactions: all filters are editable MUI fields.
- Images: `react-tables.empty.illustration`.

### 094 — Expanding Table (`/react-tables/expanding`)
- Layout: one project table card with an expanded first row. The expanded details occupy a wide full-row panel before the remaining rows.
- Elements: headers Users, Project Name, Team, Status, Budget; Sunil Joshi starts expanded. Details include Avatar, Name, Post, Project Name, Status chip, Teams, and Budget. Remaining rows begin Andrew McDownland and Christopher Jamil.
- Interactions: chevron toggles expand/collapse; first row is open initially to match the reference.
- Images: `react-tables.avatar.sunil`, `.andrew`, `.christopher`, `.nirav`, `.micheal`.

### 095 — Sticky Table (`/react-tables/sticky`)
- Layout: one table card with a constrained approximately 280px internal scroll area and a sticky header.
- Elements: Users, Project Name, Team, Status, Budget; visible rows Sunil Joshi, Andrew McDownland, Christopher Jamil, Nirav Joshi with the supplied projects, team initials, status chips, and budgets. A narrow internal scrollbar is visible at the right edge.
- Interactions: scroll inside the table while the header remains fixed.
- Images: `react-tables.avatar.sunil`, `.andrew`, `.christopher`, `.nirav`.

## Components

| Component | File | Used on | Customise |
|---|---|---|---|
| ReactTablePage / PageFrame | `components/TableVisuals.tsx` | all routes | Add a `TableKind` branch for a new page title/breadcrumb. |
| ProjectTable | `components/TableVisuals.tsx` | row selection, pagination, visibility, drag/drop, editable, expanding, sticky | Change column visibility, row height, or TanStack row model here. |
| InvoiceTable | `components/TableVisuals.tsx` | filter, sorting | Change invoice filters, sort state, progress rendering, or row data. |
| DenseTable | `components/TableVisuals.tsx` | dense | Change compact rows and customer/team columns. |
| StatusChip / TeamStack / AvatarCell / ProgressCell | `components/TableVisuals.tsx` | all data tables | Keep palette-based tones and adjust shared cell geometry. |
| table data | `data/tableData.ts` | all routes | Copy exact screenshot data here. |

## Customisation notes

- Replace SVG artwork at `public/images/react-tables/` without changing slot IDs; `images.ts` is the single source of display/recommended sizes and purposes.
- All page colors use theme palette keys (`success`, `warning`, `info`, `error`, `secondary`, `primary`, `text`, `divider`, and `grey`) so dark mode, presets, and RTL inherit the core shell behavior.
- The table implementation uses `@tanstack/react-table` for core row models, filtered invoice rows, and sorting state; the rest of the interactions are deliberately lightweight local React state.
- Card and shell spacing is inherited from `PageContainer`, `Breadcrumb`, MUI `Card`, and the existing full layout. Tunable measured constants are at the top of `components/TableVisuals.tsx`.

## Fix-pass notes (2026-11-25)

- Replaced placeholder avatar artwork with cropped reference assets under `public/images/react-tables/` and pointed the image registry at those local JPEG/PNG files.
- Corrected dense-table team labels/statuses, pagination row order, editable row order, drag/drop second-table row count, and the empty-table field labels.
- Tuned shared table geometry to the measured 34px avatars, 56px regular rows, 49px dense rows, fixed column layout, and 54px card headers.
- Added `reference/shot-states/react-tables.json` with the pagination scrolled-state override for shot 088. Shot 086 retains the global `scroll: auto` state.

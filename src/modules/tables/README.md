# Module: tables — MUI tables

## Pages
| Route | Page file | Screenshots | Layout |
|---|---|---|---|
| `/tables/basic` | `pages/BasicPage.tsx` | 073, 074, 075 | full |
| `/tables/collapsible` | `pages/CollapsiblePage.tsx` | 076, 077 | full |
| `/tables/enhanced` | `pages/EnhancedPage.tsx` | 078, 079 | full |
| `/tables/fixed-header` | `pages/FixedHeaderPage.tsx` | 080 | full |
| `/tables/pagination` | `pages/PaginationPage.tsx` | 081 | full |
| `/tables/search` | `pages/SearchPage.tsx` | 082, 083 | full |

## Screenshot analysis
### 073 — Basic Table, top of page
- Layout: full admin shell; centered ~936px content column. White breadcrumb card is ~68px tall, followed by a ParentCard titled “Basic Table”.
- Elements: first table columns are Users, Project Name, Team, Status, Budget. Five rows show Sunil Joshi, Andrew McDownland, Christopher Jamil, Nirav Joshi, and Micheal Doe. Team cells use overlapping circular initials and soft status chips.
- Interactions: sidebar Basic item highlighted; shell search, language, cart, theme, notification, user menu, and customizer remain core-owned.
- Images: no required image slots; avatars are palette-based initials to keep this table portable.

### 074 — Basic Table, scrolled middle
- Layout: same route and card, captured after vertical scroll. The second user table is visible with User, Project Name, Users, Status, and overflow action columns.
- Elements: Olivia Rhye, Barbara Steele, Leonard Gordon, Evelyn Pope, Tommy Garza, and Isabel Vasquez rows; subsequent Customer table begins at the bottom.
- Interactions: overflow buttons are available per row; rows highlight on hover.
- Images: no module image slots.

### 075 — Basic Table, scrolled lower
- Layout: same route and shell state, lower content after scroll.
- Elements: Invoice table shows INV-3066 through INV-3071, status chips, customer identity, progress bars, and percentage labels. Authors table begins below with author/course/user information.
- Interactions: row overflow buttons are available.
- Images: no module image slots.

### 076 — Collapsible Table, closed rows
- Layout: centered breadcrumb plus ParentCard titled “Collapsible”; six-column table with a 60px expand-control column.
- Elements: four products with 72×56px thumbnails, product/customer/inventory/price/items fields. Inventory uses green “In Stock” and coral “Out of Stock” chips.
- Interactions: each chevron expands a product’s history; Collapsible sidebar item highlighted.
- Images: `tables.product.butterscotch`, `tables.product.tomato`, `tables.product.gucci`, `tables.product.lamp`; reference crops live in `public/images/tables/`.

### 077 — Collapsible Table, expanded tomato history
- Layout: same route and card, with the second product expanded.
- Elements: light inset History strip and rows dated 2021-02-05 and 2021-02-02; columns Date, Customer, Amount, Total price ($).
- Interactions: second row uses an up chevron and can be collapsed.
- Images: same four product slots as 076; the capture state expands the tomato row via its product-specific chevron.

### 078 — Enhanced Table, compact state
- Layout: Enhanced Table breadcrumb and ParentCard; filter heading above a dense five-row table.
- Elements: select-all checkbox, Team Lead, Project Name, Team, Status, Weeks, Budget; rows use Sunil Joshi through Micheal Doe. Footer reads “Rows per page: 5” and “1–5 of 10”.
- Interactions: Team Lead sorts, row checkboxes select, filter icon is available, Dense padding is off/on depending on capture state.
- Images: no module image slots.

### 079 — Enhanced Table, relaxed state
- Layout: same Enhanced route with the opposite Dense padding state.
- Elements: row heights increase while all labels and values stay identical to 078.
- Interactions: Dense padding switch changes table density immediately.
- Images: no module image slots.

### 080 — Fixed Header Table
- Layout: ParentCard titled “Fixed Header Table”; inner scroll area is ~356px tall.
- Elements: sticky Products, Review, Earnings, Action header; four product rows with review progress bars and earnings values; trash icons in Action.
- Interactions: inner area scrolls while header stays fixed.
- Images: four `tables.product.*` slots at 72×56px.

### 081 — Pagination Table
- Layout: centered breadcrumb and ParentCard, six-column order table with a compact footer.
- Elements: five orders, Andrew McDownland/Christopher Jamil/John Deo customers, items, total, date, and Completed/Pending chips. Footer reads “Rows per page: 5” and “1–5 of 9”.
- Interactions: first/previous/next/last pagination icon buttons are wired; customer rows are visual-only.
- Images: no module image slots; customer marks are palette avatars.

### 082 — Search Table, relaxed state
- Layout: Search Product field (174×30px) and filter icon above a white six-column card table.
- Elements: five products, dates, status dots, prices, and overflow actions; footer reads “Rows per page: 5” and “1–5 of 12”.
- Interactions: search filters by product/category, row checkboxes select, Dense padding switch is interactive.
- Images: `tables.search.teddy`, `tables.search.laptop`, `tables.search.console`, `tables.search.headphone`, `tables.search.dino`.

### 083 — Search Table, dense state
- Layout: same Search route with reduced row padding.
- Elements: same five product rows and controls as 082, with denser vertical rhythm.
- Interactions: search and Dense padding switch remain wired.
- Images: same five search product slots as 082; the capture state enables Dense padding for this shot.

## Components
| Component | File | Used on | Customise |
|---|---|---|---|
| `TablePageFrame` | `components/TableParts.tsx` | all pages | content max width, breadcrumb geometry |
| `TableCard` | `components/TableParts.tsx` | all pages | ParentCard title/body spacing |
| `BasicUsersTable` | `components/TableParts.tsx` | Basic, reusable enhanced patterns | user columns and density |
| `InvoiceTable`, `AuthorsTable` | `components/TableParts.tsx` | Basic | lower Basic sections |
| `FixedHeaderTable` | `components/TableParts.tsx` | Fixed Header | sticky viewport and product rows |
| `ProductImage`, `StatusChip`, `DenseToggle` | `components/TableParts.tsx` | multiple pages | image size, chip tint, density |

## Customisation notes
All mock values live in `data/tableData.ts`. All image requirements are declared once in `images.ts`; upload replacements to the listed `public/images/tables/` suggested paths without changing page code. Colours use theme palette keys so light/dark presets and RTL continue to work. The current shared dev preview is blocked by an unrelated `react-tables` route importing a missing `EditablePage`; the tables module itself has no filtered TypeScript errors.

# Module: dashboards — Dashboard 1

## Pages

| Route | Page file | Screenshots | Layout |
|---|---|---|---|
| `/` | `pages/DashboardPage.tsx` | 001, 002, 003, 004, 005, 006, 007, 008, 009, 157 | full |

The screenshots all show the same bare-domain dashboard route in different shell states. The shell owns the sidebar, header, theme mode, mini-sidebar hover state, customizer and long-page scrolling; this module owns the dashboard content below the header.

## Screenshot analysis

### 001 — mini sidebar, light Dashboard 1 top
- Layout: viewport content is the boxed dashboard with a mini sidebar at the left. The first content row is a three-column grid: Payments / Products at left, Congratulations Mike / Total Orders in the wider centre, and Latest Deal / Customers at right. Cards have rounded corners, white surfaces and approximately 20px gaps.
- Elements: Payments shows `12,389`, `Last 7 days`, `-3.08%`, seven blue vertical bars labelled M T W T F S S, Paypal 52% and Credit Card 48%. Products shows `432`, `+26.5%`, a blue/cyan/coral/yellow ring and `$18k Profit more than month`. Congratulations Mike says `You have done 38% more sales` and lists 64 new orders / Processing, 4 orders / On hold and 12 orders / Delivered beside the person-with-laptop illustration. Total Orders says `Weekly order updates`, has a March 2025 selector and two smooth lines from Mon to Sun with a 0k–32k axis. Latest Deal shows `$98,500`, `$1,22,900`, `Coupons used: 18/22`, `86.5%` and Recent Purchasers. Customers shows `6,380`, `+26.5%`, the small smooth line and April 07 - April 14 / Last Week values.
- Interactions: header controls belong to the shell. The March selector is a working MUI select; product/review overflow controls are buttons. The lower Products table begins at the bottom of the capture.
- Images: `dashboards.welcome.illustration`, `dashboards.product.*`, and shell avatar slots for purchaser faces.

### 002 — full sidebar, light Dashboard 1 top
- Layout: same dashboard content as 001, but the full 270px shell sidebar is visible with Dashboard 1 highlighted. The top row starts below the floating header, and the lower Visit From USA / Products row is just visible.
- Elements: all 001 cards and exact values remain visible. Sidebar labels visible in the reference are Home, Dashboard 1, Dashboard 2, Frontend Pages, Apps, Contacts, Blog, Ecommerce, Chats, Users, Users v2, Notes, Calendar and Mike / Admin.
- Interactions: full sidebar and header controls are shell-owned. Dashboard content remains static except the select and action buttons.
- Images: same as 001.

### 003 — full sidebar, dark mode, welcome snackbar
- Layout: same 3-column grid and card geometry as 002, with dark background/card surfaces and light text. The blue `Welcome to Spike` snackbar is open at the upper-right.
- Elements: chart lines, donut segments, progress bars, status tints and card labels are re-tinted from theme palette tokens; no dashboard-specific dark-mode branch is required. The snackbar belongs to the core shell.
- Interactions: shell theme toggle and snackbar close are shell-owned; the dashboard selector remains usable.
- Images: the transparent hero and product slots keep their dimensions in dark mode.

### 004 — dark mode, scrolled map/products/reviews start
- Layout: page is scrolled to the lower two-column row. Visit From USA is a narrow card at left; Products is a wider card at right. Latest reviews begins below.
- Elements: Visit From USA says `Top locations`, shows the USA map and LA 28%, NY 21%, AT 18%, CA 12% progress rows. Products columns are Products, Payment and Status with five rows: iPhone 13 pro max–Pacific Blue–128GB..., Apple MacBook Pro 13 inch–M1–8/256GB–..., PlayStation 5 DualSense Wireless Controller, Amazon Basics Mesh, Mid-Back, Swivel Offic..., and Sony X85J 75 Inch Sony 4K Ultra HD LED Smart.... Payment labels and progress lines match the data file; statuses are Confirmed, Pending, Cancelled, Pending and Confirmed.
- Interactions: product overflow buttons are available. Latest reviews header and search/filter controls begin below the row.
- Images: `dashboards.map.usa` and all five product slots.

### 005 — light mode, Latest reviews table
- Layout: dark reference shell with the viewport at the Latest reviews section; the header is partially visible above. The review card spans the content width with a compact table and a pagination footer.
- Elements: title `Latest reviews`, subtitle `Reviewd received across all channels` (the screenshot’s spelling), Search Product input, filter icon, checkbox column, Products, Customer, Reviews, Status, Date and Action headers. Five visible rows are Arlene McCoy / Nov 16 / Confirmed, Jerome Bell / Nov 14 / Pending, Jacob Jones / Nov 16 / Confirmed, Annette Black / Nov 20 / Confirmed and Albert Flores / Nov 22 / Pending. Each row includes a product thumbnail, customer email, three filled stars plus two empty stars, truncated review text and a vertical action menu. Footer says Rows per page: 5, 1–5 of 10 with previous/next controls.
- Interactions: search filters rows, header and row checkboxes select rows, status chips and pagination controls work, while overflow buttons are present.
- Images: five product slots and shell user avatar slots for customer faces.

### 006 — dark mode, Latest reviews with Users v2 sidebar expanded
- Layout: same review card as 005, with the dark shell and the Users v2 menu expanded. The sidebar expansion is shell state rather than page content.
- Elements: same table rows, labels, stars and pagination as 005, with palette-driven dark surfaces and dividers.
- Interactions: row selection, search, pagination and action buttons work; Users v2 expansion is core shell behavior.
- Images: same review product/customer slots.

### 007 — dark mode, Latest reviews with Forms sidebar expanded
- Layout: same review card and viewport position as 006, with Form Elements, Form Layout, Form Horizontal, Form Vertical, Form Custom, Form Wizard, Form Validation and Tiptap Editor visible in the shell.
- Elements: review card content is unchanged and remains fully theme-driven.
- Interactions: table controls work; Forms sidebar expansion is shell-owned.
- Images: same review slots.

### 008 — dark mode, Latest reviews with Charts sidebar expanded
- Layout: capture is 1944px wide with a 24px left shadow offset. The review card remains centred while Mui Charts, Mui Trees, UI and Charts are visible in the shell; Gradient is highlighted in the reference hover state.
- Elements: same five reviews and controls as 005–007; chart/sidebar hover state is not duplicated inside the page.
- Interactions: dashboard table controls work; chart hover/active navigation is shell-owned.
- Images: same review slots.

### 009 — dark mode, Latest reviews with Auth/Other sidebar expanded
- Layout: same review card and scrolled position. Auth entries Login, Register, Forgot Password, Two Steps, Error and Maintenance are visible, followed by Other entries Menu Level, Disabled, SubCaption, Chip, Outlined and External Link.
- Elements: table content and pagination remain identical to 005–008.
- Interactions: dashboard search, selection and pagination work; Auth/Other menu expansion is shell-owned.
- Images: same review slots.

### 157 — light mode, mini sidebar, wide top dashboard
- Layout: 1920px capture with mini sidebar and a wider dashboard view. The three-column top grid fills most of the visible area and the Visit From USA / Products row begins at the bottom.
- Elements: same metrics, hero, donut, line chart, Latest Deal and Customers values as 001–002; the illustration and chart have more horizontal breathing room because this capture is slightly wider in the content area.
- Interactions: shell controls remain available; month select and action buttons are page controls.
- Images: hero illustration, product slots, USA map beginning below the fold and shell avatars.

## Components

| Component | File | Used on | Customise |
|---|---|---|---|
| `DashboardPage` | `pages/DashboardPage.tsx` | `/` | Main responsive layout, cards, products table and reviews table. Change card geometry through named `CARD_GAP` and the grid definitions. |
| `OrdersChart` | `components/OrdersChart.tsx` | `/` | Dual-series Total Orders chart. Change values, labels or `CHART_HEIGHT`; colors come from `useTheme()`. |
| dashboard data | `data/dashboardData.ts` | `/` | Typed metrics, product rows, review rows and USA percentages. |

## Customisation notes

- Keep all artwork in `images.ts` and render it through `ImageSlot`; upload replacement files to the declared `public/images/dashboards/` paths and set each spec’s `src`.
- The current visual pass wires reference-cropped PNGs for the welcome illustration, USA map, five product thumbnails and five review/purchaser avatars under `public/images/dashboards/`.
- The page intentionally uses `theme.palette` for card surfaces, status chips, progress bars, chart series, dividers and donut segments, so light/dark mode, presets and RTL continue to work.
- Product and review content is typed in `data/dashboardData.ts`. Search, row checkboxes, the month select, overflow buttons and review pagination are local client-side interactions.
- The lower cards are part of the same page rather than separate routes because screenshots 004–009 are scroll/state captures of `/`.

# Module: apex-charts — ApexCharts examples

## Pages
| Route | Page file | Screenshots | Layout |
|---|---|---|---|
| `/charts/line` | `pages/ApexChartsPage.tsx` | 129 | full |
| `/charts/gradient` | `pages/ApexChartsPage.tsx` | 130 | full |
| `/charts/area` | `pages/ApexChartsPage.tsx` | 131 | full |
| `/charts/candlestick` | `pages/ApexChartsPage.tsx` | 132 | full |
| `/charts/column` | `pages/ApexChartsPage.tsx` | 133 | full |
| `/charts/doughnut` | `pages/ApexChartsPage.tsx` | 134 | full |
| `/charts/radialbar` | `pages/ApexChartsPage.tsx` | 135, 152 | full |

## Screenshot analysis
### 129 — Line Chart
- Layout: Full vertical admin shell; content begins after the shared 24px shell gap. The title breadcrumb card is approximately 937×68px at x=415, followed by a single approximately 937×354px chart card with a 47px section header and 24px chart padding. The chart is a two-series line plot with Jan–Jul categories and a `Month` x-axis title.
- Elements: The title is `Line Chart`; breadcrumb reads `Home • Line Chart`. Section heading is `Line Chart`. Series are `High - 2013` values 28, 29, 33, 36, 32, 32, 33 and `Low - 2013` values 12, 11, 14, 18, 17, 13, 13. Point-value labels are enabled to match the reference. The reference hover shows May with `High - 2013: 32` and `Low - 2013: 17`; ApexCharts supplies the same interactive tooltip on pointer hover.
- Interactions: Chart points are hoverable. The shell search, language, cart, dark-mode, notification, profile and customizer controls remain owned by core.
- Images: None; no image slot is needed.

### 130 — Gradient Chart
- Layout: Same full shell and title-card geometry as 129; one approximately 937×348px card. The plot uses a smooth, thick blue line with a soft gradient fill, 17 monthly categories from `Feb '00` through `Jun '01`, and a 0–40 y-axis.
- Elements: Heading and breadcrumb are `Gradient Chart`. The series label is `Likes`; visible values are 3, 2, 9, 8, 34, 19, 22, 9, 12, 4, 19, 5, 13, 9, 17, 2, 6, 4. The reference hover is around `10 Sep`, showing `Likes: 12`.
- Interactions: Smooth line markers and tooltip respond to hover.
- Images: None.

### 131 — Area Chart
- Layout: Same one-card full-width layout, approximately 937×348px. Two filled smooth areas overlap and a centered bottom legend is visible.
- Elements: Heading and breadcrumb are `Area Chart`. Series are `Sales Summery 1` and `Sales Summery 2` (the spelling matches the reference); categories are 19:00, 20:00, 21:00, 22:00, 23:00 and 19 Sep. The y-axis spans 0–120. Reference hover around 18 Sep shows values 51 and 32.
- Interactions: Hover tooltip and legend affordance are provided by ApexCharts.
- Images: None.

### 132 — Candlestick Chart
- Layout: Same full-width single card, approximately 937×354px. A datetime x-axis and 6550–6660 y-axis occupy the chart body.
- Elements: Heading and breadcrumb are `Candlestick Chart`. Blue rising candles and grey falling candles reproduce the reference market series; the screenshot includes a right-side tooltip with Open 6591.02, High 6603.08, Low 6591, Close 6591.
- Interactions: Candles provide ApexCharts hover tooltips.
- Images: None.

### 133 — Column Chart
- Layout: Same full-width single card, approximately 937×348px. Three narrow grouped columns appear for each month from Feb–Oct, with a centered bottom legend.
- Elements: Heading and breadcrumb are `Column Chart`. Series are `Desktop`, `Mobile`, and `Other`; the y-axis title is `(thousands)` and range is 0–120. Series colours are palette primary, neutral grey, and error.
- Interactions: Columns show a tooltip on hover.
- Images: None.

### 134 — Doughtnut Chart
- Layout: Same breadcrumb card, then two equal-width cards in a two-column grid with a measured 20px gap. Each card is approximately 458×309px at the reference content width. The left heading is `Doughtnut Charts` (matching the template spelling), the right heading is `Pie Charts`.
- Elements: Both charts use five segments with the visible legend labels `series-1` through `series-5`, using primary blue, pale info, neutral grey, pale grey and warning. The donut has a 62% inner hole; the pie is solid.
- Interactions: Segments have ApexCharts hover and click affordances (expand-on-click is disabled to match the static reference).
- Images: None.

### 135 — Radialbar Chart
- Layout: Full shell with the same breadcrumb card and two equal-width chart cards, each approximately 458×319px. Left section is `Radialbar Charts`; right is `Radar Charts`.
- Elements: Radialbar contains four concentric rings, centre text `Total` and `249`; radar has January–June spokes, 0/30/60/90/120 grid labels, and a blue filled polygon with values 90, 60, 30, 20, 120, 70.
- Interactions: ApexCharts rings and radar points are hoverable.
- Images: None.

### 152 — Radialbar Chart with mini shell
- Layout: Same radialbar content and card geometry as 135, but the shell is in mini-sidebar mode. Core owns the collapsed sidebar and header; the module only renders the breadcrumb plus the two chart cards.
- Elements: Chart headings, ring centre text, radar labels and values are identical to 135.
- Interactions: Same as 135; responsive two-column grid collapses below the medium breakpoint.
- Images: None.

## Components
| Component | File | Used on | Customise |
|---|---|---|---|
| `ApexChartsPage` | `pages/ApexChartsPage.tsx` | All seven routes | Route mapping, chart options, chart heights and card composition |
| `ChartPanel` | `components/ChartPanel.tsx` | All chart cards | Shared ParentCard/header/content geometry |
| Typed chart datasets | `data/chartData.ts` | All routes | Labels and values transcribed from screenshots |

## Customisation notes
Change labels and values in `data/chartData.ts`. Change palette-sensitive series colours through `theme.palette` in `pages/ApexChartsPage.tsx`; this keeps light/dark mode, active theme presets and RTL-compatible shell behaviour intact. Change route titles or screenshot assignments only in `routes.tsx`. There are no image slots because the assigned screenshots contain no image assets inside the module content.

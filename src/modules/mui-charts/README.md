# Module: mui-charts — MUI X charts

## Pages

| Route | Page file | Screenshots | Layout |
|---|---|---|---|
| `/muicharts/piecharts` | `pages/PieChartsPage.tsx` | 010, 011, 101 | full |
| `/muicharts/barcharts` | `pages/BarChartsPage.tsx` | 096 | full |
| `/muicharts/linecharts/line` | `pages/LineChartsPage.tsx` | 097 | full |
| `/muicharts/linecharts/area` | `pages/AreaChartsPage.tsx` | 098, 099, 100 | full |
| `/muicharts/scattercharts` | `pages/ScatterChartsPage.tsx` | 102 | full |
| `/muicharts/sparklinecharts` | `pages/SparklineChartsPage.tsx` | 103 | full |
| `/muicharts/gaugecharts` | `pages/GaugeChartsPage.tsx` | 104 | full |

## Screenshot analysis

### 010 — PieCharts top view with the compact Charts/Auth/Other sidebar
- **Layout:** Full admin shell; the content column begins after the 270px sidebar and uses a 2-column chart grid. The page title card is followed by 20px horizontal and vertical grid gaps. The first row contains two cards, each approximately 458px wide and 336px tall.
- **Elements:** `Basic Chart` is a large three-slice pie with the `series A`, `series B`, and `series C` legend on the right. `TwoLevel Chart` is a nested two-ring pie with a central three-slice ring and a six-slice outer ring. `StraightAngle Chart` is a semi-circle with `Group A` through `Group E` labels. `TwoSimple Chart` shows a donut and a smaller pie. Each card has a 48px header and a small code icon at the right.
- **Interactions:** Hovering a pie slice provides the native MUI X tooltip/highlight. The shell customizer and header controls remain owned by the shared layout.
- **Images:** None; the visuals are generated SVG charts, so `images.ts` intentionally has zero slots.

### 011 — PieCharts top view with the expanded Apps/Users v2 sidebar state
- **Layout:** Same page geometry and chart content as 010, but the shell sidebar is in the Apps state with `Users v2` expanded. The page implementation is route-based and therefore renders identically regardless of the shell’s active accordion state.
- **Elements:** Same four visible chart cards as 010, with the first row fully visible and the second row entering the viewport.
- **Interactions:** Native chart hover interaction and sidebar accordion state are available.
- **Images:** None.

### 096 — Bar Chart gallery
- **Layout:** Full shell with a 2-column card grid. The first row contains `Simple Chart` and `Mixed Chart`; the second row contains `Positive And Negative Chart` and `StackedBySign Chart`. Each chart card is approximately 458px wide, with 48px header and 286px body.
- **Elements:** `Simple Chart` has grouped blue/grey bars for Week 1–Week 7 with a 0–10,000 y-axis. `Mixed Chart` has Page Views, Visitors, and Revenue bars with a 0–12,000 y-axis. `Positive And Negative Chart` crosses zero with positive and negative Page Views. `StackedBySign Chart` stacks blue and grey values above and below zero.
- **Interactions:** MUI X chart tooltips and highlights work on bars; legend labels are rendered by the chart library.
- **Images:** None.

### 097 — Mui Line Chart / Lines
- **Layout:** Full-width chart cards stacked vertically. The `Mui Line Chart` title card precedes a wide `Simple Chart` card and the top of a `Tiny Chart` card in the viewport. Each card is about 938px wide with a 48px header.
- **Elements:** `Simple Chart` plots Revenue and Profits from January through July, with hollow point marks and a 0–10,000 y-axis. The second card repeats the revenue shape as a single tiny line chart without a legend.
- **Interactions:** Point hover highlights and native tooltips are enabled.
- **Images:** None.

### 098 — Mui Area Chart / upper scrolled view
- **Layout:** The browser is scrolled past the title and header portions of the first card. A compact preceding chart slice is visible at the top, followed by the `FillByValue Chart` card with two stacked positive/negative area examples.
- **Elements:** Blue fill appears above/below zero, with a coral contrasting fill for the negative region. The card body uses month labels and a -2,500 to 4,500 value range.
- **Interactions:** Native line/area hover tooltip is available; the code glyph is visible in each card header.
- **Images:** None.

### 099 — Mui Area Chart / middle scrolled view
- **Layout:** The title and header are scrolled out. `Tiny Chart` is the upper full-width card with a simple filled blue area. `Percent Chart` is the lower full-width card with a 0–100 stacked area and dense date labels.
- **Elements:** `Tiny Chart` uses a smooth blue fill with no legend. `Percent Chart` has Revenue, Profits, and Expenses legend entries and a 0–100 y-axis.
- **Interactions:** Hovering the area reveals native MUI X chart details.
- **Images:** None.

### 100 — Mui Area Chart / lower scrolled view
- **Layout:** Two full-width cards are visible: `Simple AreaChart` followed by `Stacked Chart`, both with 48px title rows and 286px chart bodies.
- **Elements:** `Simple AreaChart` is a single blue filled Profits series. `Stacked Chart` stacks blue Revenue, grey Profits, and coral Expenses from January through July.
- **Interactions:** Native MUI X tooltips/highlights are available.
- **Images:** None.

### 101 — PieCharts scrolled view
- **Layout:** The PieCharts page is scrolled down to the second and third rows. The upper edge shows the bottoms of the first row, then the `CustomizedLabel Chart` and `CenterLabel Chart` row, followed by `PaddingAngle Chart` and `OnSeriesItemClick Chart`.
- **Elements:** `CustomizedLabel Chart` places percentage text inside four slices. `CenterLabel Chart` is a four-segment donut with `Center label` in the middle. `PaddingAngle Chart` separates donut slices with padding. `OnSeriesItemClick Chart` shows three labeled series and a pie legend.
- **Interactions:** Pie slices respond to native hover/click events; the scroll position is naturally reproduced by the page’s longer card grid.
- **Images:** None.

### 102 — ScatterCharts
- **Layout:** Full shell, title card, then full-width `Basic Chart` and `Scatter Dataset` cards. Each chart has a 0–400 x-axis and 0–500 y-axis.
- **Elements:** Blue `Series A` and grey `Series B` point clouds use small circular markers. The second dataset changes point distribution while preserving the same axes and legend.
- **Interactions:** Native scatter point hover and tooltip are enabled.
- **Images:** None.

### 103 — SparkLineCharts
- **Layout:** Three full-width, compact cards with 48px headers. The body is intentionally low profile, matching the reference’s short sparkline demos.
- **Elements:** `Basic Chart` combines a blue line sparkline and blue bars. `AreaSparkLine Chart` is a smooth filled blue area around a central baseline. `Customization Chart` exposes `showHighlight` and `showTooltip` switches above the same line/bar pair.
- **Interactions:** Both switches are functional React state controls; the chart highlight and tooltip behavior changes immediately.
- **Images:** None.

### 104 — GaugeCharts
- **Layout:** Title card plus a 2-column first row and a single left-aligned card beneath it. Gauge cards use the same 48px header and 286px body as the other demos.
- **Elements:** `Basic Chart` is a full ring showing 60, `ArcDesign Chart` is a thick full ring showing 60, and `GaugePointer Chart` is a half gauge with a pointer-like value arc. Primary and neutral gauge colors come from the active theme palette.
- **Interactions:** Gauge values are static demo values; the shell customizer can retint them through the active theme preset and dark mode.
- **Images:** None.

## Components

| Component | File | Used on | Customise |
|---|---|---|---|
| `ChartCard` | `components/ChartCard.tsx` | Every chart page | Adjust shared header/body measurements and the code glyph. |
| `ChartPageLayout` | `components/ChartPageLayout.tsx` | Every chart page | Adjust title breadcrumb and grid spacing. |
| `chartSx` | `components/ChartCard.tsx` | Cartesian charts | Adjust axis/legend typography using palette tokens. |
| `chartData` constants | `data/chartData.ts` | Bar, line, area, scatter, sparkline pages | Change values and labels without changing page layout. |

## Customisation notes

Chart values and labels are centralized in `data/chartData.ts`. Page-specific chart options remain next to the chart so that each screenshot’s demo is easy to compare. All series colors use `theme.palette.primary`, `grey`, `success`, `info`, `warning`, or `error`, which automatically retint in dark mode and under the shell’s theme presets. The shared shell provides responsive sizing, RTL direction, sidebar highlighting, and the customizer; no module-level image assets are required.

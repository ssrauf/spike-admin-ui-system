# Module: ui-components-b — UI components: rating, tabs, tooltip, transfer list, typography

## Pages
| Route | Page file | Screenshots | Layout |
|---|---|---|---|
| `/ui-components/rating` | `pages/RatingPage.tsx` | 121 | full |
| `/ui-components/tabs` | `pages/TabsPage.tsx` | 122, 123 | full |
| `/ui-components/tooltip` | `pages/TooltipPage.tsx` | 124 | full |
| `/ui-components/transfer-list` | `pages/TransferListPage.tsx` | 125 | full |
| `/ui-components/typography` | `pages/TypographyPage.tsx` | 126, 127, 128 | full |

## Screenshot analysis
### 121 — Rating
- Layout: Existing full admin shell; page content starts below the 24px shell gap. A white rounded breadcrumb card is followed by a white `Rating` parent card. The examples use a measured three-column grid with 16px gaps and 116px specimen cards.
- Elements: Controlled (2 stars), Read Only (2 stars), Disabled (2 pale stars), No Rating (five empty stars), Rating precision (2½ stars), Hover feedback (2 stars + `Poor+`), Custom Icon Set (two hearts), 10 Stars (two filled of ten), Radio Group (five face glyphs), and Sizes (small/medium/large ratings). Card headers include the small `</>` code marker.
- Interactions: Controlled, precision, heart and size ratings can be changed; read-only and disabled examples remain inert.
- Images: None; no ImageSlot required.

### 122 — Tabs (top state)
- Layout: Full shell, breadcrumb, then a `Tabs` parent card with two columns. Four visible specimen cards are `Text`, `Icon`, `Icon with Label`, and `Icon Bottom`; each has a 48px header and a pale content panel.
- Elements: Three tab labels are `Item One`, `Item Two`, `Item Three`. Icon specimens use phone, heart and user line-duotone glyphs, with the active indicator in `primary.main`.
- Interactions: Clicking any tab changes the pale content label and active indicator.
- Images: None.

### 123 — Tabs (scrolled state)
- Layout: Same `/ui-components/tabs` page after scrolling; lower cards are `Icon Left`, `Icon Right`, `Scrollable`, and `Vertical`. The screenshot keeps the two-column grid and shows the vertical specimen with a narrow tab rail beside its content panel.
- Elements: `Item One`, `Item Two`, `Item Three` repeat with the same phone/heart/user glyphs. Scrollable keeps tab labels compact; vertical uses a left-side active rail.
- Interactions: All tab specimens remain clickable; the component is intentionally long enough to produce the captured scroll state.
- Images: None.

### 124 — Tooltip
- Layout: Full shell, breadcrumb and `Tooltip` parent card. `Simple`, `Arrow`, `Variable Width`, and `Transitions` are two-column cards; `Positions` spans the full width.
- Elements: Simple row has muted trash glyph, outlined `Button`, error trash glyph and circular plus button. Variable Width labels are `Default Width [300px]`, `Custom Width [500px]`, and `No wrapping`; transitions are `Grow`, `Fade`, `Zoom`. Positions are `Top Start`, `Top`, `Top End`, `Left Start`, `Left`, `Left End`, `Right Start`, `Right`, `Right End`, `Bottom Start`, `Bottom`, `Bottom End`.
- Interactions: Hover/focus the controls to show MUI tooltips; arrow, placement, width and transition examples are wired to the controls.
- Images: None.

### 125 — Transfer List
- Layout: Full shell and `Transfer List` parent card. `Basic` and `Enhanced` are stacked full-width specimens; panels are centered with 16px gaps and four transfer buttons.
- Elements: Basic source labels `List item 1` through `List item 5`; enhanced panels are `Choices` (`0/4 selected`) with items 1–4 and `Chosen` (`0/4 selected`) with items 5–8. Buttons show `»`, `›`, `‹`, `«`.
- Interactions: Basic arrow buttons transfer the first item between panels. Enhanced checkboxes select rows and arrows transfer selected rows.
- Images: None.

### 126 — Typography (heading state)
- Layout: Full shell, breadcrumb and `Default Text` parent card. Full-width cards are stacked vertically; each card has a 48px header and 24px body padding.
- Elements: Heading specimens show `h1. Heading` through `h6. Heading` with the visible measurements: h1 30/45/500, h2 24/36/500, h3 21/31.5/500, followed by lower heading levels as the page continues.
- Interactions: Static typography specimens; the route is scrollable.
- Images: None.

### 127 — Typography (semantic colour state)
- Layout: Same Typography route in the scrolled state. The visible cards are `Text Info`, `Text Primary`, `Text Warning`, `Text Error`, and `Text Success`.
- Elements: Each card repeats its title and the exact lorem copy `Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos blanditiis tenetur`; colours use theme `info`, `primary`, `warning`, `error`, and `success` tokens.
- Interactions: Static.
- Images: None.

### 128 — Typography (body state)
- Layout: Same Typography route farther down. Visible cards cover subtitle1, subtitle2, body1, body2, caption and overline examples.
- Elements: Measurements match the capture: subtitle1 16/28/400, subtitle2 14/21/400, body1 16/24/400, body2 14/20/400, caption 12/19/400, overline 12/31/400 and uppercase. The same lorem copy is used verbatim.
- Interactions: Static.
- Images: None.

## Components
| Component | File | Used on | Customise |
|---|---|---|---|
| `DemoCard` | `components/DemoCard.tsx` | all five pages | Header/body spacing constants and border treatment |
| `RatingPage` | `pages/RatingPage.tsx` | `/ui-components/rating` | Rating values, precision, and icon examples |
| `TabsPage` | `pages/TabsPage.tsx` | `/ui-components/tabs` | Tab labels/icons and orientation examples |
| `TooltipPage` | `pages/TooltipPage.tsx` | `/ui-components/tooltip` | Tooltip placements, widths and transition labels |
| `TransferListPage` | `pages/TransferListPage.tsx` | `/ui-components/transfer-list` | Source/target data in `data/componentData.ts` |
| `TypographyPage` | `pages/TypographyPage.tsx` | `/ui-components/typography` | Typography rows and semantic colour samples |

## Customisation notes
Mock list data and shared lorem copy live in `data/componentData.ts`. All colours are palette tokens, so light/dark presets and RTL direction inherit from the admin shell. This module uses no images and therefore has zero ImageSpec entries. Component behaviour is local-only and does not require a backend.

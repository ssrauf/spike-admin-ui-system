# Module: ui-components-a — UI components A

## Pages
| Route | Page file | Screenshots | Layout |
|---|---|---|---|
| `/ui-components/alert` | `pages/AlertPage.tsx` | 111, 112, 113 | full |
| `/ui-components/accordion` | `pages/AccordionPage.tsx` | 114 | full |
| `/ui-components/avatar` | `pages/AvatarPage.tsx` | 115 | full |
| `/ui-components/chip` | `pages/ChipPage.tsx` | 116, 117 | full |
| `/ui-components/dialog` | `pages/DialogPage.tsx` | 118 | full |
| `/ui-components/list` | `pages/ListPage.tsx` | 119 | full |
| `/ui-components/popover` | `pages/PopoverPage.tsx` | 120 | full |

## Screenshot analysis
### 111 — Alert, top of page
- Layout: Existing full admin shell; page title/breadcrumb card followed by one large `Alert` ParentCard. The content grid is one column, with 24px insets and stacked bordered demo cards.
- Elements: `Filled` contains error, warning, info, and success filled alerts. `Outlined` contains the same four tones with thin borders. Each row has a 20px Solar status icon and the exact text “This is an error alert — check it out!” (with matching tone words).
- Interactions: The sidebar highlights `Alert`; alert transition and action examples are lower in the same scrollable route.
- Images: No page image slots; the shell uses its existing `shell.user.avatar` slot.

### 112 — Alert, middle scroll
- Layout: Same `/ui-components/alert` route after scrolling; the lower portion of `Outlined` remains above `Description`, followed by `Action`.
- Elements: `Description` shows four titled alerts (`Error`, `Warning`, `Info`, `Success`) with two-line copy. `Action` shows a warning row and an info row with a right-aligned `UNDO` action.
- Interactions: `UNDO` is a working button; the sidebar still highlights `Alert`.
- Images: No page image slots.

### 113 — Alert, lower scroll
- Layout: Same route, lower scroll position. `Action` is followed by `Transition` inside the main white card.
- Elements: Transition shows a cyan “Close me!” alert with close affordance and a muted `Re-open` text button after dismissal.
- Interactions: Close and re-open are functional.
- Images: No page image slots.

### 114 — Accordion
- Layout: Full shell, title card, then one ParentCard containing `Basic` and `Controlled` demo cards stacked vertically.
- Elements: Basic has expanded `Accordion1`, collapsed `Accordion 2`, and disabled `Disabled Accordion`; controlled rows are `General settings`, `Users`, `Advanced settings`, and `Personal data`, with their visible descriptions.
- Interactions: Basic and controlled rows expand/collapse; disabled row stays disabled. Sidebar highlights `Accordion`.
- Images: No page image slots.

### 115 — Avatar
- Layout: One ParentCard with a three-column responsive grid. The final `Sizes` demo spans two columns, matching the wider source panel.
- Elements: `Image avatars`, `Letter avatars` (A–E), `Icon avatars`, `Variant`, `Grouped`, `Grouped Size`, `With Badge`, and `Sizes`. Soft primary/secondary/status palette tints replace hard-coded colours.
- Interactions: Avatar examples are static demonstrations; badge dots and square/round variants match the capture.
- Images: Seven ImageSlot ids `ui-components-a.avatar.person-1` through `person-7`.

### 116 — Chip, top of page
- Layout: One ParentCard with full-width `Filled` and `Outlined` sections followed by a two-column grid.
- Elements: Filled and outlined chip rows include default, primary, secondary, success, warning, and error tones, deletable affordances, and the exact “Default Filled” / “Default Deletable” labels. Lower panels begin with `Custom Icon` and `Custom outlined Icon`.
- Interactions: Deletable chips have active delete callbacks; custom-icon chips are interactive.
- Images: Avatar-like chip adornments are represented with themed component primitives rather than external images.

### 117 — Chip, lower scroll
- Layout: Same route after scrolling; `Filled`/`Outlined` continue above the two-column lower grid.
- Elements: `Custom Icon`, `Custom outlined Icon`, `Disabled`, and `Sizes` (`Small`, `Normal`) are visible.
- Interactions: Disabled chips remain disabled; size chips use MUI's small and normal variants. Sidebar highlights `Chip`.
- Images: No additional slots.

### 118 — Dialog
- Layout: One ParentCard with three columns on the first two rows and two panels on the final row.
- Elements: `Simple`, `Alert`, `Transition`, `Form`, `Full screen`, `Max width`, `Scrolling Content`, and `Responsive Fullscreen` buttons. The Simple panel includes “Selected: SmithRocky@gmail.com”.
- Interactions: Every launcher opens a working MUI Dialog; full-screen, max-width, form, and scroll modes are represented.
- Images: No page image slots.

### 119 — List
- Layout: One ParentCard with a two-column grid of `Simple`, `Nested`, `Folder`, and `Selected` demo cards.
- Elements: Simple rows are `Inbox`, `Drafts`, `Trash`, `Spam`; nested rows include `Nested List Items`, `Sent mail`, `Drafts`, `Inbox`, `Starred`; folder rows are `Photos / Jan 9, 2014`, `Work / Jan 7, 2014`, and `Vacation / July 20, 2014`; selected list highlights `Drafts`.
- Interactions: Simple and selected list rows can be clicked; nested and folder examples are display rows.
- Images: No page image slots.

### 120 — Popover
- Layout: Full shell with title card and a two-column `Popover` ParentCard.
- Elements: `Click` panel has `Open Popover`; `Hover` panel reads “Hover with a Popover.”
- Interactions: Click opens a positioned popover and clicking away closes it. Sidebar highlights `Popover`.
- Images: No page image slots.

## Components
| Component | File | Used on | Customise |
|---|---|---|---|
| DemoCard | `components/DemoCard.tsx` | All seven routes | Header title, spacing, and code affordance are centralized here. |
| Alert rows | `pages/AlertPage.tsx` | Alert | Change tone copy in `data/uiComponentsData.ts`. |
| Avatar grid | `pages/AvatarPage.tsx` | Avatar | Change slot ids and grid sizing in the page. |
| ChipSet | `pages/ChipPage.tsx` | Chip | Change labels and tone order in `data/uiComponentsData.ts`. |
| ListGlyph | `pages/ListPage.tsx` | List | Change Solar literals or row data in the page/data file. |

## Customisation notes
All colours are palette tokens (`primary`, `secondary`, `success`, `warning`, `error`, `info`, `grey`, `text`, and `divider`) so light/dark modes and RTL inherit the application theme. Page geometry is controlled by the shared shell, `ParentCard`, and `DemoCard`; named measured values are documented in each file header. Seven cropped reference avatar samples are wired through `images.ts` and live under `public/images/ui-components-a/`; replace those files without changing page code. Auto-scroll capture states for shots 112, 113, and 117 are owned by `reference/shot-states/ui-components-a.json`.

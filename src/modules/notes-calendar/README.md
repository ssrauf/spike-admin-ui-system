# Module: notes-calendar — Notes app + Calendar app

## Pages
| Route | Page file | Screenshots | Layout |
|---|---|---|---|
| `/apps/notes` | `pages/NotesPage.tsx` | 037 | full |
| `/apps/calendar` | `pages/CalendarPage.tsx` | 038, 039, 040, 041 | full |

## Screenshot analysis
### 037 — Notes app editor
- Layout: the shared admin shell is visible with **Notes** highlighted in the Apps section. The page content has a white rounded title card reading `Note app`, with `Home • Notes` at the right, followed by a large white two-column notes card.
- Elements: the notes card has a narrow left rail containing an outlined `Search Notes` field, `All Notes`, and four stacked note cards. The notes read `Lorem ipsum dolor sit a...` / `04/06/2023`, `Sed ut perspiciatis und...` / `03/06/2023`, `consectetur, adipisciv...` / `02/06/2023`, and `Lorem ipsum dolor sit a...` / `04/06/2023`; each row has a small trash icon. The first note is cyan-tinted, the second coral-tinted, the third yellow-tinted, and the fourth green-tinted.
- Elements: the right editor pane contains the small heading `Edit Note`, a rounded multiline text field with the visible lorem-ipsum body, the label `Change Note Color`, and five 20px circular swatches (yellow, cyan, coral, green, cyan) with a check on the final swatch. The pane starts after a 1px vertical divider and has generous white space below.
- Interactions: search filters the note rail; clicking a note changes the editor; the editor text is editable; color swatches are selectable; trash buttons are present as row actions.
- Images: no module-owned images. Header/sidebar profile and flag assets are existing shell slots.

### 038 — Calendar month view
- Layout: shared admin shell with **Calendar** highlighted. A single white calendar card begins below the shell header; its toolbar has `Today`, `Back`, `Next` at left, `November 2026` centered, and a four-button `Month / Week / Day / Agenda` view switch at right.
- Elements: 7-column month grid with `Sun` through `Sat`; five rows of dates `01`–`30` then the next-month `01`–`05`. The 24th cell is pale blue. Event bars are visible for `Twice event For two Days`, `Research of making own Browser`, `Lunch with Mr.Raw`, `Learn Ionic`, `Going For Party of S...`, `Learn ReactJs`, and `Launching MaterialA...`; status colors use primary blue/purple, warning yellow, info cyan, success green, and error coral palette tokens.
- Interactions: the view buttons change the same calendar surface to week, day, and agenda views. Navigation controls are rendered as compact toolbar buttons.
- Images: none.

### 039 — Calendar week view
- Layout: same card and toolbar, centered title `November 22 – 28`, with a 7-day timed grid. The time gutter lists `6:00 AM` through `6:00 PM`; each hour row is separated by thin divider lines and Tuesday the 24th is pale blue.
- Elements: day headings are `22 Sun`, `23 Mon`, `24 Tue`, `25 Wed`, `26 Thu`, `27 Fri`, `28 Sat`. The first row includes `Lunch with Mr.Raw` and `Learn Ionic`; a green `10:30 AM – 11:30 AM Learn ReactJs` event sits in the Friday column around 10:30 AM. A slim vertical scrollbar is represented by the browser/grid overflow behavior at the right.
- Interactions: `Week` is the active view tab; other tabs switch views.
- Images: none.

### 040 — Calendar day view
- Layout: same card and toolbar, centered title `Tuesday Nov 24`; one wide day column beside the time gutter. `Day` is the active view tab.
- Elements: the grid lists `6:00 AM` through `6:00 PM`, the entire day area is pale blue, and a yellow `Learn Ionic` bar runs across the top of the day column.
- Interactions: toolbar tabs and navigation remain available.
- Images: none.

### 041 — Calendar agenda view
- Layout: same card and toolbar, centered range `11/24/2026 – 12/4/2026`; `Agenda` is active. A compact bordered table sits at the top with large white space below.
- Elements: headers `Date`, `Time`, `Event`; rows `Tue Nov 24 | « all day » | Learn Ionic`, `Wed Nov 25 | 7:00 pm – 10:30 pm | Going For Party of Sahs`, `Fri Nov 27 | 10:30 am – 11:30 am | Learn ReactJs`, and `Tue Dec 01 | 12:00 pm – 2:00 pm | Launching MaterialArt Angular`.
- Interactions: view tabs switch back to month, week, or day.
- Images: none.

## Components
| Component | File | Used on | Customise |
|---|---|---|---|
| `NotesWorkspace` | `components/NotesWorkspace.tsx` | `/apps/notes` | Change rail width, note-card height, and editor controls at the named constants; fixtures are in `data/notesCalendar.ts`. |
| `CalendarWorkspace` | `components/CalendarWorkspace.tsx` | `/apps/calendar` | Change grid heights, toolbar labels, and view rendering; all event text is in `data/notesCalendar.ts`. |
| `NotesPage` | `pages/NotesPage.tsx` | `/apps/notes` | Adjust the title card and shell-content spacing here. |
| `CalendarPage` | `pages/CalendarPage.tsx` | `/apps/calendar` | Page title metadata only; calendar surface is in `CalendarWorkspace`. |

## Customisation notes
- Keep all status fills expressed through palette tokens so preset, dark mode, and RTL changes flow from the core theme.
- Edit typed fixtures in `data/notesCalendar.ts` rather than changing JSX labels.
- The page deliberately declares zero local image slots; the only artwork visible in the captures belongs to the already-built shell.
- Capture states for 039–041 live in `reference/shot-states/notes-calendar.json` and click the toolbar buttons by their visible accessible names.
- Calendar event fills and selected-day backgrounds retain measured local overrides because the reference uses brighter calendar-specific colors than the shell semantic palette.

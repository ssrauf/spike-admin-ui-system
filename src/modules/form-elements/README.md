# Module: form-elements — Form elements

## Pages

| Route | Page file | Screenshots | Layout |
|---|---|---|---|
| `/forms/form-elements/autocomplete` | `pages/AutocompletePage.tsx` | 056 | full |
| `/forms/form-elements/button` | `pages/ButtonPage.tsx` | 057, 058 | full |
| `/forms/form-elements/checkbox` | `pages/CheckboxPage.tsx` | 059 | full |
| `/forms/form-elements/radio` | `pages/RadioPage.tsx` | 060 | full |
| `/forms/form-elements/date-time` | `pages/DateTimePage.tsx` | 061 | full |
| `/forms/form-elements/slider` | `pages/SliderPage.tsx` | 062 | full |
| `/forms/form-elements/switch` | `pages/SwitchPage.tsx` | 063 | full |

## Screenshot analysis

### 056 — AutoComplete
- Layout: Full admin shell. The content column begins after the 270px sidebar and 20px outer gap. Header is followed by a [measured] 68px breadcrumb card and a [measured] 937px-wide ParentCard. The demo area is a [measured] three-column grid with 20px gaps and 24px content padding.
- Elements: Page title `AutoComplete`; breadcrumb `Home • AutoComplete`; section title `Autocomplete`; cards `Combo Box`, `Country Select`, `Controlled State`, `Free Solo`, `Multiple Values`, `Checkboxes`, and the partially visible `Sizes`. Visible values are `Select movie`, `Choose a country`, `Option 1`, `value: 'Option 1'`, `inputValue: 'Option 1'`, `FreeSolo`, `Search input`, `Inception`, `Favorites`, and `Size Medium`.
- Interactions: Combo Box and Country Select are functional MUI autocompletes. Multiple Values retains selectable chips. Select examples are interactive selects.
- Images: No image slots; all visible marks are controls/icons.

### 057 — Button
- Layout: Full admin shell. The [measured] 937px ParentCard titled `Buttons` uses a two-column grid with 20px gaps. Eight cards are visible from top to bottom; the lower row is clipped by the viewport as in the reference.
- Elements: Cards `Default`, `Colors`, `Loading Buttons`, `Sizes`, `Outlined`, `Outlined Icon`, `Outline Size`, and `Text`. Buttons reproduce `Primary`, `Secondary`, `Disabled`, `Link`, `Error`, `Warning`, `Success`, `Loading...`, `Small`, `Medium`, and `Large`, including contained, outlined, and text variants.
- Interactions: Buttons use real MUI variants, the loading control is clickable, and icon buttons include trash/send glyphs.
- Images: No image slots.

### 058 — Button (scrolled)
- Layout: Same Button route after scrolling. The second `Icon Buttons` ParentCard contains two demo cards, followed by the `Button Group` ParentCard. The lower section uses two columns and 20px gaps.
- Elements: Circular icon-button rows show contained primary, secondary, warning, error, and success treatments. `Button Group` cards are `Default`, `Sizes`, `Verical` (the reference spelling), `Text`, and `Color`; groups show `One`, `Two`, and `Three` in outlined, contained, text, horizontal, vertical, and color variants.
- Interactions: Button groups are real MUI `ButtonGroup`s and all controls remain clickable when scrolled.
- Images: No image slots.

### 059 — Checkbox
- Layout: Full admin shell. The [measured] 937px section card contains six two-column demo cards in three rows, with [measured] 20px row/column gaps. Checkbox rows are vertically centered inside [measured] 128–154px cards.
- Elements: Cards `Custom`, `Colors`, `Default`, `Default with Colors`, `Sizes & Custom Icon`, and `Position`. Visible labels are `Primary`, `Secondary`, `Success`, `Warning`, `Error`, `Normal Size`, `Small size`, `Heart`, `Top`, `Start`, `Bottom`, and `End`. The custom set includes checked, disabled-looking, and indeterminate states.
- Interactions: All checkbox examples use the shared `CustomCheckbox` and can be toggled; color and label-placement examples use MUI-supported props.
- Images: No image slots.

### 060 — Radio
- Layout: Full admin shell. The section uses the same [measured] two-column, three-row grid and card heights as Checkbox.
- Elements: Cards `Custom`, `Color with Label`, `Default`, `Default Colors`, `Sizes`, and `Position`. Labels are `Primary`, `Secondary`, `Success`, `Danger`, `Warning`, `Top`, `Start`, `Bottom`, and `End`; the sizes row shows small, standard, and enlarged radio controls.
- Interactions: Shared `CustomRadio` controls retain real radio behavior and color/placement props.
- Images: No image slots.

### 061 — Date Time
- Layout: Full admin shell. The [measured] 937px section card has two columns in its first row and a single left-aligned card in the second row.
- Elements: Breadcrumb title is `Date Picker`, section title is `Date Time`, and cards are `Basic`, `Different Design`, and `Timepicker`. Values are copied verbatim: `01/01/2018 05:30 AM`, `11/24/2026 10:39 PM`, and `10:39 PM`.
- Interactions: The fields are editable MUI text fields with calendar/clock affordances; the app already provides the MUI X Day.js provider for replacing them with live pickers.
- Images: No image slots.

### 062 — Slider
- Layout: Full admin shell. The [measured] 937px section card uses a three-column grid with 20px gaps and eight cards over three rows.
- Elements: Cards are `Custom`, `Volume`, `Range`, `Default`, `Disabled`, `Volume`, `Discrete`, and `Range Default`. Tracks use themed primary/disabled colors; volume examples have speaker glyphs; the discrete example shows marks.
- Interactions: Sliders are live MUI sliders. Single, range, volume, disabled, and discrete examples are represented; range values use array state.
- Images: No image slots.

### 063 — Switch
- Layout: Full admin shell. The [measured] 937px section card contains six two-column cards in three rows.
- Elements: Cards are `Custom`, `Default`, `Default with Label`, `Sizes`, `Default Colors`, and `Placement`. The visible label examples are `Label`, `Disabled`, `Top`, `Start`, `Bottom`, and `End`; status colors use primary, secondary, success, warning, and error palette tokens.
- Interactions: The `Custom` card uses the shared `CustomSwitch` with checked, unchecked, disabled-checked, and disabled-unchecked states. Default, size, color, label, and placement demonstrations use plain MUI `Switch` controls, matching the reference's round-thumb treatment.
- Images: No image slots.

## Components

| Component | File | Used on | Customise |
|---|---|---|---|
| `FormElementsShowcase` | `components/FormElementsShowcase.tsx` | All seven routes | Add/adjust a `ShowcaseKind` branch; tune named grid/card constants and control examples here. |
| `AutocompletePage` | `pages/AutocompletePage.tsx` | 056 | Route wrapper only; data is in `data/formExamples.ts`. |
| `ButtonPage` | `pages/ButtonPage.tsx` | 057–058 | Route wrapper; button section content is in the shared showcase. |
| `CheckboxPage` | `pages/CheckboxPage.tsx` | 059 | Route wrapper; use `CustomCheckbox` for global control styling. |
| `RadioPage` | `pages/RadioPage.tsx` | 060 | Route wrapper; use `CustomRadio` for global control styling. |
| `DateTimePage` | `pages/DateTimePage.tsx` | 061 | Route wrapper; replace static fields with MUI X pickers if needed. |
| `SliderPage` | `pages/SliderPage.tsx` | 062 | Route wrapper; slider values live in the showcase. |
| `SwitchPage` | `pages/SwitchPage.tsx` | 063 | Route wrapper; use `CustomSwitch` for global control styling. |

## Customisation notes

Text/value fixtures are in `data/formExamples.ts`. Layout tuning is centralized in `components/FormElementsShowcase.tsx`: `contentGrid`, `threeColumnGrid`, and `DemoCard` contain the measured 20px gaps, 24px ParentCard gutters, and 48px card-header geometry. The Switch page keeps its rows [measured] 10px below the card-body midpoint, as in reference 063. Colors are expressed only through MUI palette props and theme-aware `sx`, so active presets, dark mode, and RTL inherit from the shell. This module declares zero image slots because the references contain no content images.

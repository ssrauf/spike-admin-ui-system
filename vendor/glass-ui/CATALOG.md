# Glass UI source catalog

The complete pinned project snapshot is retained in [`upstream-source/`](upstream-source/) with original paths. The official `registry.json` has 49 `registry:component` entries and one shared `registry:ui` item (`liquid-glass`). There is a separate file for each glass wrapper and a generated registry response for each installable item. These files were not merged or rewritten.

## Individual glass components

| Registry name | Component | Original wrapper source | Exact registry response |
|---|---|---|---|
| `button` | Button | [`components/ui/glass/button.tsx`](upstream-source/components/ui/glass/button.tsx) | [`public/r/button.json`](upstream-source/public/r/button.json) |
| `card` | Card | [`components/ui/glass/card.tsx`](upstream-source/components/ui/glass/card.tsx) | [`public/r/card.json`](upstream-source/public/r/card.json) |
| `input` | Input | [`components/ui/glass/input.tsx`](upstream-source/components/ui/glass/input.tsx) | [`public/r/input.json`](upstream-source/public/r/input.json) |
| `textarea` | Textarea | [`components/ui/glass/textarea.tsx`](upstream-source/components/ui/glass/textarea.tsx) | [`public/r/textarea.json`](upstream-source/public/r/textarea.json) |
| `label` | Label | [`components/ui/glass/label.tsx`](upstream-source/components/ui/glass/label.tsx) | [`public/r/label.json`](upstream-source/public/r/label.json) |
| `badge` | Badge | [`components/ui/glass/badge.tsx`](upstream-source/components/ui/glass/badge.tsx) | [`public/r/badge.json`](upstream-source/public/r/badge.json) |
| `avatar` | Avatar | [`components/ui/glass/avatar.tsx`](upstream-source/components/ui/glass/avatar.tsx) | [`public/r/avatar.json`](upstream-source/public/r/avatar.json) |
| `dialog` | Dialog | [`components/ui/glass/dialog.tsx`](upstream-source/components/ui/glass/dialog.tsx) | [`public/r/dialog.json`](upstream-source/public/r/dialog.json) |
| `alert-dialog` | Alert Dialog | [`components/ui/glass/alert-dialog.tsx`](upstream-source/components/ui/glass/alert-dialog.tsx) | [`public/r/alert-dialog.json`](upstream-source/public/r/alert-dialog.json) |
| `separator` | Separator | [`components/ui/glass/separator.tsx`](upstream-source/components/ui/glass/separator.tsx) | [`public/r/separator.json`](upstream-source/public/r/separator.json) |
| `switch` | Switch | [`components/ui/glass/switch.tsx`](upstream-source/components/ui/glass/switch.tsx) | [`public/r/switch.json`](upstream-source/public/r/switch.json) |
| `checkbox` | Checkbox | [`components/ui/glass/checkbox.tsx`](upstream-source/components/ui/glass/checkbox.tsx) | [`public/r/checkbox.json`](upstream-source/public/r/checkbox.json) |
| `tabs` | Tabs | [`components/ui/glass/tabs.tsx`](upstream-source/components/ui/glass/tabs.tsx) | [`public/r/tabs.json`](upstream-source/public/r/tabs.json) |
| `tooltip` | Tooltip | [`components/ui/glass/tooltip.tsx`](upstream-source/components/ui/glass/tooltip.tsx) | [`public/r/tooltip.json`](upstream-source/public/r/tooltip.json) |
| `popover` | Popover | [`components/ui/glass/popover.tsx`](upstream-source/components/ui/glass/popover.tsx) | [`public/r/popover.json`](upstream-source/public/r/popover.json) |
| `dropdown-menu` | Dropdown Menu | [`components/ui/glass/dropdown-menu.tsx`](upstream-source/components/ui/glass/dropdown-menu.tsx) | [`public/r/dropdown-menu.json`](upstream-source/public/r/dropdown-menu.json) |
| `select` | Select | [`components/ui/glass/select.tsx`](upstream-source/components/ui/glass/select.tsx) | [`public/r/select.json`](upstream-source/public/r/select.json) |
| `radio-group` | Radio Group | [`components/ui/glass/radio-group.tsx`](upstream-source/components/ui/glass/radio-group.tsx) | [`public/r/radio-group.json`](upstream-source/public/r/radio-group.json) |
| `skeleton` | Skeleton | [`components/ui/glass/skeleton.tsx`](upstream-source/components/ui/glass/skeleton.tsx) | [`public/r/skeleton.json`](upstream-source/public/r/skeleton.json) |
| `alert` | Alert | [`components/ui/glass/alert.tsx`](upstream-source/components/ui/glass/alert.tsx) | [`public/r/alert.json`](upstream-source/public/r/alert.json) |
| `accordion` | Accordion | [`components/ui/glass/accordion.tsx`](upstream-source/components/ui/glass/accordion.tsx) | [`public/r/accordion.json`](upstream-source/public/r/accordion.json) |
| `breadcrumb` | Breadcrumb | [`components/ui/glass/breadcrumb.tsx`](upstream-source/components/ui/glass/breadcrumb.tsx) | [`public/r/breadcrumb.json`](upstream-source/public/r/breadcrumb.json) |
| `calendar` | Calendar | [`components/ui/glass/calendar.tsx`](upstream-source/components/ui/glass/calendar.tsx) | [`public/r/calendar.json`](upstream-source/public/r/calendar.json) |
| `chart` | Chart | [`components/ui/glass/chart.tsx`](upstream-source/components/ui/glass/chart.tsx) | [`public/r/chart.json`](upstream-source/public/r/chart.json) |
| `collapsible` | Collapsible | [`components/ui/glass/collapsible.tsx`](upstream-source/components/ui/glass/collapsible.tsx) | [`public/r/collapsible.json`](upstream-source/public/r/collapsible.json) |
| `command` | Command | [`components/ui/glass/command.tsx`](upstream-source/components/ui/glass/command.tsx) | [`public/r/command.json`](upstream-source/public/r/command.json) |
| `cropper` | Cropper | [`components/ui/glass/cropper.tsx`](upstream-source/components/ui/glass/cropper.tsx) | [`public/r/cropper.json`](upstream-source/public/r/cropper.json) |
| `drawer` | Drawer | [`components/ui/glass/drawer.tsx`](upstream-source/components/ui/glass/drawer.tsx) | [`public/r/drawer.json`](upstream-source/public/r/drawer.json) |
| `hover-card` | Hover Card | [`components/ui/glass/hover-card.tsx`](upstream-source/components/ui/glass/hover-card.tsx) | [`public/r/hover-card.json`](upstream-source/public/r/hover-card.json) |
| `input-otp` | Input OTP | [`components/ui/glass/input-otp.tsx`](upstream-source/components/ui/glass/input-otp.tsx) | [`public/r/input-otp.json`](upstream-source/public/r/input-otp.json) |
| `navigation-menu` | Navigation Menu | [`components/ui/glass/navigation-menu.tsx`](upstream-source/components/ui/glass/navigation-menu.tsx) | [`public/r/navigation-menu.json`](upstream-source/public/r/navigation-menu.json) |
| `pagination` | Pagination | [`components/ui/glass/pagination.tsx`](upstream-source/components/ui/glass/pagination.tsx) | [`public/r/pagination.json`](upstream-source/public/r/pagination.json) |
| `scroll-area` | Scroll Area | [`components/ui/glass/scroll-area.tsx`](upstream-source/components/ui/glass/scroll-area.tsx) | [`public/r/scroll-area.json`](upstream-source/public/r/scroll-area.json) |
| `sheet` | Sheet | [`components/ui/glass/sheet.tsx`](upstream-source/components/ui/glass/sheet.tsx) | [`public/r/sheet.json`](upstream-source/public/r/sheet.json) |
| `sidebar` | Sidebar | [`components/ui/glass/sidebar.tsx`](upstream-source/components/ui/glass/sidebar.tsx) | [`public/r/sidebar.json`](upstream-source/public/r/sidebar.json) |
| `slider` | Slider | [`components/ui/glass/slider.tsx`](upstream-source/components/ui/glass/slider.tsx) | [`public/r/slider.json`](upstream-source/public/r/slider.json) |
| `sonner` | Sonner | [`components/ui/glass/sonner.tsx`](upstream-source/components/ui/glass/sonner.tsx) | [`public/r/sonner.json`](upstream-source/public/r/sonner.json) |
| `table` | Table | [`components/ui/glass/table.tsx`](upstream-source/components/ui/glass/table.tsx) | [`public/r/table.json`](upstream-source/public/r/table.json) |
| `toggle` | Toggle | [`components/ui/glass/toggle.tsx`](upstream-source/components/ui/glass/toggle.tsx) | [`public/r/toggle.json`](upstream-source/public/r/toggle.json) |
| `toggle-group` | Toggle Group | [`components/ui/glass/toggle-group.tsx`](upstream-source/components/ui/glass/toggle-group.tsx) | [`public/r/toggle-group.json`](upstream-source/public/r/toggle-group.json) |
| `mode-toggle` | Mode Toggle | [`components/ui/glass/mode-toggle.tsx`](upstream-source/components/ui/glass/mode-toggle.tsx) | [`public/r/mode-toggle.json`](upstream-source/public/r/mode-toggle.json) |
| `spinner` | Spinner | [`components/ui/glass/spinner.tsx`](upstream-source/components/ui/glass/spinner.tsx) | [`public/r/spinner.json`](upstream-source/public/r/spinner.json) |
| `button-group` | Button Group | [`components/ui/glass/button-group.tsx`](upstream-source/components/ui/glass/button-group.tsx) | [`public/r/button-group.json`](upstream-source/public/r/button-group.json) |
| `input-group` | Input Group | [`components/ui/glass/input-group.tsx`](upstream-source/components/ui/glass/input-group.tsx) | [`public/r/input-group.json`](upstream-source/public/r/input-group.json) |
| `empty-state` | Empty State | [`components/ui/glass/empty-state.tsx`](upstream-source/components/ui/glass/empty-state.tsx) | [`public/r/empty-state.json`](upstream-source/public/r/empty-state.json) |
| `menu-bar` | Menu Bar | [`components/ui/glass/menu-bar.tsx`](upstream-source/components/ui/glass/menu-bar.tsx) | [`public/r/menu-bar.json`](upstream-source/public/r/menu-bar.json) |
| `date-picker-input` | Date Picker Input | [`components/ui/glass/date-picker-input.tsx`](upstream-source/components/ui/glass/date-picker-input.tsx) | [`public/r/date-picker-input.json`](upstream-source/public/r/date-picker-input.json) |
| `context-menu` | Context Menu | [`components/ui/glass/context-menu.tsx`](upstream-source/components/ui/glass/context-menu.tsx) | [`public/r/context-menu.json`](upstream-source/public/r/context-menu.json) |
| `carousel` | Carousel | [`components/ui/glass/carousel.tsx`](upstream-source/components/ui/glass/carousel.tsx) | [`public/r/carousel.json`](upstream-source/public/r/carousel.json) |

## Shared liquid glass engine registry item

The `liquid-glass` item (Liquid Glass) is a shared base/UI payload rather than an additional glass wrapper. Its manifest is [`public/r/liquid-glass.json`](upstream-source/public/r/liquid-glass.json); shared primitives and engine code remain in their original paths under `components/ui/` and `lib/liquid-glass/`.

## Inventory notes

The upstream README names 49 components. The supplied paste lists 41; the pinned source also contains `button-group`, `input-group`, `empty-state`, `menu-bar`, `date-picker-input`, `context-menu`, `carousel`, and `spinner`. They are included because they are present in the complete source snapshot and registry. The separately registered `liquid-glass` UI item is the shared engine required by some registry dependencies.

The source project includes the docs site, Storybook, component demos, shared primitives, liquid-glass renderer, assets, generated registry responses, tests, and development configuration. This is a separate Next.js/Tailwind project; it is not a MUI component module. See [use cases](USE_CASES.md), [dependencies](DEPENDENCIES.md), and [attribution](ATTRIBUTION.md).

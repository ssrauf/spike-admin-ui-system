# shadcn-components-blocks source catalog

The complete pinned upstream project is preserved at [`upstream-source/`](upstream-source/) in its original directory layout. The rows below map the supplied categories to the original `examples/<slug>/<variant>/page.tsx` files. Shared helpers remain in their original folders; no examples were combined or rewritten.

## Supplied UI components

The user-listed 39 component categories map to 94 individual example pages.

| Component | Variant folders | Exact upstream category folder |
|---|---|---|
| Accordion | `01` | [`examples/accordion/`](upstream-source/examples/accordion/) |
| Alert | `01`–`06` | [`examples/alert/`](upstream-source/examples/alert/) |
| Alert Dialog | `01`–`03` | [`examples/alert-dialog/`](upstream-source/examples/alert-dialog/) |
| Avatar | `01`–`06` | [`examples/avatar/`](upstream-source/examples/avatar/) |
| Badge | `01`–`04` | [`examples/badge/`](upstream-source/examples/badge/) |
| Breadcrumb | `01`–`02` | [`examples/breadcrumb/`](upstream-source/examples/breadcrumb/) |
| Button | `01`–`04` | [`examples/button/`](upstream-source/examples/button/) |
| Calendar | `01` | [`examples/calendar/`](upstream-source/examples/calendar/) |
| Card | `01` | [`examples/card/`](upstream-source/examples/card/) |
| Carousel | `01`–`03` | [`examples/carousel/`](upstream-source/examples/carousel/) |
| Chart | `01` | [`examples/chart/`](upstream-source/examples/chart/) |
| Checkbox | `01`–`04` | [`examples/checkbox/`](upstream-source/examples/checkbox/) |
| Collapsible | `01` | [`examples/collapsible/`](upstream-source/examples/collapsible/) |
| Combobox | `01`–`04` | [`examples/combobox/`](upstream-source/examples/combobox/) |
| Command | `01` | [`examples/command/`](upstream-source/examples/command/) |
| Context Menu | `01` | [`examples/context-menu/`](upstream-source/examples/context-menu/) |
| Data Table | `01`–`03` | [`examples/data-table/`](upstream-source/examples/data-table/) |
| Date Picker | `01` | [`examples/date-picker/`](upstream-source/examples/date-picker/) |
| Dialog | `01`–`02` | [`examples/dialog/`](upstream-source/examples/dialog/) |
| Drawer | `01` | [`examples/drawer/`](upstream-source/examples/drawer/) |
| Dropdown Menu | `01` | [`examples/dropdown-menu/`](upstream-source/examples/dropdown-menu/) |
| Hover Card | `01` | [`examples/hover-card/`](upstream-source/examples/hover-card/) |
| Input | `01`–`15` | [`examples/input/`](upstream-source/examples/input/) |
| Input OTP | `01` | [`examples/input-otp/`](upstream-source/examples/input-otp/) |
| Menubar | `01` | [`examples/menubar/`](upstream-source/examples/menubar/) |
| Navigation Menu | `01` | [`examples/navigation-menu/`](upstream-source/examples/navigation-menu/) |
| Pagination | `01`–`06` | [`examples/pagination/`](upstream-source/examples/pagination/) |
| Popover | `01` | [`examples/popover/`](upstream-source/examples/popover/) |
| Progress | `01` | [`examples/progress/`](upstream-source/examples/progress/) |
| Radio Group | `01`–`06` | [`examples/radio-group/`](upstream-source/examples/radio-group/) |
| Select | `01` | [`examples/select/`](upstream-source/examples/select/) |
| Sheet | `01` | [`examples/sheet/`](upstream-source/examples/sheet/) |
| Skeleton | `01` | [`examples/skeleton/`](upstream-source/examples/skeleton/) |
| Sidebar | `01` | [`examples/sidebar/`](upstream-source/examples/sidebar/) |
| Slider | `01` | [`examples/slider/`](upstream-source/examples/slider/) |
| Switch | `01` | [`examples/switch/`](upstream-source/examples/switch/) |
| Tabs | `01`–`02` | [`examples/tabs/`](upstream-source/examples/tabs/) |
| Toggle Group | `01` | [`examples/toggle-group/`](upstream-source/examples/toggle-group/) |
| Tooltip | `01` | [`examples/tooltip/`](upstream-source/examples/tooltip/) |

## Supplied UI blocks

The seven block categories contain 11 individual example pages.

| Block category | Variant folders | Exact upstream category folder |
|---|---|---|
| Hero Sections | `01`–`02` | [`examples/hero-sections/`](upstream-source/examples/hero-sections/) |
| CTA Sections | `01`–`02` | [`examples/cta-sections/`](upstream-source/examples/cta-sections/) |
| Pricing Sections | `01` | [`examples/pricing-sections/`](upstream-source/examples/pricing-sections/) |
| Newsletter Sections | `01` | [`examples/newsletter-sections/`](upstream-source/examples/newsletter-sections/) |
| Testimonials | `01` | [`examples/testimonials/`](upstream-source/examples/testimonials/) |
| Blog Sections | `01`–`02` | [`examples/blog-sections/`](upstream-source/examples/blog-sections/) |
| Team Sections | `01`–`02` | [`examples/team-sections/`](upstream-source/examples/team-sections/) |

## Additional upstream inventory

The pinned `config/component-tree.json` has 47 categories and 106 example pages in total. It includes one additional `toggle` component category, not named in the supplied list; its exact source is kept separately at [`examples/toggle/`](upstream-source/examples/toggle/). This yields 40 component categories and seven block categories in the full upstream tree.

The pinned `config/components.json` also contains 78 `registryName` occurrences representing 74 distinct IDs, including additional ecommerce and marketing entries and `isPro` metadata. This exact configuration is preserved at [`config/components.json`](upstream-source/config/components.json), but the unavailable registry prevented verification or retrieval of those separate JSON payloads. These references are not represented as locally imported registry components.

For practical placement ideas for every local example category, see [Use cases](USE_CASES.md). The full project requires its own dependency set and remains isolated; see [Dependencies](DEPENDENCIES.md). License and registry limitations are recorded in [Attribution](ATTRIBUTION.md).

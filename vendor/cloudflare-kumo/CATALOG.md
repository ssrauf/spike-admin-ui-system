# Cloudflare Kumo source catalog

This catalog separates the **49 package component entrypoints** (`@cloudflare/kumo/components/*`) from the **40 granular primitive import paths** and the **three CLI-installed blocks**. Entry-point count is not a count of all named React exports: some entrypoints export multiple components (for example `input`, `chart`, and `loader`). The local use-case notes are recommendations, not claims that these are official Kumo demos.

## Kumo component entrypoints (49)

### Action
- **Button** (`Action`) — npm entrypoint `@cloudflare/kumo/components/button`; upstream source [`button/`](./source/src/components/button/). [official docs](https://kumo-ui.com/components/button).
- **ButtonGroup** (`Action`) — npm entrypoint `@cloudflare/kumo/components/button-group`; upstream source [`button-group/`](./source/src/components/button-group/). [official docs](https://kumo-ui.com/components/button-group).
- **ClipboardText** (`Action`) — npm entrypoint `@cloudflare/kumo/components/clipboard-text`; upstream source [`clipboard-text/`](./source/src/components/clipboard-text/). [official docs](https://kumo-ui.com/components/clipboard-text) · [official docs](https://kumo-ui.com/changelog).
- **InlineCopyText** (`Action`) — npm entrypoint `@cloudflare/kumo/components/inline-copy-text`; upstream source [`inline-copy-text/`](./source/src/components/inline-copy-text/). [official docs](https://kumo-ui.com/components/inline-copy-text) · [official docs](https://kumo-ui.com/components/clipboard-text).

### Data Visualization
- **Chart** (`Data Visualization`) — npm entrypoint `@cloudflare/kumo/components/chart`; upstream source [`chart/`](./source/src/components/chart/). [official docs](https://kumo-ui.com/charts/) · [official docs](https://kumo-ui.com/charts/timeseries) · [official docs](https://kumo-ui.com/charts/custom).

### Display
- **Code** (`Display`) — npm entrypoint `@cloudflare/kumo/components/code`; upstream source [`code/`](./source/src/components/code/). [official docs](https://kumo-ui.com/components/code-highlighted).
- **Text** (`Display`) — npm entrypoint `@cloudflare/kumo/components/text`; upstream source [`text/`](./source/src/components/text/). [official docs](https://kumo-ui.com/components/text).
- **Badge** (`Display`) — npm entrypoint `@cloudflare/kumo/components/badge`; upstream source [`badge/`](./source/src/components/badge/). [official docs](https://kumo-ui.com/components/badge).
- **Empty** (`Display`) — npm entrypoint `@cloudflare/kumo/components/empty`; upstream source [`empty/`](./source/src/components/empty/). [official docs](https://kumo-ui.com/components/empty).
- **Meter** (`Display`) — npm entrypoint `@cloudflare/kumo/components/meter`; upstream source [`meter/`](./source/src/components/meter/). [official docs](https://kumo-ui.com/components/meter).
- **LayerCard** (`Display`) — npm entrypoint `@cloudflare/kumo/components/layer-card`; upstream source [`layer-card/`](./source/src/components/layer-card/). [official docs](https://kumo-ui.com/components/layer-card).
- **Breadcrumbs** (`Display`) — npm entrypoint `@cloudflare/kumo/components/breadcrumbs`; upstream source [`breadcrumbs/`](./source/src/components/breadcrumbs/). [official docs](https://kumo-ui.com/components/breadcrumbs).
- **Collapsible** (`Display`) — npm entrypoint `@cloudflare/kumo/components/collapsible`; upstream source [`collapsible/`](./source/src/components/collapsible/). [official docs](https://kumo-ui.com/components/collapsible).

### Feedback
- **Toasty** (`Feedback`) — npm entrypoint `@cloudflare/kumo/components/toast`; upstream source [`toast/`](./source/src/components/toast/). [official docs](https://kumo-ui.com/components/toast).
- **Banner** (`Feedback`) — npm entrypoint `@cloudflare/kumo/components/banner`; upstream source [`banner/`](./source/src/components/banner/). [official docs](https://kumo-ui.com/components/banner).
- **Loader** (`Feedback`) — npm entrypoint `@cloudflare/kumo/components/loader`; upstream source [`loader/`](./source/src/components/loader/). [official docs](https://kumo-ui.com/components/loader).

### Input
- **Field** (`Input`) — npm entrypoint `@cloudflare/kumo/components/field`; upstream source [`field/`](./source/src/components/field/). [official docs](https://kumo-ui.com/api/component-registry).
- **Input** (`Input`) — npm entrypoint `@cloudflare/kumo/components/input`; upstream source [`input/`](./source/src/components/input/). [official docs](https://kumo-ui.com/components/input).
- **Radio** (`Input`) — npm entrypoint `@cloudflare/kumo/components/radio`; upstream source [`radio/`](./source/src/components/radio/). [official docs](https://kumo-ui.com/components/radio).
- **Select** (`Input`) — npm entrypoint `@cloudflare/kumo/components/select`; upstream source [`select/`](./source/src/components/select/). [official docs](https://kumo-ui.com/components/select).
- **Slider** (`Input`) — npm entrypoint `@cloudflare/kumo/components/slider`; upstream source [`slider/`](./source/src/components/slider/). [official docs](https://kumo-ui.com/components/slider).
- **Switch** (`Input`) — npm entrypoint `@cloudflare/kumo/components/switch`; upstream source [`switch/`](./source/src/components/switch/). [official docs](https://kumo-ui.com/components/switch).
- **Checkbox** (`Input`) — npm entrypoint `@cloudflare/kumo/components/checkbox`; upstream source [`checkbox/`](./source/src/components/checkbox/). [official docs](https://kumo-ui.com/components/checkbox).
- **Combobox** (`Input`) — npm entrypoint `@cloudflare/kumo/components/combobox`; upstream source [`combobox/`](./source/src/components/combobox/). [official docs](https://kumo-ui.com/components/combobox).
- **InputGroup** (`Input`) — npm entrypoint `@cloudflare/kumo/components/input-group`; upstream source [`input-group/`](./source/src/components/input-group/). [official docs](https://kumo-ui.com/components/input-group).
- **DateRangePicker** (`Input`) — npm entrypoint `@cloudflare/kumo/components/date-range-picker`; upstream source [`date-range-picker/`](./source/src/components/date-range-picker/). [official docs](https://kumo-ui.com/components/date-picker).

### Layout
- **Grid** (`Layout`) — npm entrypoint `@cloudflare/kumo/components/grid`; upstream source [`grid/`](./source/src/components/grid/). [official docs](https://kumo-ui.com/components/grid).
- **Surface** (`Layout`) — npm entrypoint `@cloudflare/kumo/components/surface`; upstream source [`surface/`](./source/src/components/surface/). [official docs](https://kumo-ui.com/components/layer-card) · [official docs](https://kumo-ui.com/api/component-registry).

### Navigation
- **Tabs** (`Navigation`) — npm entrypoint `@cloudflare/kumo/components/tabs`; upstream source [`tabs/`](./source/src/components/tabs/). [official docs](https://kumo-ui.com/components/tabs).
- **MenuBar** (`Navigation`) — npm entrypoint `@cloudflare/kumo/components/menubar`; upstream source [`menubar/`](./source/src/components/menubar/). [official docs](https://kumo-ui.com/components/menubar/).
- **Pagination** (`Navigation`) — npm entrypoint `@cloudflare/kumo/components/pagination`; upstream source [`pagination/`](./source/src/components/pagination/). [official docs](https://kumo-ui.com/components/pagination).
- **CommandPalette** (`Navigation`) — npm entrypoint `@cloudflare/kumo/components/command-palette`; upstream source [`command-palette/`](./source/src/components/command-palette/). [official docs](https://kumo-ui.com/components/command-palette).

### Other
- **Link** (`Other`) — npm entrypoint `@cloudflare/kumo/components/link`; upstream source [`link/`](./source/src/components/link/). [official docs](https://kumo-ui.com/components/link).
- **Label** (`Other`) — npm entrypoint `@cloudflare/kumo/components/label`; upstream source [`label/`](./source/src/components/label/). [official docs](https://kumo-ui.com/components/label).
- **Table** (`Other`) — npm entrypoint `@cloudflare/kumo/components/table`; upstream source [`table/`](./source/src/components/table/). [official docs](https://kumo-ui.com/components/table).
- **Sidebar** (`Other`) — npm entrypoint `@cloudflare/kumo/components/sidebar`; upstream source [`sidebar/`](./source/src/components/sidebar/). [official docs](https://kumo-ui.com/components/sidebar).
- **Toolbar** (`Other`) — npm entrypoint `@cloudflare/kumo/components/toolbar`; upstream source [`toolbar/`](./source/src/components/toolbar/). [official docs](https://kumo-ui.com/components/toolbar).
- **TagInput** (`Other`) — npm entrypoint `@cloudflare/kumo/components/tag-input`; upstream source [`tag-input/`](./source/src/components/tag-input/). [official docs](https://kumo-ui.com/components/tag-input).
- **DatePicker** (`Other`) — npm entrypoint `@cloudflare/kumo/components/date-picker`; upstream source [`date-picker/`](./source/src/components/date-picker/). [official docs](https://kumo-ui.com/components/date-picker).
- **Autocomplete** (`Other`) — npm entrypoint `@cloudflare/kumo/components/autocomplete`; upstream source [`autocomplete/`](./source/src/components/autocomplete/). [official docs](https://kumo-ui.com/components/autocomplete).
- **CloudflareLogo** (`Other`) — npm entrypoint `@cloudflare/kumo/components/cloudflare-logo`; upstream source [`cloudflare-logo/`](./source/src/components/cloudflare-logo/). [official docs](https://kumo-ui.com/components/cloudflare-logo).
- **SensitiveInput** (`Other`) — npm entrypoint `@cloudflare/kumo/components/sensitive-input`; upstream source [`sensitive-input/`](./source/src/components/sensitive-input/). [official docs](https://kumo-ui.com/components/sensitive-input).
- **TableOfContents** (`Other`) — npm entrypoint `@cloudflare/kumo/components/table-of-contents`; upstream source [`table-of-contents/`](./source/src/components/table-of-contents/). [official docs](https://kumo-ui.com/components/table-of-contents).

### Overlay
- **Dialog** (`Overlay`) — npm entrypoint `@cloudflare/kumo/components/dialog`; upstream source [`dialog/`](./source/src/components/dialog/). [official docs](https://kumo-ui.com/components/dialog).
- **Popover** (`Overlay`) — npm entrypoint `@cloudflare/kumo/components/popover`; upstream source [`popover/`](./source/src/components/popover/). [official docs](https://kumo-ui.com/components/popover).
- **Tooltip** (`Overlay`) — npm entrypoint `@cloudflare/kumo/components/tooltip`; upstream source [`tooltip/`](./source/src/components/tooltip/). [official docs](https://kumo-ui.com/components/tooltip).
- **DropdownMenu** (`Overlay`) — npm entrypoint `@cloudflare/kumo/components/dropdown`; upstream source [`dropdown/`](./source/src/components/dropdown/). [official docs](https://kumo-ui.com/components/dropdown).
- **LayerDialog** (`Overlay`) — npm entrypoint `@cloudflare/kumo/components/layer-dialog`; upstream source [`layer-dialog/`](./source/src/components/layer-dialog/). [official docs](https://kumo-ui.com/components/layer-dialog) · [official docs](https://kumo-ui.com/changelog).

### Flow diagrams (not in public registry)
- **Flow** (`Not listed in the official component registry; directed-flow diagram components`) — npm entrypoint `@cloudflare/kumo/components/flow`; upstream source [`flow/`](./source/src/components/flow/). [official docs](https://kumo-ui.com/components/flow).

## Generated Base UI primitive re-exports

The preserved Kumo package source contains `source/src/primitives/` as a separate implementation category. These are generated forwarding modules for Base UI exports, not Kumo-authored component implementations. The official installation guide describes 37 Base UI primitives; the package has additional granular primitive-path files, so the filesystem count is not presented as the number of Base UI primitives. Read the included generated scripts and package manifest before selecting a primitive.

## CLI-installed blocks (3)

These are copy-and-own compositions, not versioned npm component entrypoints. Kumo’s docs say installed block code belongs to the adopting application and may be customized.
- **Delete Resource** — [`delete-resource/`](./source/src/blocks/delete-resource/) (delete-resource.test.tsx, delete-resource.tsx, index.ts).
- **Page Header** — [`page-header/`](./source/src/blocks/page-header/) (index.ts, page-header.tsx).
- **Resource List** — [`resource-list/`](./source/src/blocks/resource-list/) (index.ts, resource-list.test.tsx, resource-list.tsx).

## Release artifacts

- Exact upstream source package subtree (364 files): [`source/`](./source/).
- Unpacked published npm release (`@cloudflare/kumo@2.19.1`, 569 files): [`npm-package/package/`](./npm-package/package/).
- Original npm tarball and registry metadata are retained in `npm-package/`; SHA-1 and SHA-512 integrity values are recorded in `ATTRIBUTION.md`.
- Detailed per-component application scenarios, behavior limits, and official links: [`USE_CASES.md`](./USE_CASES.md).

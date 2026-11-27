# Cloudflare Kumo component use cases

Practical application examples for each of the 49 package component entrypoints. These are recommendations based on the official component docs and source behavior, not claims that Kumo publishes these exact ecommerce or portfolio examples. Check the source API and accessibility notes before integration.

## Action

### Button

**Purpose:** A styled HTML button for in-place actions, supporting primary, secondary, ghost, destructive, secondary-destructive, and outline variants, four sizes, base/square/circle shapes, icons, disabled state, tooltips, and a loading state that shows a spinner and disables interaction.

**Ecommerce:** Use a primary Button for an in-place Add to cart or Place order action; set loading while the cart/order request is pending to prevent repeated interaction, and use a destructive variant for an explicitly confirmed Remove item action.

**Portfolio:** Use a primary Button to submit a portfolio contact form and set loading while the message is being sent; use a secondary or ghost Button for an in-page action such as revealing more project details.

**Other fit:** For navigation such as opening a project detail page, resume, or external profile, use Kumo's LinkButton rather than Button; Button is intended for in-place actions such as submitting, opening, or toggling UI.

**Notes:** Verified against Kumo's official documentation and linked source on 2026-11-27. The recommendations are practical applications, not claimed upstream examples. Important limitation: square/circle icon-only buttons require an accessible name via aria-label, aria-labelledby, or a suitable title; loading or disabled buttons cannot be interacted with, and navigation should use LinkButton.

**Sources:** [https://kumo-ui.com/components/button](https://kumo-ui.com/components/button) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/button/button.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/button/button.tsx)


### ButtonGroup

**Purpose:** Joins a small set of tightly coupled buttons—most commonly a primary action and a dropdown trigger—into one visually unified split-button control; it flattens inner corners and shares the border seam but does not provide toolbar keyboard semantics or action behavior itself.

**Ecommerce:** In an ecommerce product-management dashboard, use a split button labeled "Publish product" with a dropdown for tightly related alternatives such as "Save as draft", "Schedule publish", or "Publish and notify subscribers".

**Portfolio:** In a portfolio-site CMS editor, use a split button labeled "Publish project" with related secondary options such as "Save draft", "Preview", or "Schedule publication"; this is appropriate for the editing workflow, not for unrelated navigation links on the public portfolio page.

**Other fit:** For independent actions such as formatting controls or a page-level collection of unrelated commands, use Kumo Toolbar instead; ButtonGroup is intentionally not a replacement for a toolbar and should be reserved for tightly coupled controls.

**Notes:** The official documentation describes ButtonGroup as a layout wrapper and demonstrates split buttons with Button plus DropdownMenu. Give the group an aria-label, give an icon-only dropdown trigger its own aria-label, and match size and variant across both buttons. The docs do not state a deprecation; no deprecation was identified.

**Sources:** [https://kumo-ui.com/components/button-group](https://kumo-ui.com/components/button-group) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/button-group/button-group.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/button-group/button-group.tsx)


### ClipboardText

**Purpose:** Displays read-only text with a one-click button that copies either the displayed text or an optional alternate value to the clipboard; it can also mask the displayed value and provide reveal/hide and copy feedback controls.

**Ecommerce:** On an order-confirmation or returns page, show a read-only shipment-tracking URL or referral code with one-click copying so a customer can paste it into a message or carrier site; use the tooltip option for explicit Copy/Copied feedback.

**Portfolio:** On a developer portfolio, show a project’s live-demo URL, repository URL, or install command as a compact read-only value visitors can copy without selecting text manually; use the small size for dense project cards.

**Other fit:** A developer/admin dashboard can show an API key or webhook signing value with masked=true and textToCopy set to the full secret while displaying a masked or redacted string. This is only a UI concealment/reveal control, not a security boundary, so access control and secret handling must be implemented separately.

**Notes:** The official documentation and source define ClipboardText as read-only and document text, textToCopy, masked, size, tooltip, labels, and onCopy behavior; the page’s examples include short text, API-key-style values, masked values, alternate copy text, long URLs, and tooltip feedback. Copying depends on browser clipboard support or the component’s fallback and can fail, so it is not an editable field or guaranteed secret-protection mechanism. The changelog records masked support in Kumo 2.17.0 and shows no deprecation notice for this component.

**Sources:** [https://kumo-ui.com/components/clipboard-text](https://kumo-ui.com/components/clipboard-text) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/clipboard-text/clipboard-text.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/clipboard-text/clipboard-text.tsx) · [https://kumo-ui.com/changelog](https://kumo-ui.com/changelog)


### InlineCopyText

**Purpose:** A compact, borderless control that copies a short inline value—string children by default, or an explicitly supplied value when the displayed content is richer—within dense interfaces such as table or resource rows.

**Ecommerce:** In an order-management or fulfillment table, let staff copy a short order ID, shipment ID, or SKU directly from its row without opening a detail page; for example, the displayed order ID can expose an accessible ‘Copy order ID’ label and a brief copied confirmation.

**Portfolio:** For a developer portfolio with a project/deployment dashboard, let the owner copy a short repository, deployment, or case-study record ID from a compact project row. This is less natural on a purely public, narrative portfolio because visitors rarely need IDs; use it only where the portfolio includes operational/project metadata.

**Other fit:** A resource or infrastructure dashboard is a stronger fit: copy database IDs, API keys’ non-secret identifiers, workspace IDs, or similar short values from dense resource rows. If the value should look like a read-only input with an always-visible copy button, use Kumo’s ClipboardText instead.

**Notes:** The behavior and distinction from ClipboardText are verified from the official Kumo documentation; the ecommerce and portfolio recommendations are practical extrapolations, not claimed upstream examples. Important constraints: heading variants are not supported; non-string children require the value prop; accessible labels are provided through labels for localization; the docs do not indicate deprecation of InlineCopyText itself.

**Sources:** [https://kumo-ui.com/components/inline-copy-text](https://kumo-ui.com/components/inline-copy-text) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/inline-copy-text/inline-copy-text.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/inline-copy-text/inline-copy-text.tsx) · [https://kumo-ui.com/components/clipboard-text](https://kumo-ui.com/components/clipboard-text)


## Data Visualization

### Chart

**Purpose:** A low-level Kumo wrapper around Apache ECharts for rendering configurable charts, with Kumo also exporting specialized timeseries, map, palette, and legend-related chart components.

**Ecommerce:** Use it in an ecommerce analytics dashboard to show daily orders or revenue as a TimeseriesChart, and use a custom ECharts configuration for category-sales share or inventory-status breakdowns; the documented time-series support includes timestamp/value tuples, tooltips, range selection, reference markers, and thresholds.

**Portfolio:** Use it in an investment portfolio dashboard to plot portfolio value, benchmark, and drawdown over time with TimeseriesChart, adding markers for deposits or rebalancing and thresholds for risk limits; a custom Chart can render allocation by asset class as a pie or other ECharts series.

**Other fit:** A particularly natural context is an operations or observability dashboard: chart request/error rates over time, mark deployments, and show quota or latency thresholds. This is an inferred application recommendation, not an upstream Kumo example.

**Notes:** Kumo documents Chart as built on ECharts and requires echarts as a dependency; it recommends importing only the ECharts components needed for bundle size. The component is low-level rather than an ecommerce- or portfolio-specific visualization, so the scenarios above are grounded adaptations, not claimed upstream examples. For custom HTML tooltips, the docs expose dangerousHtmlFormatter and strongly recommend sanitizing user-provided values (for example with echarts.format.encodeHTML) to avoid XSS; no deprecation is stated in the reviewed official docs.

**Sources:** [https://kumo-ui.com/charts/](https://kumo-ui.com/charts/) · [https://kumo-ui.com/charts/timeseries](https://kumo-ui.com/charts/timeseries) · [https://kumo-ui.com/charts/custom](https://kumo-ui.com/charts/custom) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/chart/chart.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/chart/chart.tsx)


## Display

### Code

**Purpose:** Displays source code with Shiki-powered VS Code-quality syntax highlighting, optional line numbers, highlighted lines, plain styling, and copy-to-clipboard support.

**Ecommerce:** In an ecommerce merchant/developer portal, show a copyable, syntax-highlighted webhook or checkout-integration snippet (for example, a TypeScript API call) alongside setup instructions so merchants can implement the integration accurately.

**Portfolio:** In a developer portfolio, present selected project snippets—such as a React component or API handler—with language highlighting, line numbers, and emphasized lines to make the implementation details readable in a case-study page.

**Other fit:** A documentation or developer-education site is the most natural context: render multi-language configuration, CLI, JSON, CSS, and framework examples with a shared ShikiProvider, or use server-side highlighting for static pages.

**Notes:** The documentation describes the current component as CodeHighlighted, imported from @cloudflare/kumo/code and requiring a ShikiProvider with configured languages; themes are fixed to github-light and vesper, unsupported languages can fail to highlight, and Shiki adds lazy-loaded bundle cost (about 75 KB minimal, 95 KB standard, or 250 KB for 15+ languages). The legacy Code and CodeBlock components are deprecated and planned for removal in v2.0, so new work should use CodeHighlighted.

**Sources:** [https://kumo-ui.com/components/code-highlighted](https://kumo-ui.com/components/code-highlighted) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/code/code.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/code/code.tsx)


### Text

**Purpose:** A typography component that applies consistent heading, body, secondary, success/error, and monospace styles while allowing an explicit semantic HTML element and optional overflow truncation.

**Ecommerce:** In a product-card or order-summary UI, use Text with `as="h3"` and the `heading` variant for the product name, `secondary` for muted SKU or shipping details, `success`/`error` for fulfillment status, and `truncate` for long product names in constrained card or flex layouts.

**Portfolio:** In a project-gallery page, use Text with explicit `as="h2"`/`as="h3"` for project titles, body or secondary variants for descriptions and metadata, and `mono` or `mono-secondary` for repository names, technologies, or code-like labels.

**Other fit:** Not needed: both ecommerce and portfolio presentation are natural applications for this typography component; the documentation does not present these scenarios as upstream examples.

**Notes:** The `variant` controls visual styling, not document semantics: heading, monospace, and deprecated heading variants default to `span`, so real headings must set `as` to the appropriate h1-h6 element. Body variants default to `p`; `truncate` adds CSS ellipsis classes and is intended for overflow in flex/grid contexts. `bold` and general sizing apply only to copy variants; monospace variants only support the documented sizes and cannot be bold. `heading1`, `heading2`, and `heading3` are deprecated and should be replaced by `heading` with explicit `size` and `as`.

**Sources:** [https://kumo-ui.com/components/text](https://kumo-ui.com/components/text) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/text/text.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/text/text.tsx)


### Badge

**Purpose:** A small label for showing status, categorization, or metadata, with filled semantic/color variants, optional icons, and a dot-style status appearance.

**Ecommerce:** On product cards or order rows, use semantic badges such as "New", "In stock", "Sale", or "Delayed" to surface concise product or fulfillment status without replacing the product title, price, or accessible explanatory text.

**Portfolio:** On project cards, use badges such as "Featured", "Open source", "Case study", or "In progress" to categorize work at a glance; wrap the Badge in Kumo’s Link when the label itself should navigate to related content.

**Other fit:** Also well suited to admin or operations dashboards for compact service states such as "Healthy", "Warning", or "Error"; use the dot appearance for these supported statuses.

**Notes:** The official docs describe Badge as a small label for status, categorization, or metadata and document semantic variants, color variants, linked badges, icons, and dot badges. Dot appearance is supported only with success, warning, error, and neutral variants, and dot badges do not accept icons; no deprecation is stated on the official page. The ecommerce and portfolio recommendations are application-specific suggestions, not claimed as upstream examples.

**Sources:** [https://kumo-ui.com/components/badge](https://kumo-ui.com/components/badge) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/badge/badge.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/badge/badge.tsx)


### Empty

**Purpose:** Displays a styled empty state when a list, table, page, or other data view has no content, with optional icon, description, copyable shell command, and custom actions.

**Ecommerce:** On a shop’s filtered product-results page, show ‘No products match these filters’ with a brief suggestion to adjust filters and a contents action such as ‘Clear filters’ or ‘Browse all products’.

**Portfolio:** On a portfolio site’s project listing after a visitor selects a category with no matching work, show ‘No projects in this category’ and provide a ‘View all projects’ action through contents.

**Other fit:** A natural alternative is an internal portfolio/CMS dashboard with no published projects: use Empty with ‘No projects published’, an explanatory description, and a ‘Create project’ action. The commandLine prop is better reserved for developer/admin workflows where a shell command is genuinely useful.

**Notes:** The official docs and source define Empty as a no-content/data placeholder with sm/base/lg sizes; title is required, while icon, description, commandLine, contents, and className are optional. No deprecation is stated. It renders a bordered, padded container and provides no built-in data loading, filtering, or navigation behavior; applications must supply actions and state handling via contents.

**Sources:** [https://kumo-ui.com/components/empty](https://kumo-ui.com/components/empty) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/empty/empty.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/empty/empty.tsx)


### Meter

**Purpose:** Displays a numeric measurement as a filled bar within a known min-to-max range, with a label and an optional percentage or custom value string.

**Ecommerce:** On a seller or customer account page, show monthly API calls, file storage, or product-upload quota usage—for example, label it ‘Storage used’, pass the current value with an appropriate max, and use customValue to display ‘7.5 GB / 10 GB’. This is a grounded application of the documented quota/usage pattern, not an upstream ecommerce example.

**Portfolio:** A conventional visual portfolio does not usually need a Meter; using it for subjective skill percentages would imply unjustified precision. If the portfolio includes a measurable client-project dashboard, it could show completion of a fixed deliverable scope, such as ‘Case study assets delivered 8 / 10’, via customValue; otherwise this scenario is unnatural.

**Other fit:** A SaaS settings or billing dashboard is a better general context: show plan limits such as seats used, monthly requests, or storage consumed, using min/max for the known range and customValue for an absolute ‘used / limit’ display.

**Notes:** The official docs and source show required label text, value, optional min/max inherited from the underlying meter (defaults 0 and 100), optional customValue, and showValue control. The component is not documented as deprecated; the source says variants are currently empty/reserved for future additions. Use it for determinate numeric measurements within a known range, not indeterminate loading states or subjective ratings without a defensible scale.

**Sources:** [https://kumo-ui.com/components/meter](https://kumo-ui.com/components/meter) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/meter/meter.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/meter/meter.tsx)


### LayerCard

**Purpose:** A composable card container that provides either a simple surface or a two-level layered layout with Secondary and Primary sections for navigation labels, feature highlights, or compact content panels.

**Ecommerce:** Use it for a product-collection navigation tile: put a collection name such as "New arrivals" in LayerCard.Secondary and a short value proposition or item count in LayerCard.Primary, with an explicit Link or Button inside the card to open the collection.

**Portfolio:** Use it for a portfolio project tile: place the project category or status in LayerCard.Secondary and the project title plus a brief outcome summary in LayerCard.Primary; make the tile’s action an explicit link to the case-study page rather than assuming the card itself is clickable.

**Other fit:** A particularly natural context is an operations or analytics dashboard: the official docs demonstrate a LayerCard containing a compact search field, segmented status tabs, filtered rows, and a results footer. It can also group documentation or onboarding navigation cards.

**Notes:** The component is presentation-only: its implementation renders div-based containers and sections, and it does not provide built-in card-link, click, selection, image, or data behaviors. Add accessible Link/Button controls explicitly when navigation or actions are needed. The source defines no current variant options (the variant object is reserved for future additions); no deprecation is stated in the official docs or source.

**Sources:** [https://kumo-ui.com/components/layer-card](https://kumo-ui.com/components/layer-card) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/layer-card/layer-card.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/layer-card/layer-card.tsx)


### Breadcrumbs

**Purpose:** A navigation trail that shows the current page’s location within a hierarchy, using linked ancestor items and a distinct current-page item.

**Ecommerce:** On a product-detail page, show Home > Shop > Category > Product, making Home, Shop, and Category clickable via Breadcrumbs.Link while marking the product as Breadcrumbs.Current; on narrow screens Kumo automatically reduces trails longer than two items to an ellipsis plus the parent and current items.

**Portfolio:** On a case-study detail page, show Home > Work > Case Studies > Project Name, linking the higher-level portfolio sections and marking the project name as the current page; this is a natural use for navigating a portfolio’s content hierarchy.

**Other fit:** Also suitable for documentation, analytics, or admin pages with nested sections; the official examples use Home > Docs > Breadcrumbs and Worker Analytics as a root/current item.

**Notes:** The docs list Breadcrumbs, Breadcrumbs.Link, Breadcrumbs.Current, Breadcrumbs.Separator, and Breadcrumbs.Clipboard, with sm/base sizes, icons, loading state, and optional clipboard copying. The source shows semantic nav with aria-label="breadcrumb" and aria-current="page", plus automatic mobile reduction for trails over two breadcrumb items. Consumers must compose the trail and separators themselves; Breadcrumbs.Link requires href, while Clipboard relies on navigator.clipboard and may fail where clipboard access is unavailable. No deprecation notice appears in the official docs or source reviewed.

**Sources:** [https://kumo-ui.com/components/breadcrumbs](https://kumo-ui.com/components/breadcrumbs) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/breadcrumbs/breadcrumbs.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/breadcrumbs/breadcrumbs.tsx)


### Collapsible

**Purpose:** A composable disclosure control that toggles a panel’s visibility, with separate root, trigger, and panel parts plus optional Kumo-styled defaults.

**Ecommerce:** On a product-detail page, let shoppers expand secondary information such as shipping estimates, return policy, materials, or sizing guidance without making the primary product and purchase actions harder to scan; use a custom Trigger when the disclosure needs product-specific styling.

**Portfolio:** On a portfolio project case-study page, let visitors expand supporting details such as the design process, technology stack, constraints, or outcome metrics while keeping the project summary concise; use multiple Collapsible.Root instances for independently expandable sections or coordinate their state for a single-open accordion pattern.

**Other fit:** A natural broader context is an FAQ or settings form: the official examples show multiple FAQ-style items and form controls inside a panel. If a menu requires navigation semantics rather than merely revealing content, use a dedicated navigation/menu component instead.

**Notes:** Kumo documents Collapsible as built on Base UI and supports controlled or uncontrolled open state, custom trigger rendering, disabled state, and DefaultTrigger/DefaultPanel styling. Panels are not kept mounted when closed by default, so transient internal state such as form input values can be lost unless keepMounted is set; the accordion behavior is a composition pattern implemented by coordinating multiple roots, not a separate built-in accordion component. The ecommerce and portfolio recommendations are application-specific suggestions, not claimed upstream examples.

**Sources:** [https://kumo-ui.com/components/collapsible](https://kumo-ui.com/components/collapsible) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/collapsible/collapsible.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/collapsible/collapsible.tsx)


## Feedback

### Toasty

**Purpose:** Toasty is Kumo’s toast notification provider and viewport, rendering brief, dismissible messages for an application while useKumoToastManager() (or a supplied manager) adds, updates, deduplicates, and resolves notifications.

**Ecommerce:** After an add-to-cart or wishlist action succeeds, show a success toast such as “Added to cart” with an optional “View cart” action; use a stable id if repeated clicks should update one notification rather than stack duplicates.

**Portfolio:** After a portfolio contact form is submitted, show a success toast confirming that the message was sent, and use an error toast if submission fails; keep the full form validation and any required correction inline rather than relying on the transient toast.

**Other fit:** A particularly natural context is an admin or developer dashboard: use the promise API to show loading, success, or error states for an asynchronous deployment, data-sync, or settings-save operation, with functional updates when the result becomes available.

**Notes:** The Kumo docs and source show Toasty wrapping the app with a provider and portal viewport (fixed bottom-right by the source), with stacked/animated toasts, swipe-to-dismiss, hover expansion, variants, actions, custom content, a default 5000 ms timeout, deduplication by stable id, and promise-based state transitions. No deprecation notice is stated in the reviewed official docs or source. It is transient feedback, so it should not carry essential content, lengthy instructions, or the sole presentation of critical errors; the docs require descendants that use the manager to be inside Toasty unless an external manager is supplied.

**Sources:** [https://kumo-ui.com/components/toast](https://kumo-ui.com/components/toast) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/toast/toast.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/toast/toast.tsx)


### Banner

**Purpose:** Displays a contextual inline message for informational, warning, error, or secondary states, with optional icon, title/description, and trailing CTA or link actions.

**Ecommerce:** On an account or checkout page, show an alert banner when a saved payment method needs review, with a trailing "Update payment" link to Billing; use the error variant for a failed save with a "Retry" action.

**Portfolio:** On a portfolio homepage, show a temporary informational banner announcing a newly published case study or current availability, with a trailing link to "View case study" or "Get in touch"; this is a proposed application, not an upstream example.

**Other fit:** A particularly natural context is a SaaS/admin dashboard: communicate maintenance windows, expiring sessions, failed saves, or account billing issues inline with an appropriate action. It is less suitable as a transient toast or modal because the documented component is an inline contextual message bar.

**Notes:** The official docs document default, alert, error, and secondary variants; optional icons; structured title/description content; Banner.Action buttons or href-based links; and a compact size for dialogs or constrained spaces. The action slot is used in structured mode (when title or description is present), and compact banners render a Kumo Link inline while Banner.Action renders at the trailing end. No deprecation is stated on the official page.

**Sources:** [https://kumo-ui.com/components/banner](https://kumo-ui.com/components/banner) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/banner/banner.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/banner/banner.tsx)


### Loader

**Purpose:** An animated circular SVG spinner that communicates that an operation or content load is still in progress, with preset or custom pixel sizes and an accessible status label.

**Ecommerce:** Show a small Loader inline in an Add-to-cart or cart-update control while the request is pending, preventing the shopper from mistaking the delayed response for a failed action; use the default accessible label or provide a translated aria-label.

**Portfolio:** Show a Loader while a portfolio case-study page fetches project details or a filtered project gallery is loading, so visitors receive immediate feedback before the content appears.

**Other fit:** For layouts where the eventual shape of content should be previewed rather than merely indicating activity, use the module's separately exported SkeletonLine instead; Loader is best for short, indeterminate waits and is not a progress meter.

**Notes:** The official docs describe Loader as a loading spinner and document sm (16px), base (24px), lg (32px), and custom numeric sizes. The official source implements an indeterminate animated SVG with role=status and a default aria-label of "Loading" (customizable for translation), and the module index separately exports SkeletonLine. No deprecation or other limitation is stated in the reviewed official documentation; because it is indeterminate, pair it with an actual progress indicator when percentage or completion progress matters.

**Sources:** [https://kumo-ui.com/components/loader](https://kumo-ui.com/components/loader) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/loader/loader.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/loader/loader.tsx) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/loader/index.ts](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/loader/index.ts)


## Input

### Field

**Purpose:** A Kumo form-field wrapper that associates a label with a child control and renders optional helper text or a validation error, with layout support for checkbox and switch controls.

**Ecommerce:** Use it around checkout shipping-address controls such as street, city, postal code, and country, giving each control a consistent label and helper text (for example, delivery-area guidance) and replacing that description with the relevant validation error when the submitted value is invalid.

**Portfolio:** Use it around a portfolio contact or project-inquiry form—for example, name, email, project type, and message—so every control has consistent accessible labeling, optional explanatory copy, and inline validation feedback.

**Other fit:** No alternate context is necessary: both ecommerce checkout forms and portfolio inquiry forms are natural uses. For a non-form layout, use ordinary text/layout components instead; Field is specifically a wrapper around form controls, not a standalone input or validation engine.

**Notes:** The official registry and source describe Field as built on Base UI Field primitives, accepting a child control plus label, description, error, label tooltip, required/optional indication, hideLabel, and controlFirst behavior. The implementation renders the description only when no error is supplied, and its typed error includes both a message and a browser ValidityState match key; it does not itself perform business-rule validation. Field currently has no variant options, and the use cases above are practical recommendations inferred from the component behavior, not claimed upstream examples.

**Sources:** [https://kumo-ui.com/api/component-registry](https://kumo-ui.com/api/component-registry) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/field/field.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/field/field.tsx) · [https://github.com/cloudflare/kumo/tree/main/packages/kumo/src/components/field](https://github.com/cloudflare/kumo/tree/main/packages/kumo/src/components/field) · [https://github.com/cloudflare/kumo](https://github.com/cloudflare/kumo)


### Input

**Purpose:** A styled HTML single-line text input with optional built-in label, description, tooltip, validation/error presentation, sizing, disabled state, controlled-value handlers, and support for standard input types.

**Ecommerce:** Use it for a product-search field or checkout data such as email, phone, address line, or promo code; for a compact search field without the built-in label, provide an explicit aria-label (for example, "Search products") and connect its value to the catalog query.

**Portfolio:** Use it in a portfolio contact or inquiry form for single-line fields such as name, email, company, project URL, or budget, with labels, helper text, and validation errors; use the module's InputArea/Textarea export instead for the visitor's longer message.

**Other fit:** It is also well suited to dashboard/settings forms such as API keys, hostnames, usernames, and URLs; use InputArea/Textarea rather than Input when the expected value is multi-line prose.

**Notes:** These recommendations are derived from the official API and examples, not presented as upstream application examples. The component accepts standard HTML input attributes and types, but it is a single-line input; a label or aria-label/aria-labelledby is required for an accessible name. The source marks variant="error" deprecated: pass error instead, which automatically applies error styling. The same module exports InputArea and Textarea (Textarea is an alias), with optional auto-resizing for multi-line content.

**Sources:** [https://kumo-ui.com/components/input](https://kumo-ui.com/components/input) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/input/input.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/input/input.tsx) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/input/index.ts](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/input/index.ts) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/input/input-area.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/input/input-area.tsx)


### Radio

**Purpose:** A Radio.Group containing Radio.Item options lets a user select exactly one option from a set, with keyboard navigation and semantic fieldset/legend grouping.

**Ecommerce:** Checkout shipping method: let the shopper choose one mutually exclusive option such as Standard (5–7 days), Express (2–3 days), or Overnight, optionally showing explanatory helper text.

**Portfolio:** Portfolio contact form: let a prospective client select one inquiry type—website, branding, or consulting—before submitting; these are mutually exclusive categories for routing the request.

**Other fit:** Account or notification settings: let a user choose one notification preference, such as Email, SMS, or Push. If the choice is instead meant to switch displayed content panels, use Kumo Tabs rather than Radio, as the documentation specifically recommends Tabs for that interaction.

**Notes:** These are application recommendations derived from the documented single-select behavior, not claimed upstream examples. The component must be used within Radio.Group; the segmented appearance is intended for small, short-label groups that fit on one line and does not wrap, shrink, or truncate, so the default appearance is preferable for long labels, large option sets, narrow layouts, or translations. No deprecation is indicated in the official documentation.

**Sources:** [https://kumo-ui.com/components/radio](https://kumo-ui.com/components/radio) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/radio/radio.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/radio/radio.tsx) · [https://base-ui.com/react/components/radio-group](https://base-ui.com/react/components/radio-group)


### Select

**Purpose:** A Kumo-styled dropdown that opens a button-triggered list of options for choosing one value, with support for labels, descriptions, validation errors, placeholders, disabled options, loading, grouped options, custom value rendering, and optional multiple selection.

**Ecommerce:** Use it in a product-listing filter or checkout form for a finite choice such as shipping region, sort order, product category, or size; enable `multiple` when shoppers need several categories or sizes, and provide a visible label or accessible name.

**Portfolio:** Use it on a portfolio/projects page to let visitors filter projects by a finite taxonomy such as discipline, technology, or year; use the single-select mode for one active filter or `multiple` for combined technology filters.

**Other fit:** A stronger general context is an internal/admin form: assign an owner, choose an issue type, deployment region, plan, or priority, with disabled unavailable options and an error message for required selections.

**Notes:** These are application recommendations derived from the documented behavior, not claimed upstream Kumo examples. The component requires an accessible name via `label`, `aria-label`, or `aria-labelledby`; `hideLabel` is deprecated in favor of `aria-label`, and object-valued options use reference equality unless `isItemEqualToValue` is supplied. It is a finite-option dropdown rather than a free-text search input.

**Sources:** [https://kumo-ui.com/components/select](https://kumo-ui.com/components/select) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/select/select.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/select/select.tsx) · [https://base-ui.com/react/components/select](https://base-ui.com/react/components/select)


### Slider

**Purpose:** A single- or dual-thumb numeric input for choosing one number or a range by dragging along a track, with configurable min/max/step, formatting, controlled state, and accessible keyboard interaction.

**Ecommerce:** Use a two-thumb Slider as a product-list price filter: set min/max to the catalog price bounds, step to the desired currency increment, label it "Price range", and use getAriaLabel to distinguish "Minimum price" and "Maximum price"; apply the selected range to the results query.

**Portfolio:** Use a two-thumb Slider on a portfolio project index to filter projects by a numeric year range (for example, 2018–2026), with step=1 and separate accessible names for the start and end years; this is a natural use because the component supports numeric ranges, though it is a recommended application rather than an upstream Kumo example.

**Other fit:** A better non-ecommerce context is an analytics or media-settings dashboard: use a controlled single-thumb Slider for a numeric setting such as sampling rate, brightness, volume, or match-count threshold, using min/max/step and Intl.NumberFormat formatting as needed.

**Notes:** The Kumo documentation explicitly demonstrates basic, range, custom range/step, formatted-value, controlled, disabled, and accessibility behavior. It states that Slider is built on Base UI’s Slider and passes through value, defaultValue, min, max, step, format, and onValueChange. It is numeric rather than a semantic date or currency control, so date/year and price use cases should map those domains to numeric bounds and provide clear labels/formatting; range thumbs require distinct accessible names via getAriaLabel when a visible label is insufficient. No deprecation is stated on the official page.

**Sources:** [https://kumo-ui.com/components/slider](https://kumo-ui.com/components/slider) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/slider/slider.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/slider/slider.tsx) · [https://base-ui.com/react/components/slider](https://base-ui.com/react/components/slider)


### Switch

**Purpose:** A two-state button for representing and changing an on/off setting, with optional labeling, disabled state, sizing, visual variants, and grouped legend/description/error support.

**Ecommerce:** On a product detail page, let a shopper turn on a clearly labeled ‘Notify me about price drops’ or ‘Back-in-stock alerts’ preference; persist the boolean setting and disable the switch when the shopper is not signed in or the product cannot support alerts.

**Portfolio:** In a portfolio’s contact or availability settings, let the owner toggle ‘Available for freelance projects’ on or off; use the switch’s label and state to control whether an availability badge and inquiry call-to-action appear publicly.

**Other fit:** A better general app context is account preferences: group independent Email, SMS, and Push notification settings under a shared legend, using the group description or error support when relevant. A switch is best for an immediate persistent setting, not for choosing one option from mutually exclusive alternatives.

**Notes:** The behavior and API claims are grounded in Kumo’s official Switch documentation, which describes it as an on/off button and documents checked/onCheckedChange usage, labels, disabled state, default/neutral variants, sm/base/lg sizes, custom IDs, and Switch.Group/Legend/Item. The ecommerce and portfolio examples are practical recommendations inferred from that behavior, not documented upstream examples; the page states no deprecation or special limitation.

**Sources:** [https://kumo-ui.com/components/switch](https://kumo-ui.com/components/switch) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/switch/switch.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/switch/switch.tsx)


### Checkbox

**Purpose:** A labeled control for toggling a boolean choice, with Checkbox.Group and Checkbox.Item support for multi-select options, validation, and indeterminate parent-selection states.

**Ecommerce:** Use Checkbox.Group on a product-listing page for multi-select filters such as color, size, or shipping method; use the documented indeterminate state for a Select all filter when only some options are active, and use the group error message if a required preference must be selected.

**Portfolio:** Use a Checkbox.Group in a portfolio case-study or project-management view to let visitors or editors select multiple project categories (for example, branding, web, and motion) to filter the displayed work; the group legend provides the accessible name for the filter set.

**Other fit:** No alternate context is necessary: both scenarios are natural multi-selection or filtering uses. For a simple one-off consent or preference toggle, use the single Checkbox with a visible label rather than a group.

**Notes:** The official docs require a label prop or aria-label for an accessible single checkbox; Space toggles it, and groups use fieldset/legend semantics. A single checkbox's error variant is visual only, so use Checkbox.Group for an error message. Controlled checked/value state and on-change handlers are needed for application state; the docs do not present these use cases as upstream examples.

**Sources:** [https://kumo-ui.com/components/checkbox](https://kumo-ui.com/components/checkbox) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/checkbox/checkbox.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/checkbox/checkbox.tsx) · [https://base-ui.com/react/components/checkbox](https://base-ui.com/react/components/checkbox)


### Combobox

**Purpose:** A searchable select input that lets users filter and choose one option from a supplied list, with support for object-based items, placeholders, grouped or multiple selections, disabled/error states, and custom triggers.

**Ecommerce:** On an ecommerce product-listing or checkout form, let shoppers search and select a brand, category, size, shipping country, or saved address from a known option set instead of scrolling through a long select menu; for example, filter a brand list as the shopper types and commit the selected brand as the filter value.

**Portfolio:** On a portfolio site with many projects, provide a searchable technology or project-category filter so visitors can type part of a tag such as "React" and select the matching option to narrow the project grid. This is appropriate when the filter options are controlled and finite; a plain text search field is better for unrestricted keyword search.

**Other fit:** A workspace/account or language switcher is another natural context: Kumo’s documented custom-trigger example specifically describes account switchers and sidebar navigation, while the searchable examples use languages and database objects.

**Notes:** The official Kumo page describes Combobox as a searchable select that filters and selects from a list, and documents searchable inputs, object-item collections, custom triggers, grouping, multiple selection, disabled items, and error states. No deprecation is stated on the official page. It is an option-selection control backed by supplied items, not evidence of an unrestricted free-form search or server-side autocomplete; the ecommerce and portfolio examples here are practical recommendations, not claimed upstream examples.

**Sources:** [https://kumo-ui.com/components/combobox](https://kumo-ui.com/components/combobox) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/combobox/combobox.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/combobox/combobox.tsx) · [https://base-ui.com/react/components/combobox](https://base-ui.com/react/components/combobox)


### InputGroup

**Purpose:** A compound input control that composes a text input with leading/trailing addons, icons, inline text suffixes, compact action buttons, loading/status indicators, and optional built-in label, description, and validation support.

**Ecommerce:** Use it for a product-catalog search field: place a search icon in a start Addon, let the customer type a query, and provide a clear button or Search button as the direct input action; the documented loading/status pattern can indicate search or validation progress.

**Portfolio:** Use it for a portfolio project-filter/search field: add a filter or search icon, an optional keyboard-shortcut hint such as ⌘K, and a clear button so visitors can quickly narrow projects by title, technology, or category.

**Other fit:** A particularly natural alternative is a settings or developer dashboard form for a namespaced value such as a subdomain or API path: InputGroup.Suffix can render a fixed suffix like .workers.dev, while validation and a status icon communicate availability. This is a recommendation inferred from the component capabilities, not an upstream example claim.

**Notes:** The official docs describe InputGroup as composing inputs with addons, icons, buttons, and text, and document Input, Addon, Button, Suffix, loading, validation, sizes, and accessibility behavior. When no visible label is supplied, InputGroup.Input must have aria-label or aria-labelledby; missing accessible names trigger development warnings. Do not wrap it in an external Field without using InputGroup's label prop because the source warns this can create invalid nested label elements. The component itself is not marked deprecated, but the legacy InputGroup.Label alias is deprecated in favor of Addon and InputGroup.Description is deprecated in favor of Suffix.

**Sources:** [https://kumo-ui.com/components/input-group](https://kumo-ui.com/components/input-group) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/input-group/input-group.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/input-group/input-group.tsx)


### DateRangePicker

**Purpose:** A dual-calendar input for selecting a start date and end date as one continuous range, with separate start/end change callbacks and timezone support in Kumo's catalog metadata.

**Ecommerce:** On an accommodation or rental storefront, let shoppers choose check-in and check-out dates across adjacent months before showing availability and calculating the stay total.

**Portfolio:** On a personal portfolio or case-study dashboard, let visitors filter work or performance metrics to a specific start/end period, such as projects delivered between two dates.

**Other fit:** The component is better suited to scheduling, booking, reservations, travel search, reporting, or analytics than to ordinary product-detail forms; use Kumo's DatePicker with mode="range" for new implementations.

**Notes:** Kumo's official usage guide identifies DateRangePicker as an Input and a dual-calendar date-range selector with onStartDateChange, onEndDateChange, size, and timezone metadata. It is deprecated in favor of DatePicker; the official DatePicker documentation confirms range selection, optional two-month display, min/max constraints, disabled dates, and popover composition. The ecommerce and portfolio scenarios are practical recommendations, not claims that they are upstream Kumo examples.

**Sources:** [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/ai/USAGE.md](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/ai/USAGE.md) · [https://kumo-ui.com/components/date-picker](https://kumo-ui.com/components/date-picker) · [https://github.com/cloudflare/kumo/actions/runs/22117037010](https://github.com/cloudflare/kumo/actions/runs/22117037010)


## Layout

### Grid

**Purpose:** A React responsive CSS grid container that arranges GridItem children with preset column configurations, asymmetric 2:1 layouts, and selectable gaps across breakpoints.

**Ecommerce:** Use a 4up or 6up Grid for a responsive product-catalog gallery: products stack or reduce columns at smaller breakpoints and expand to four or six columns on larger screens; use gap="sm" or gap="base" to control card spacing.

**Portfolio:** Use a 3up Grid for a responsive portfolio-project gallery that shows one column on small screens, two on medium screens, and three on large screens, with each project card wrapped in GridItem.

**Other fit:** A dashboard is a natural alternative: use variant="2-1" for a two-thirds main analytics panel beside a one-third sidebar, or variant="1-2" when the sidebar should come first.

**Notes:** The documentation and source define fixed variants (2up, side-by-side, 2-1, 1-2, 1-3up, 3up, 4up, 6up, and 1-2-4up) rather than arbitrary column counts; side-by-side stays at two columns even on small screens, and mobileDivider only applies to the 4up variant. GridItem is a div wrapper accepting standard div props. No deprecation is indicated in the reviewed official documentation or source; the scenarios above are practical recommendations, not claimed upstream examples.

**Sources:** [https://kumo-ui.com/components/grid](https://kumo-ui.com/components/grid) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/grid/grid.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/grid/grid.tsx)


### Surface

**Purpose:** A simple one-layer card/surface container for grouping related content, implemented as a compatibility wrapper around LayerCard.

**Ecommerce:** On a product-detail page, use Surface to group a compact block of fulfillment information—such as shipping estimate, pickup availability, and return policy—beneath the purchase controls, keeping the block visually distinct without implying a separate interactive control.

**Portfolio:** On a portfolio homepage, use Surface as the container for each project preview, grouping its thumbnail, title, short description, and technology tags into consistent bordered cards that link to the project via a nested link or separate navigation control.

**Other fit:** A natural alternative context is an admin or analytics dashboard: use Surface for static KPI summaries, status details, or a small filter/content block. It is not a substitute for an interactive dialog, form control, or navigation component.

**Notes:** The official source marks Surface deprecated and says to use LayerCard instead; Surface delegates to LayerCard for simple one-layer cards, preserves an optional legacy `as` API (with `render` preferred), and adds `data-deprecated="surface"`. Its `primary`/`secondary` color variants currently resolve to empty classes, so it provides no meaningful color styling beyond the underlying LayerCard surface and has no built-in interaction.

**Sources:** [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/surface/surface.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/surface/surface.tsx) · [https://kumo-ui.com/components/layer-card](https://kumo-ui.com/components/layer-card) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/layer-card/layer-card.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/layer-card/layer-card.tsx) · [https://kumo-ui.com/api/component-registry](https://kumo-ui.com/api/component-registry)


## Navigation

### Tabs

**Purpose:** A Base UI-powered tab navigation control that displays one selected section at a time, with segmented or underline styling, an animated active indicator, optional controlled state, keyboard activation, and horizontal overflow handling.

**Ecommerce:** On a product-detail page, use tabs for mutually exclusive supporting information such as Description, Specifications, Reviews, and Shipping; use the controlled value when the selected section should synchronize with surrounding product UI, and choose the underline variant for a content-oriented layout.

**Portfolio:** On a portfolio project case-study page, use tabs for Overview, Process, and Results so visitors can switch between related views without making the page excessively long; use the segmented variant when the tabs should read as a compact mode switch.

**Other fit:** A natural additional context is a SaaS or operations dashboard with related views such as Overview, Analytics, Reports, and Settings, especially when the tab list can overflow and needs horizontal scrolling; it is less suitable for unrelated top-level destinations that should be primary links or router navigation.

**Notes:** The component API renders the tab triggers/list and does not provide tab-panel content, so the consuming app must render and synchronize the panels (or use the controlled value/callback); it also has no built-in URL routing or persistence. The official docs/source show segmented and underline variants, base/small sizes, keyboard activation options, custom rendering (including links), and overflow scrolling. A separate initial indicator pop-in animation was reported as broken and the issue was closed as not planned; do not promise that entrance animation, although the active indicator transition is documented.

**Sources:** [https://kumo-ui.com/components/tabs](https://kumo-ui.com/components/tabs) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/tabs/tabs.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/tabs/tabs.tsx) · [https://github.com/cloudflare/kumo/issues/714](https://github.com/cloudflare/kumo/issues/714)


### MenuBar

**Purpose:** A horizontal toolbar of icon buttons with tooltip labels, an externally controlled active option, click actions, and cyclic Left/Right arrow-key focus navigation.

**Ecommerce:** On a product-results page, let shoppers switch between Grid view and List view using two labeled icons, with the selected layout reflected by the active state; this fits the component's immediate-action, single-row toolbar behavior.

**Portfolio:** On a portfolio project index, let visitors switch between a visual Grid gallery and a compact List view with icon buttons and a highlighted active layout; this is a natural use because the control changes one active presentation mode rather than opening nested menus.

**Other fit:** A richer fit is an editor or dashboard formatting/view toolbar—for example Bold/Italic or chart/table view toggles—because the component behaves like a toolbar with immediate button actions. Do not use it for a hierarchical application menu, nested menu items, or command discovery; use a true menu/navigation component instead.

**Notes:** Kumo's source marks MenuBar deprecated and says to use Tabs with variant="segmented"; it will be removed in a future release. The implementation renders ordinary buttons with tooltips, uses isActive for visual selection, and cycles focus with horizontal ArrowRight/ArrowLeft keys. An official open issue also notes that its behavior is closer to a Toolbar or ToggleGroup than a semantic hierarchical MenuBar, so recommendations should be treated as current-behavior guidance, not upstream usage examples.

**Sources:** [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/menubar/menubar.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/menubar/menubar.tsx) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/menubar/use-menu-navigation.ts](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/menubar/use-menu-navigation.ts) · [https://kumo-ui.com/components/menubar/](https://kumo-ui.com/components/menubar/) · [https://github.com/cloudflare/kumo/issues/41](https://github.com/cloudflare/kumo/issues/41)


### Pagination

**Purpose:** A controlled page-navigation component for moving through paginated content, with optional range information, page-size selection, full or simple controls, and support for known or unknown totals.

**Ecommerce:** Use beneath a product-results grid after search or filtering to let shoppers move through a known catalog result set (for example, 25 products per page out of 1,250), optionally change the page size, and jump to a page; reset the current page to 1 when a new filter produces fewer results or an empty set.

**Portfolio:** Use for a large portfolio case-study or project archive to let visitors browse projects page by page; the simple previous/next controls are appropriate when the archive API exposes only whether another page exists, while full controls fit an archive with a known total.

**Other fit:** For a typical small personal portfolio, pagination is often unnatural because all projects can fit on one page; a better context is an admin dashboard, event log, or asset library with many records, including cursor-based APIs where total counts are unavailable.

**Notes:** The component is controlled: the application owns the current 1-indexed page and handles fetching data in setPage. With unknown totals, provide hasNextPage; first/last/page-selector controls are hidden and the application must store and send cursor/continuation tokens. Empty results render one disabled page, so filtering logic should reset page to 1. The source marks the legacy API (including the text prop and legacy default layout) deprecated and recommends the compound-component API; pageSelector=dropdown renders one option per page and is unsuitable for very large page counts.

**Sources:** [https://kumo-ui.com/components/pagination](https://kumo-ui.com/components/pagination) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/pagination/pagination.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/pagination/pagination.tsx)


### CommandPalette

**Purpose:** A composable command/search dialog that lets users filter grouped or flat items and select them with accessible keyboard navigation, including optional new-tab selection.

**Ecommerce:** Use it in an ecommerce operations dashboard as a staff command palette: search or group commands such as Orders, Products, Customers, Refunds, and Settings, then select one to navigate or trigger the corresponding workflow; the application must provide the items, filtering/data fetching, and selection handlers.

**Portfolio:** Use it on a developer or designer portfolio as a keyboard-friendly spotlight menu for jumping to Projects, About, Resume, Contact, and external case-study links, with ResultItem breadcrumbs/icons for project categories; this is an application design recommendation, not an upstream Kumo example.

**Other fit:** A particularly natural context is a documentation or SaaS admin app, where grouped commands and ResultItem breadcrumbs can help users quickly navigate pages or invoke actions; a public storefront’s primary product search is less ideal because this component is a command/dialog interface rather than a complete catalog-search experience.

**Notes:** The official docs describe CommandPalette as built on Base UI’s Autocomplete primitive with built-in arrow-key navigation, Enter selection, Ctrl/Cmd+Enter new-tab selection, and Escape-to-close behavior. It exposes controlled open/search state, grouping, loading, empty, highlighting, and rich result parts, but does not provide an ecommerce search backend, global keyboard shortcut, or business action logic; the documentation shows no deprecation notice.

**Sources:** [https://kumo-ui.com/components/command-palette](https://kumo-ui.com/components/command-palette) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/command-palette/command-palette.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/command-palette/command-palette.tsx)


## Other

### Link

**Purpose:** A styled anchor component for inline text links, offering inline/current/plain visual variants, external-link indication, and integration with client-side routers via LinkProvider or the render prop.

**Ecommerce:** On a product-detail page, use the default inline Link for in-context text such as “See shipping and returns,” and use the plain variant for footer or menu navigation; for a support or manufacturer URL opened in a new tab, add Link.ExternalIcon and the documented target="_blank" plus rel="noopener noreferrer".

**Portfolio:** On a portfolio case-study page, use an inline Link in project-description text to point to the live project or repository, and use the plain variant for persistent navigation such as Projects/About/Contact; mark a live demo hosted off-site with Link.ExternalIcon when it opens in a new tab.

**Other fit:** A documentation or SaaS dashboard is a more natural additional context: use inline links in explanatory prose, current links inside colored alert/error messages so they inherit the parent color, and LinkProvider/render for router navigation. The component is not a button or a general-purpose card/action control.

**Notes:** The official docs describe Link as a styled anchor that extends native anchor attributes; variants are inline (primary color with underline), current (inherits parent text color with underline), and plain (primary color without underline). The docs explicitly recommend Link.ExternalIcon for new-tab external links and document href as the preferred destination prop; to is deprecated and will be removed in a future major version. The ecommerce and portfolio recommendations are practical applications of these documented behaviors, not claimed upstream examples.

**Sources:** [https://kumo-ui.com/components/link](https://kumo-ui.com/components/link) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/link/link.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/link/link.tsx)


### Label

**Purpose:** Provides a standardized form-field label with optional-field text, an informational tooltip, ReactNode content, and native label association support.

**Ecommerce:** Checkout shipping form: label required fields such as Full name and Address, mark Apartment or suite as optional, and add a concise tooltip to Postal code explaining the accepted format; use Kumo Input/Select label and required/labelTooltip props where possible.

**Portfolio:** Portfolio contact form: label Name and Email as required, mark Company or Project budget as optional, and use a tooltip on a technically specific field such as preferred contact method; this keeps the inquiry form understandable without adding explanatory paragraphs.

**Other fit:** Also fits account-settings, onboarding, and admin forms; a standalone Label is less suitable for non-form display text, where a heading or plain text element is clearer.

**Notes:** The documentation recommends using Label through Kumo form components such as Input, Select, Checkbox, and Switch, and documents optional indicators, tooltips, ReactNode content, and accessibility behavior. The ecommerce and portfolio examples are practical inferences, not claimed upstream examples. Important limitation: the optional indicator is visual only; validation and the HTML required attribute must be handled by the form control. For standalone use, provide htmlFor to associate the label with its control; the linked source also exposes implementation props such as optionalLabel and asContent that are not fully covered in the page API table. No deprecation is stated in the official documentation or source.

**Sources:** [https://kumo-ui.com/components/label](https://kumo-ui.com/components/label) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/label/label.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/label/label.tsx)


### Table

**Purpose:** A semantic HTML table component for displaying tabular data, with structured headers/body/cells plus optional row selection, selected-row styling, sticky columns or headers, compact headers, fixed or automatic layout, and column-resize handles.

**Ecommerce:** Use it for an admin order-management table: show order ID, customer, status, total, and date in semantic columns, with Table.CheckHead/Table.CheckCell for bulk fulfillment or cancellation selection and a selected-row variant for feedback.

**Portfolio:** Use it in a portfolio CMS or case-study management dashboard to list projects with title, client, status, publish date, and technology tags; row checkboxes can support bulk publishing or archiving. A dense table is less natural for a visitor-facing visual portfolio, so this recommendation is specifically for the portfolio-management app.

**Other fit:** A stronger general context is an operations or resource dashboard—for example, a Cloudflare-style inventory list with sticky identifier columns, selectable rows, and TanStack Table integration for application-owned sorting and filtering.

**Notes:** The official docs confirm semantic <table>/<thead>/<tbody>/<th>/<td> rendering, checkbox selection, selected rows, sticky positioning, layout modes, and resize handles. Sorting and filtering are not built-in Table props; the docs show integrating TanStack Table for advanced behavior. Table.CheckHead/Table.CheckCell should receive aria-labels, and the older onValueChange prop is deprecated in favor of onCheckedChange and is slated for removal in a future major version. These use cases are recommendations based on the documented capabilities, not claimed upstream examples.

**Sources:** [https://kumo-ui.com/components/table](https://kumo-ui.com/components/table) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/table/table.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/table/table.tsx)


### Sidebar

**Purpose:** A composable navigation panel that organizes menu items into groups and nested collapsible sections, with icon-only or off-canvas collapse, optional peeking/resizing, right-side placement, and responsive mobile-drawer behavior.

**Ecommerce:** In a merchant-admin ecommerce dashboard, use it as the persistent navigation for grouped areas such as Orders, Catalog, Customers, Marketing, and Settings; collapse it to an icon rail to preserve workspace for order tables, and let it switch to a mobile drawer for small screens.

**Portfolio:** In a developer or designer portfolio with multiple case studies, use it as a responsive project navigator: group projects by category, make each case study a menu item, and use collapsible sub-items for sections such as Brief, Process, Results, and Gallery; on mobile it can become a drawer so the case-study content remains the focus.

**Other fit:** Its strongest general context is a multi-section SaaS or operations console—for example, account-level and workspace-level navigation with collapsible product areas and a right-side details panel. A simple marketing landing page would usually be better served by a top navigation rather than a Sidebar.

**Notes:** The official docs describe Sidebar as a composable navigation component, not a complete router or page-layout/content system: applications must provide links, route/active-state logic, and the surrounding main content. It requires the Provider plus Sidebar/Content/Menu/MenuButton for the basic pattern; mobile rendering is a dialog-style drawer below the configured breakpoint (768px by default in the source), with focus handling and Escape-to-close. No deprecation notice is shown in the official docs or source reviewed.

**Sources:** [https://kumo-ui.com/components/sidebar](https://kumo-ui.com/components/sidebar) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/sidebar/sidebar.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/sidebar/sidebar.tsx)


### Toolbar

**Purpose:** Toolbar groups related search, filter, selection, input, action, and navigation controls into one compact card with shared styling and arrow-key focus navigation.

**Ecommerce:** In an ecommerce admin product or order list, use a Toolbar.Input or Toolbar.InputGroup for keyword search, compose Select/Combobox triggers for status or category filtering, and add quiet Toolbar.Button controls for actions such as refresh or export; this keeps dense list controls visually unified.

**Portfolio:** In a portfolio project index, use a Toolbar.Input to search projects, a Select or Combobox trigger to filter by discipline or year, and a Toolbar.Link for a related archive or case-study navigation action; this is suitable when the portfolio has enough work to justify filtering.

**Other fit:** The strongest general context is a SaaS/admin resource list or dashboard where search, filters, and compact actions belong together; it is less natural for a small static portfolio with only a few projects, where ordinary links or tabs would be simpler.

**Notes:** These recommendations are application-specific inferences from the official API and behavior, not claimed upstream examples. Toolbar size customization (xs, sm, base, lg) is documented and marked deprecated; omit size to use the default base size. Compact icon-only controls and Select/Combobox triggers require accessible names, and only controls rendered through the Toolbar composition join its roving focus order.

**Sources:** [https://kumo-ui.com/components/toolbar](https://kumo-ui.com/components/toolbar) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/toolbar/toolbar.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/toolbar/toolbar.tsx)


### TagInput

**Purpose:** A creatable multi-value input for entering free-form string values that are not restricted to a predefined option list; tags can be created with Enter, comma, Tab, or blur and controlled through value/onValueChange or defaultValue.

**Ecommerce:** In an ecommerce product-admin form, let a merchant add free-form product search keywords or merchandising labels (for example, "linen", "summer", and "giftable"); configure validateValue for the store’s naming rules and maxValues when the catalog limits the number of labels. This fits because the values are merchant-created rather than selected from a fixed option list.

**Portfolio:** In a portfolio project editor, let the author enter the project’s technologies or topics as tags (for example, "React", "PostgreSQL", and "data visualization") and submit them as repeated form values under one name. The free-form entry, duplicate suppression, and optional maximum are appropriate for author-maintained project metadata.

**Other fit:** For predefined choices with search suggestions, use a select, combobox, or multi-select instead; TagInput is better for free-form recipient lists, labels, topics, or access-group names. It is also suitable for pasted comma- or newline-separated values such as email recipients.

**Notes:** The official documentation does not indicate a deprecation. Important limits/behavior: it is not a predefined-option picker; duplicate values are ignored; text commits on Enter, comma, Tab, or blur; maxValues is optional; validateValue is needed for domain-specific validation; name submits each accepted tag separately via FormData.getAll(name); and readOnly prevents edits and is skipped by required validation.

**Sources:** [https://kumo-ui.com/components/tag-input](https://kumo-ui.com/components/tag-input) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/tag-input/tag-input.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/tag-input/tag-input.tsx)


### DatePicker

**Purpose:** A calendar control for selecting one date, multiple dates, or a continuous date range, with optional disabled dates and selection constraints.

**Ecommerce:** Use it in a delivery or pickup scheduler at checkout: a single-date picker can let customers choose an eligible fulfillment date while disabled dates exclude unavailable days; for hotel or rental commerce, range mode can capture check-in/check-out dates and min/max can enforce stay-length rules.

**Portfolio:** A public portfolio usually has little need for date selection, so this is less natural; in a portfolio project that includes a booking or availability dashboard, use range mode to let visitors filter appointments or project availability by date range.

**Other fit:** Use it in an analytics or operations dashboard as a Popover date-range filter for reports such as sales, traffic, incidents, or deployments, with preset ranges like Today, Last 7 days, and This month implemented around the component.

**Notes:** The official documentation shows DatePicker supports single, multiple, and range modes; selected values and changes are controlled through selected and onChange, and dates can be disabled with min/max constraints. It forwards props to react-day-picker but intentionally uses onChange instead of react-day-picker's onSelect. It is not deprecated on the official page, and it does not itself provide booking inventory, persistence, timezone/business-calendar rules, or a dropdown trigger—you compose it with Popover when needed.

**Sources:** [https://kumo-ui.com/components/date-picker](https://kumo-ui.com/components/date-picker) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/date-picker/date-picker.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/date-picker/date-picker.tsx)


### Autocomplete

**Purpose:** Provides a free-form text input with an optional, filtered suggestion list, while allowing values that are not present in the suggestions.

**Ecommerce:** Use it for a storefront product search box: show filtered product names, categories, or brands as optional hints while allowing shoppers to submit an arbitrary query such as a material, style, or descriptive phrase; use Combobox instead if the shopper must choose an existing catalog value.

**Portfolio:** Use it for a portfolio case-study search field: suggest project titles, technologies, or tags as the visitor types, but retain the visitor’s free-form query so searches such as "accessible dashboards" are still possible even when no suggestion exactly matches.

**Other fit:** Also fits an internal support or admin search field with server-provided suggestions; pass filter={null} when results are fetched remotely, since the component supports disabling local filtering.

**Notes:** The official Kumo docs explicitly distinguish Autocomplete from Combobox: Autocomplete values are not constrained to the items list, and suggestions are optional hints. Filtering is case- and accent-insensitive by default via Intl.Collator; object items need a custom filter (the docs recommend Autocomplete.useFilter()), and server-result usage can disable filtering with filter={null}. The documentation shows no deprecation notice.

**Sources:** [https://kumo-ui.com/components/autocomplete](https://kumo-ui.com/components/autocomplete) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/autocomplete/autocomplete.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/autocomplete/autocomplete.tsx) · [https://base-ui.com/react/components/autocomplete](https://base-ui.com/react/components/autocomplete)


### CloudflareLogo

**Purpose:** Renders Cloudflare’s official SVG logo as either a full wordmark or cloud glyph, with brand-color, black, or white variants and CSS-controlled sizing.

**Ecommerce:** In an ecommerce merchant/admin dashboard hosted on Cloudflare, use the full or glyph logo in a hosting/infrastructure attribution area or a brand-assets menu; this is more appropriate for the operator interface than for a storefront checkout or product card.

**Portfolio:** In a developer portfolio project deployed through Cloudflare, use the glyph or full logo in a footer or deployment/infrastructure attribution panel to identify the platform used, subject to Cloudflare’s brand guidelines.

**Other fit:** A stronger general context is a Cloudflare-focused developer portal or internal operations console: use the glyph in compact navigation and the full logo in a branded header. For a generic consumer app with no Cloudflare relationship, using this component would be unnatural.

**Notes:** The documentation shows a presentation-only SVG logo component that extends standard SVG attributes; it is not a Cloudflare service-status, authentication, or deployment control. The page shows no deprecation notice. The related PoweredByCloudflare component is separate, and any attribution or logo use should follow Cloudflare’s official brand guidelines; the listed scenarios are recommendations, not documented upstream examples.

**Sources:** [https://kumo-ui.com/components/cloudflare-logo](https://kumo-ui.com/components/cloudflare-logo) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/cloudflare-logo/cloudflare-logo.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/cloudflare-logo/cloudflare-logo.tsx) · [https://www.cloudflare.com/brand-assets/](https://www.cloudflare.com/brand-assets/)


### SensitiveInput

**Purpose:** A text input that masks sensitive values such as passwords or API keys by default, with keyboard/click reveal and a built-in copy-to-clipboard control.

**Ecommerce:** In a merchant or operations settings page, display a payment-provider API key, webhook secret, or marketplace integration token masked by default, allowing an authorized operator to reveal it briefly or copy it for configuration without showing the secret in the normal UI.

**Portfolio:** In a private admin area for a portfolio project, let the owner manage a CMS, deployment, analytics, or contact-form API token while keeping it masked and copyable; it is not appropriate for exposing secrets on the public portfolio page.

**Other fit:** A public-facing portfolio has no natural need to reveal or copy secrets; a better context is a private developer dashboard, account-security page, or internal integration-settings form. The component is also suitable for password and secret-value management in other authenticated applications.

**Notes:** This is UI masking, not encryption or access control: reveal and copy intentionally expose the value, so authorization, secure storage, transport security, and secret rotation remain the application's responsibility. The source marks variant="error" as deprecated; use the error prop for error styling instead. Clipboard copying depends on browser clipboard support with a document.execCommand fallback and can still fail.

**Sources:** [https://kumo-ui.com/components/sensitive-input](https://kumo-ui.com/components/sensitive-input) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/sensitive-input/sensitive-input.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/sensitive-input/sensitive-input.tsx)


### TableOfContents

**Purpose:** A presentational compound navigation component that renders a labeled, optionally grouped list of section links with an active indicator bar.

**Ecommerce:** On a long product-detail page, provide “On this page” links to Overview, specifications, materials/care, shipping and returns, and reviews, with the active section highlighted as the shopper scrolls.

**Portfolio:** On a long portfolio case-study page, provide section navigation for Problem, Role, Process, Design decisions, Results, and Reflection so visitors can jump between and track the current section.

**Other fit:** A documentation or knowledge-base article is an especially natural context: use grouped links for installation, configuration, API, and troubleshooting sections, including nested subsections.

**Notes:** The component is purely presentational: consumers supply item links and active state; automatic scroll tracking requires the separately documented useTableOfContentsActiveId hook (with configurable section IDs, offset, root, and hash tracking). The docs and source show no deprecation notice.

**Sources:** [https://kumo-ui.com/components/table-of-contents](https://kumo-ui.com/components/table-of-contents) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/table-of-contents/table-of-contents.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/table-of-contents/table-of-contents.tsx)


## Overlay

### Dialog

**Purpose:** A modal window that overlays the primary page (or another dialog) while making the underlying content inert, with structured title, description, trigger, close, and action controls.

**Ecommerce:** Use it for an explicit product-edit or checkout-address confirmation flow: open the dialog from an Edit/Review button, show the relevant fields and validation context, and provide Cancel plus Save/Confirm actions; use role="alertdialog" and disablePointerDismissal for an irreversible action such as deleting a saved address or cancelling an order.

**Portfolio:** Use it for a project case-study preview opened from a portfolio card, keeping the visitor on the gallery while showing the project title, description, screenshots or links, and a clear Close action; the documented size options and custom max-width support fit this focused detail view.

**Other fit:** Both requested scenarios are natural for this component; another grounded context is an internal admin resource-actions dialog, like the documentation’s demonstrated Edit, Duplicate, and Delete menu pattern.

**Notes:** The official Kumo page documents Dialog as an overlay whose underlying content is inert, with Dialog.Root, Trigger, Title, Description, and Close primitives, size options (sm/base/lg/xl), alertdialog support, and optional prevention of outside-click dismissal. The page shows examples with actions, Select, Combobox, and Dropdown, but does not identify the component as deprecated; accessibility requires supplying a meaningful Title and using alertdialog/disablePointerDismissal deliberately for destructive or confirmation flows.

**Sources:** [https://kumo-ui.com/components/dialog](https://kumo-ui.com/components/dialog) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/dialog/dialog.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/dialog/dialog.tsx) · [https://base-ui.com/react/components/dialog](https://base-ui.com/react/components/dialog)


### Popover

**Purpose:** An accessible popup anchored to a trigger for rich, interactive content such as menus, forms, links, images, or additional information; it opens on click by default and can move and trap focus when open.

**Ecommerce:** On a product page, attach a “Size guide” or “Delivery options” button to a Popover containing selectable sizing/help content or a shipping form, so shoppers can interact without leaving the product context; use a Tooltip instead when the content is only a short label.

**Portfolio:** On a portfolio project card, attach a “Project details” button to a Popover containing the project summary, tech-stack links, repository/demo links, and a close action, keeping the case-study grid uncluttered while retaining keyboard-accessible interaction.

**Other fit:** A particularly natural alternative is an operations/admin table: use a row action trigger and a virtual anchor to show an anchored edit/status popover for the selected row, as demonstrated in Kumo’s virtual-anchor documentation example.

**Notes:** Kumo documents Popover as supporting interactive content, click or optional hover triggering, positioning around a trigger or virtual anchor, optional scrolling/backdrop/arrow, and focus management. The legacy Popover.Content wrapper is deprecated but retained for compatibility; new code should compose Root, Trigger, Portal, Positioner, Popup, and related parts. The ecommerce and portfolio scenarios are practical recommendations derived from the documented behavior, not claimed upstream examples.

**Sources:** [https://kumo-ui.com/components/popover](https://kumo-ui.com/components/popover) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/popover/popover.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/popover/popover.tsx) · [https://base-ui.com/react/components/popover](https://base-ui.com/react/components/popover)


### Tooltip

**Purpose:** An accessible popup that shows supplementary information when its trigger receives keyboard focus or the mouse hovers over it; TooltipProvider groups tooltip delays so moving between tooltips can skip the initial delay.

**Ecommerce:** On a desktop ecommerce admin toolbar, add tooltips to icon-only actions such as “Duplicate product,” “Archive,” or “Change language,” while giving each trigger a matching accessible name; keep any operationally important guidance visible elsewhere because tooltips are supplementary and unavailable to touch users.

**Portfolio:** In a portfolio’s dense project or skills section, use tooltips to identify unfamiliar technology or tool icons (for example, “PostgreSQL” or “Figma”) when a visitor hovers or focuses them; retain visible project text and accessible labels rather than making the tooltip the only explanation.

**Other fit:** A SaaS dashboard or data-management app is a more natural context than a marketing page: use tooltips for brief, non-essential explanations of compact controls in a toolbar or table. For an info icon whose popup is the trigger’s main purpose, use a touch- and screen-reader-friendly popover instead of Tooltip.

**Notes:** Kumo documents hover/focus behavior, four placement sides, viewport-constrained wrapping for long content, configurable delay/closeDelay, and TooltipProvider grouping (default open delay 600ms, close delay 0ms, grouping timeout 400ms). Base UI guidance says tooltips are visual-only supplementary labels: they are not reliable for touch or screen-reader users, should not contain essential information, and triggers need their own accessible name. In Kumo’s source, the asChild prop is deprecated in favor of render; no component deprecation is otherwise documented. The ecommerce and portfolio recommendations are practical inferences, not upstream Kumo examples.

**Sources:** [https://kumo-ui.com/components/tooltip](https://kumo-ui.com/components/tooltip) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/tooltip/tooltip.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/tooltip/tooltip.tsx) · [https://base-ui.com/react/components/tooltip](https://base-ui.com/react/components/tooltip)


### DropdownMenu

**Purpose:** An accessible, trigger-anchored popup menu for presenting actions, navigation links, toggles, or nested single-selection options without permanently occupying page space.

**Ecommerce:** In an ecommerce order-management table, attach a DropdownMenu to each order row’s Actions button with specific commands such as View order, Print invoice, Refund, and Cancel order; mark Cancel order as a dangerous item and wire each item’s onClick handler to the corresponding workflow.

**Portfolio:** In a portfolio-management dashboard, attach a DropdownMenu to each project card with Edit project, Duplicate, Move to archive, and Delete; use the dangerous variant for Delete and closeOnClick behavior so the menu does not remain open after an action.

**Other fit:** It is less natural for choosing a product category or sorting products, where a select or combobox is clearer; a strong alternative context is an authenticated user/avatar menu containing Profile, Settings, Documentation, and Log out, which matches the documented custom avatar trigger and navigation-link patterns.

**Notes:** The official Kumo page documents a button-triggered menu with action items, semantic LinkItem navigation, checkbox items, nested submenus, radio groups, custom triggers, keyboard/accessibility-oriented menu behavior via Base UI, and viewport-limited scrolling for long lists. These ecommerce and portfolio scenarios are grounded recommendations, not claims that they are upstream Kumo examples. Important limitation: DropdownMenu is for commands/navigation and should not replace a form select or combobox; checkbox items default to closeOnClick=false, while ordinary items default to closeOnClick=true, and long menus become scrollable rather than eliminating the need for concise options.

**Sources:** [https://kumo-ui.com/components/dropdown](https://kumo-ui.com/components/dropdown) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/dropdown/dropdown.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/dropdown/dropdown.tsx) · [https://base-ui.com/react/components/menu](https://base-ui.com/react/components/menu)


### LayerDialog

**Purpose:** A strict responsive dialog composition for focused informational, form, picker, and confirmation workflows, with a sticky title, scrollable body, and optional single-action footer.

**Ecommerce:** Use it for an Edit shipping address flow opened from checkout: place the address fields in LayerDialog.Body and submit them through the single LayerDialog.Action in LayerDialog.Actions, keeping the title and Save address action visible while the form scrolls and presenting the form as a mobile bottom sheet.

**Portfolio:** Use it for a project case-study quick view: open a LayerDialog from a portfolio project card, put the project summary, screenshots, and long description in the scrollable Body, and omit Actions for read-only content so the automatic close control is used. This is a catalog recommendation, not an upstream Kumo example.

**Other fit:** A particularly natural context is an admin or SaaS dashboard: use LayerDialog for settings forms, resource pickers, audit-log inspection, and destructive confirmations; LayerDialog.Alert is suited to an irreversible delete flow.

**Notes:** The component enforces exactly one direct Title and Body, with at most one Description and Actions; Actions must contain exactly one direct Action, so it is not a general multi-control modal footer. Mobile dialogs are full-width bottom sheets capped at 85dvh, while desktop width is limited to documented size variants and only the body scrolls. LayerDialog.Alert is modal, uses alertdialog semantics, requires Actions, and blocks backdrop/swipe dismissal. The source marks LayerDialog.Actions.Primary and LayerDialogPrimaryProps as deprecated aliases; use LayerDialog.Action and LayerDialogActionProps instead. No deprecation of LayerDialog itself is indicated.

**Sources:** [https://kumo-ui.com/components/layer-dialog](https://kumo-ui.com/components/layer-dialog) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/layer-dialog/layer-dialog.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/layer-dialog/layer-dialog.tsx) · [https://kumo-ui.com/changelog](https://kumo-ui.com/changelog)


## Flow diagrams (not in public registry)

### Flow

**Purpose:** Build presentational directed flow diagrams from sequential nodes, parallel branches, nested lists, and connectors, with optional vertical layout, custom node rendering, custom connector anchors, disabled-node styling, and panning for large diagrams.

**Ecommerce:** Order-fulfillment operations page: show an order moving from payment and fraud checks to warehouse picking, packing, shipping, and delivery, with parallel branches for inventory reservation and customer notifications; use disabled nodes to indicate an inactive fallback carrier or fulfillment path.

**Portfolio:** Portfolio case-study page: visualize a project process from brief to research, design, implementation, testing, and launch, with parallel branches for branding and engineering work; this makes the delivery workflow scannable without presenting it as an editable diagram.

**Other fit:** A better-fit context is a workflow or architecture documentation view, such as depicting an HTTP request pipeline with parallel logging, caching, and notification steps; Flow is especially suitable for static or lightly customized process diagrams rather than interactive node editors.

**Notes:** The official documentation shows Flow, Flow.Node, Flow.Anchor, Flow.Parallel, and Flow.List composing automatic directed connectors; it does not document drag-and-drop editing, arbitrary graph layouts, zoom controls, edge labels, or runtime graph/data-model management, so recommendations should treat it as a layout-and-display component. No deprecation notice is shown on the official page.

**Sources:** [https://kumo-ui.com/components/flow](https://kumo-ui.com/components/flow) · [https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/flow/flow.tsx](https://github.com/cloudflare/kumo/blob/2217abe5963665947dcdb4836148bee6a7d6f4d8/packages/kumo/src/components/flow/flow.tsx)

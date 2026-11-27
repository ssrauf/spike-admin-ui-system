# shadcn-docs-nuxt component use cases

These are practical placement suggestions for the features named in the supplied item 10 list. They are not official upstream demos. Source links point into the exact `v1.2.2` snapshot; the library is Nuxt/Vue and is preserved separately from this repository’s React/MUI host app.

The feature list includes two concepts without standalone component files in the published release: **Embeds** and **New label**. Their use cases are retained below for reference, but neither is represented as a component copied into this repository. For the full feature-to-source mapping, see [`CATALOG.md`](./CATALOG.md).

## Prose Components

### Markdown / prose rendering

**Ecommerce:** Use it on product-detail and buying-guide pages to render structured descriptions with headings, paragraphs, lists, tables, links, emphasis, blockquotes, and inline/preformatted text for materials, sizing, care instructions, and comparison details.

**Portfolio:** Use it for case-study and project-detail pages where a consistent prose layer can present the brief, process narrative, outcomes, citations, and technical notes around visual work without requiring custom layouts for every section.

**Preserved source:** [`components/content/`](./upstream-source/components/content/) contains the individual prose components; see [`CATALOG.md`](./CATALOG.md) for the family crosswalk.

### Code Blocks

**Ecommerce:** Use syntax-highlighted snippets on a product’s developer or integration pages to show API requests, SDK setup, and checkout/webhook examples; CodeGroup can present equivalent npm, pnpm, or yarn commands in tabs.

**Portfolio:** Use concise, syntax-highlighted excerpts in project case studies to show a notable implementation such as a component, data transformation, or API integration, with the surrounding narrative explaining the design decision and outcome.

**Preserved source:** [`ProsePre.vue`](./upstream-source/components/content/ProsePre.vue), [`ProseCode.vue`](./upstream-source/components/content/ProseCode.vue), [`ProseCodeInline.vue`](./upstream-source/components/content/ProseCodeInline.vue), [`CodeGroup.vue`](./upstream-source/components/content/CodeGroup.vue).

### Images

**Ecommerce:** Use documentation images for product-detail guides, showing annotated product photos, sizing diagrams, or setup steps; ColorModeImage.vue can provide light/dark versions of branded visuals when needed.

**Portfolio:** Use images in project case studies to present interface screenshots, process boards, and final work with clear media-focused documentation; this is a strong fit because portfolios rely on visual storytelling.

**Preserved source:** [`ProseImg.vue`](./upstream-source/components/content/ProseImg.vue), [`ColorModeImage.vue`](./upstream-source/components/content/ColorModeImage.vue).

### Embeds

**Ecommerce:** On a product-detail or campaign page, place an embedded YouTube/Vimeo demo beneath the product description to show the item in use; this is a good fit for editorial merchandising content rather than checkout-critical UI.

**Portfolio:** On a case-study page, embed a walkthrough video or hosted prototype so visitors can see the work in context; this is the stronger fit because portfolio storytelling naturally benefits from external media.

**Source status:** The published `v1.2.2` package has no standalone `components/content/Embed.vue`. This is a media-handling use case for a host content system that already supports embeds; this vendor group does not include a dedicated embed component.

### Mermaid Diagrams

**Ecommerce:** Use it in a store’s developer or merchant documentation to render an order-lifecycle flow (checkout, payment, fulfillment, returns) or an integration sequence directly from a text definition. It is a better fit for explaining ecommerce operations than for the storefront’s primary shopping UI.

**Portfolio:** Use it in a technical portfolio case study to visualize a project’s system architecture, content pipeline, or user-flow decisions alongside the narrative. For a purely visual portfolio, diagrams may be unnecessary; they fit best when the work includes UX, engineering, or process documentation.

**Preserved source:** [`MermaidRenderer.vue`](./upstream-source/components/content/MermaidRenderer.vue).

## Docs Components

### Alert

**Ecommerce:** On a product page or checkout, show a prominent warning for low stock, a changed delivery estimate, or a non-refundable preorder condition so shoppers see the decision-critical information before purchasing.

**Portfolio:** On a project detail page, use an informational alert to clarify that a case study is archived, that displayed metrics are from a specific period, or that some prototype interactions are illustrative rather than production-ready.

**Preserved source:** [`Alert.vue`](./upstream-source/components/content/Alert.vue).

### Badge

**Ecommerce:** Place badges on product cards or product-detail summaries to mark states such as Sale, Low stock, Backordered, or In stock, so shoppers can scan availability and promotions without reading the full description.

**Portfolio:** Add compact status badges to project cards or case-study headers, such as Live, In progress, Archived, or Open source, to communicate each project’s current state at a glance.

**Preserved source:** [`Badge.vue`](./upstream-source/components/content/Badge.vue).

### Button Link

**Ecommerce:** Place a prominent “Shop the collection” or “View product” button in a merchandising landing page or editorial product guide; it navigates visitors while preserving the site’s primary button styling.

**Portfolio:** Use a styled “View case study” or “See the project” link on a portfolio project card or featured-work section to make navigation to detail pages feel like a clear call to action.

**Preserved source:** [`ButtonLink.vue`](./upstream-source/components/content/ButtonLink.vue).

### Callout

**Ecommerce:** Place a callout beside a product’s purchase details to emphasize a high-value note such as free shipping, a limited return window, or care instructions without burying it in the description.

**Portfolio:** Use a callout in a case-study page to spotlight one decisive result—such as a conversion lift, launch milestone, or client quote—so the key takeaway stands apart from the project narrative.

**Preserved source:** [`Callout.vue`](./upstream-source/components/content/Callout.vue).

### Card

**Ecommerce:** Use a Card on a product-detail page to box a concise feature, specification, shipping, or warranty summary beside the product information, making key purchase details easy to scan without adding another full section.

**Portfolio:** Use a Card for each selected project in a portfolio index, showing its thumbnail, one-line outcome, role, and technologies in a consistent boxed summary that links to the full case study.

**Preserved source:** [`Card.vue`](./upstream-source/components/content/Card.vue).

### Card Group

**Ecommerce:** On a product-detail page, group boxed cards for shipping, returns, warranty, and care information so shoppers can scan the purchase conditions without leaving the page.

**Portfolio:** On a portfolio case-study or projects page, group related project cards with a thumbnail, role, tools, outcome, and link so visitors can compare work consistently.

**Preserved source:** [`CardGroup.vue`](./upstream-source/components/content/CardGroup.vue).

### Code Group

**Ecommerce:** In a developer-facing ecommerce storefront’s integration guide, show the same checkout or product-widget installation command in npm, pnpm, yarn, and bun tabs so merchants can copy the package-manager syntax they use.

**Portfolio:** In a technical portfolio case study, use tabs for the package-manager commands needed to run a featured storefront demo, letting reviewers reproduce the project without repeating four separate code blocks. This is a stronger fit for a portfolio that documents implementation details than for a purely visual portfolio.

**Preserved source:** [`CodeGroup.vue`](./upstream-source/components/content/CodeGroup.vue).

### Code Tree

**Ecommerce:** Place it on a developer-facing product page to show the starter repository structure for a theme, plugin, or storefront integration, helping customers find checkout, catalog, and configuration files before installing. This is a stronger fit for technical product documentation than for the visual shopping flow itself.

**Portfolio:** Use it in a case-study or open-source project page to present the architecture of a personal app—such as separating components, content, assets, and server routes—so visitors can scan how the work is organized. It is most useful when the portfolio emphasizes implementation depth rather than only visual outcomes.

**Preserved source:** [`CodeTree.vue`](./upstream-source/components/content/CodeTree.vue), [`CodeTreeInner.vue`](./upstream-source/components/content/CodeTreeInner.vue), [`CodeTreeItem.vue`](./upstream-source/components/content/CodeTreeItem.vue), [`CodeTreeRoot.vue`](./upstream-source/components/content/CodeTreeRoot.vue).

### Field

**Ecommerce:** Place Field entries in a product or checkout API reference to document properties such as SKU, price, currency, inventory quantity, and fulfillment status, including each field’s type, required status, description, and default value.

**Portfolio:** Use Field entries on a portfolio project’s technical case-study page to document the project data model—such as title, client, completion date, role, technologies, and live URL—so visitors can scan the structure without reading a dense table.

**Preserved source:** [`Field.vue`](./upstream-source/components/content/Field.vue).

### Field Group

**Ecommerce:** Place it in a product detail or developer-facing catalog page to group structured product attributes—such as SKU, dimensions, materials, availability, and shipping fields—into a scannable specifications block.

**Portfolio:** Use it on each project case-study page to group project metadata such as role, client, year, tools, deliverables, and project URL without turning the page into a generic list.

**Preserved source:** [`FieldGroup.vue`](./upstream-source/components/content/FieldGroup.vue).

### File Tree

**Ecommerce:** Place it in developer or merchant-integration documentation to show the folder structure of a storefront theme, checkout extension, or SDK example, helping users find configuration and customization files quickly.

**Portfolio:** Use it in a project case study to present the structure of a shipped website or app repository, giving prospective clients a concise view of how the implementation is organized.

**Preserved source:** [`FileTree.vue`](./upstream-source/components/content/FileTree.vue), [`FileTreeItem.vue`](./upstream-source/components/content/FileTreeItem.vue), [`FileTreeRoot.vue`](./upstream-source/components/content/FileTreeRoot.vue).

### Icon

**Ecommerce:** Use SVG icons beside product filters, cart actions, shipping assurances, or feature bullets to make a documentation-style storefront interface easier to scan without adding competing imagery.

**Portfolio:** Use SVG icons in a project index or skills section to distinguish services, tools, and external links while keeping the visual language consistent across case-study pages.

**Preserved source:** [`SmartIcon.vue`](./upstream-source/components/content/SmartIcon.vue).

### Playground

**Ecommerce:** Place it in an internal storefront design-system or merchandising preview page so staff can interactively test product-card variants—such as sale badges, inventory states, and layout options—before publishing them. This is a better fit than putting a documentation playground directly in the shopper checkout flow.

**Portfolio:** Place it in a developer or product-designer portfolio’s component showcase, letting visitors toggle documented component options and see responsive states live alongside the implementation notes. It makes the portfolio’s design-system work demonstrable rather than merely screenshot-based.

**Preserved source:** [`Playground.vue`](./upstream-source/components/content/Playground.vue).

### New label

**Ecommerce:** Place a compact New badge on product cards or a collection heading for recently added items, so shoppers can distinguish fresh inventory without changing the card’s primary purchase action.

**Portfolio:** Add a New badge beside a recently launched case study or project in the portfolio grid, helping returning visitors spot work added since their last visit; this is a stronger fit than using it on every project.

**Source status:** The published `v1.2.2` package has no standalone `New.vue`. Treat this as a badge/label pattern, not as a separate component; the related supplied source is [`Badge.vue`](./upstream-source/components/content/Badge.vue).

### Package Manager

**Ecommerce:** In an ecommerce developer portal, place the component in an SDK or storefront-integration guide to show equivalent install, run, and package-execution commands for npm, pnpm, yarn, or bun, reducing setup friction for merchants and agency developers.

**Portfolio:** This is a better fit for a technical portfolio than a purely visual portfolio: use it in a project case study or starter-kit page so visitors can install dependencies and run the showcased ecommerce demo with their preferred package manager.

**Preserved source:** [`PmInstall.vue`](./upstream-source/components/content/PmInstall.vue), [`PmRun.vue`](./upstream-source/components/content/PmRun.vue), [`PmX.vue`](./upstream-source/components/content/PmX.vue).

### Read More

**Ecommerce:** On a product-detail page, place a Read More link beneath the key specifications to open a related sizing, care, or compatibility guide without crowding the purchase panel. It can also link to an external manufacturer warranty or materials page when that information lives elsewhere.

**Portfolio:** At the end of a case-study summary, use Read More to send visitors to the full project breakdown, live launch, or related internal case study. This keeps the portfolio overview concise while providing a clear path to deeper evidence of the work.

**Preserved source:** [`ReadMore.vue`](./upstream-source/components/content/ReadMore.vue).

### Shortcut

**Ecommerce:** Place a Shortcut hint beside store search, filter, or cart controls—for example, showing the keyboard key that focuses search—so desktop shoppers can navigate a large catalog faster. This is strongest for keyboard-friendly storefronts or internal merchandising tools, not a replacement for visible controls or mobile interactions.

**Portfolio:** Add Shortcut hints to a keyboard-navigable portfolio’s project search, case-study navigation, or command-palette trigger, such as showing the key combination for opening quick navigation. It fits best when the portfolio already supports those interactions; otherwise a visible link or button is the better choice.

**Preserved source:** [`Shortcut.vue`](./upstream-source/components/content/Shortcut.vue).

### Stack

**Ecommerce:** On a product-detail page, use Stack to arrange the price, stock message, quantity selector, and Add to Cart button vertically for a clear purchase flow; use its horizontal direction for compact color or size options when space allows.

**Portfolio:** On a project detail or work card, use Stack to group the title, short outcome summary, technology tags, and case-study/GitHub links vertically, with a horizontal arrangement for the links or tags on wider screens.

**Preserved source:** [`Stack.vue`](./upstream-source/components/content/Stack.vue).

### Steps

**Ecommerce:** Place Steps on a product detail or post-purchase help page to show a clear sequence such as choosing a size, customizing an item, and completing checkout—or to explain setup, care, and returns. This is a strong fit because the component is specifically for sequential instructions.

**Portfolio:** Use Steps in a case-study page to present the project workflow: discovery, concept exploration, prototyping, and final delivery, with a short result or artifact at each stage. It gives visitors an easy-to-scan narrative of how the work was produced.

**Preserved source:** [`Steps.vue`](./upstream-source/components/content/Steps.vue).

### Tabs

**Ecommerce:** On a product-detail page, use tabs to switch among Description, Specifications, Shipping & Returns, and Care instructions without making the page excessively long.

**Portfolio:** On a case-study page, use tabs to separate the project overview, process, deliverables, and results so visitors can explore the work without a long scroll. This is a strong fit when each section is substantial but equally important.

**Preserved source:** [`Tabs.vue`](./upstream-source/components/content/Tabs.vue), [`TabsInner.vue`](./upstream-source/components/content/TabsInner.vue).

## Page Components

### Accordion

**Ecommerce:** Use on product and checkout-adjacent pages for expandable shipping, returns, sizing, warranty, and care FAQs, keeping key purchase information available without making the page excessively long.

**Portfolio:** Use on a project case-study page to tuck away process details, technology choices, constraints, and outcomes beneath clear headings while keeping the primary visual narrative concise.

**Preserved source:** [`Accordion.vue`](./upstream-source/components/content/Accordion.vue), [`AccordionItem.vue`](./upstream-source/components/content/AccordionItem.vue).

### Collapsible

**Ecommerce:** On a product detail page, use a collapsible section for shipping, returns, sizing, or care instructions so shoppers can access essential information without overwhelming the purchase area.

**Portfolio:** In a portfolio case study, use collapsible sections to tuck away process notes, technical details, or project constraints while keeping the main outcome and visuals easy to scan.

**Preserved source:** [`Collapsible.vue`](./upstream-source/components/content/Collapsible.vue).

### Hero

**Ecommerce:** Place it at the top of a seasonal collection or product-launch page with a concise value proposition and primary actions such as “Shop the collection” and “View details.”

**Portfolio:** Use it as the landing-page introduction for a designer or studio, pairing a positioning statement with actions like “View selected work” and “Contact me.”

**Preserved source:** [`Hero.vue`](./upstream-source/components/content/Hero.vue).

### HeroAlt

**Ecommerce:** Use on a storefront campaign or seasonal collection landing page to place the promotion, concise value proposition, and primary shop CTA in a distinct hero arrangement above featured products. It is a strong fit when the campaign needs a more editorial alternative to the site's standard hero.

**Portfolio:** Use as the opening section of a designer or photographer portfolio to pair a short positioning statement and selected-work CTA with a prominent visual or project preview. It works best for a visually led portfolio where the hero needs a different composition from a conventional centered title-and-buttons banner.

**Preserved source:** [`HeroAlt.vue`](./upstream-source/components/content/HeroAlt.vue).

### Team Card

**Ecommerce:** Place on an About or brand-story page to introduce the people behind the store, such as founders, designers, or customer-care leads, with their names, roles, and portraits. It can also support trust-building on a premium or specialist shop where expert staff are part of the buying experience.

**Portfolio:** Use on an agency or freelancer portfolio’s About page to present collaborators with portraits, roles, and short bios, helping visitors understand who delivers the work. For a solo portfolio, this is a weaker fit unless it represents a small studio, project team, or recurring collaborators.

**Preserved source:** [`TeamCard.vue`](./upstream-source/components/content/TeamCard.vue).

### Team Card Group (separate supporting component)

**Ecommerce:** Use it on a brand or About page to group founders, product experts, and customer-care contacts into a consistent team directory.

**Portfolio:** Use it on an agency or studio portfolio’s team page to present collaborators as a related set while retaining each member’s separate card and profile details.

**Preserved source:** [`TeamCardGroup.vue`](./upstream-source/components/content/TeamCardGroup.vue). This is a separate upstream file, not merged into `TeamCard.vue`.

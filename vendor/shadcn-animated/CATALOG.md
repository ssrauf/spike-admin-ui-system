# shadcn-animated source catalog

The source files retain their individual upstream filenames and the original `packages/ui/src/` layout. The 14 installable component IDs below are read from the pinned upstream `src/cli/registry.ts`; the local categories and use cases are recommendations for applying these components, not claims about upstream demos.

## Controls and selection

- **Button** (`button`) — [`button.tsx`](./packages/ui/src/components/button.tsx). **Typical fit:** Add-to-cart or checkout actions in ecommerce; “View project” or “Contact” calls to action in a portfolio.
- **Checkbox** (`checkbox`) — [`checkbox.tsx`](./packages/ui/src/components/checkbox.tsx). **Typical fit:** Product filters, compare lists, and checkout preferences; portfolio project filters or inquiry-form choices.
- **Icon Toggle** (`icon-toggle`) — [`icon-toggle.tsx`](./packages/ui/src/components/icon-toggle.tsx). **Typical fit:** Wishlist/favorite actions on product cards; bookmark or like actions on portfolio projects.
- **Radio Group** (`radio-group`) — [`radio-group.tsx`](./packages/ui/src/components/radio-group.tsx). **Typical fit:** Choosing one shipping or delivery option at checkout; choosing one project category or display mode in a portfolio.
- **Select** (`select`) — [`select.tsx`](./packages/ui/src/components/select.tsx). **Typical fit:** Sort, size, or category selection in a product listing; filtering portfolio work by type or year.
- **Switch** (`switch`) — [`switch.tsx`](./packages/ui/src/components/switch.tsx). **Typical fit:** Turning product notifications or optional checkout preferences on/off; toggling portfolio filters or display preferences.

## Disclosure and navigation

- **Accordion** (`accordion`) — [`accordion.tsx`](./packages/ui/src/components/accordion.tsx). **Typical fit:** Product FAQs, specifications, and delivery policies; expandable project briefs, process notes, or case-study details.
- **Collapsible** (`collapsible`) — [`collapsible.tsx`](./packages/ui/src/components/collapsible.tsx). **Typical fit:** Collapsible filter groups or category navigation in a store; compact portfolio side navigation or project metadata.
- **FAB Menu** (`fab-menu`) — [`fab-menu.tsx`](./packages/ui/src/components/fab-menu.tsx). **Typical fit:** Floating quick actions such as add product or support in a store/admin view; quick contact, share, or back-to-top actions on a portfolio.
- **Navigation Button** (`navigation-button`) — [`navigation-button.tsx`](./packages/ui/src/components/navigation-button.tsx). **Typical fit:** Moving between product-gallery steps or checkout stages; previous/next project navigation in a portfolio case study.
- **Tabs** (`tabs`) — [`tabs.tsx`](./packages/ui/src/components/tabs.tsx). **Typical fit:** Product overview, specifications, and reviews; portfolio case-study sections such as Overview, Process, and Results.

## Media and overlay

- **Hover Image** (`hover-image`) — [`hover-image.tsx`](./packages/ui/src/components/hover-image.tsx). **Typical fit:** Alternate-angle or color previews on product cards; image or project previews when hovering a portfolio gallery item.
- **Image Card** (`image-card`) — [`image-card.tsx`](./packages/ui/src/components/image-card.tsx). **Typical fit:** Product tiles with imagery and purchase details; portfolio project cards with a cover image, title, and project link.
- **Sheet** (`sheet`) — [`sheet.tsx`](./packages/ui/src/components/sheet.tsx). **Typical fit:** Mobile cart, product filters, or quick product details in a store; a compact project-details or contact panel in a portfolio.

## Package support sources (not animated registry entries)

- [`dialog.tsx`](./packages/ui/src/components/dialog.tsx) — **Typical fit:** Confirming a checkout action or showing a focused project-detail dialog.
- [`hover-card.tsx`](./packages/ui/src/components/hover-card.tsx) — **Typical fit:** A compact product quick view or a contextual preview of a portfolio project.
- Shared class helper: [`utils.ts`](./packages/ui/src/lib/utils.ts).
- Install registry and declared dependencies: [`registry.ts`](./packages/ui/src/cli/registry.ts).

The two support files are kept distinct from the 14 registry items; no component files were merged. See [`DEPENDENCIES.md`](./DEPENDENCIES.md) for upstream dependency declarations and host-app compatibility, and [`ATTRIBUTION.md`](./ATTRIBUTION.md) for provenance and license details.

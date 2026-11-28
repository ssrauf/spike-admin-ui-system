# Glass UI use cases

Each suggestion describes a suitable place to use the exact upstream component. The source files remain separate under [`upstream-source/components/ui/glass/`](upstream-source/components/ui/glass/); these use cases do not add or change code.

## Glass components

| Component | Use case |
|---|---|
| [Button](upstream-source/components/ui/glass/button.tsx) | Primary and secondary actions on a product page, checkout, account settings, or portfolio contact form. |
| [Card](upstream-source/components/ui/glass/card.tsx) | Group a product summary, dashboard metric, review, or featured portfolio project. |
| [Input](upstream-source/components/ui/glass/input.tsx) | Collect search terms, account details, shipping data, or short form responses. |
| [Textarea](upstream-source/components/ui/glass/textarea.tsx) | Collect longer feedback, delivery instructions, messages, or project inquiries. |
| [Label](upstream-source/components/ui/glass/label.tsx) | Give form controls clear accessible names in sign-in, checkout, and settings forms. |
| [Badge](upstream-source/components/ui/glass/badge.tsx) | Show product labels, order state, inventory status, or environment indicators. |
| [Avatar](upstream-source/components/ui/glass/avatar.tsx) | Identify shoppers, reviewers, team members, authors, or support agents. |
| [Dialog](upstream-source/components/ui/glass/dialog.tsx) | Present a quick product preview, edit form, or contextual detail without leaving the page. |
| [Alert Dialog](upstream-source/components/ui/glass/alert-dialog.tsx) | Ask for confirmation before deleting an item, cancelling an order, or removing saved data. |
| [Separator](upstream-source/components/ui/glass/separator.tsx) | Visually group adjacent sections in a form, menu, settings panel, or product detail. |
| [Switch](upstream-source/components/ui/glass/switch.tsx) | Enable or disable notification preferences, public profile visibility, or a feature setting. |
| [Checkbox](upstream-source/components/ui/glass/checkbox.tsx) | Support multi-select product filters, consent choices, or independent checkout options. |
| [Tabs](upstream-source/components/ui/glass/tabs.tsx) | Separate related views such as product details/reviews, account sections, or analytics periods. |
| [Tooltip](upstream-source/components/ui/glass/tooltip.tsx) | Explain icon-only actions, unfamiliar controls, or abbreviated dashboard metrics. |
| [Popover](upstream-source/components/ui/glass/popover.tsx) | Show compact contextual controls such as filters, date options, or helper information. |
| [Dropdown Menu](upstream-source/components/ui/glass/dropdown-menu.tsx) | Expose account actions, product options, or row-level commands from a compact trigger. |
| [Select](upstream-source/components/ui/glass/select.tsx) | Choose a category, region, status, delivery option, or other predefined value. |
| [Radio Group](upstream-source/components/ui/glass/radio-group.tsx) | Choose one option from alternatives such as delivery method, billing interval, or plan. |
| [Skeleton](upstream-source/components/ui/glass/skeleton.tsx) | Preserve the expected shape of product cards, tables, or dashboard panels while loading. |
| [Alert](upstream-source/components/ui/glass/alert.tsx) | Display inline success, validation, warning, or service-status feedback. |
| [Accordion](upstream-source/components/ui/glass/accordion.tsx) | Keep FAQs, policy details, or secondary product information compact until opened. |
| [Breadcrumb](upstream-source/components/ui/glass/breadcrumb.tsx) | Show hierarchy across nested catalog pages or deep admin settings. |
| [Calendar](upstream-source/components/ui/glass/calendar.tsx) | Choose a booking date, event date, appointment, or availability period. |
| [Chart](upstream-source/components/ui/glass/chart.tsx) | Visualize sales, orders, traffic, campaign performance, or portfolio engagement. |
| [Collapsible](upstream-source/components/ui/glass/collapsible.tsx) | Hide and reveal optional filter groups, settings, or long help content. |
| [Command](upstream-source/components/ui/glass/command.tsx) | Offer keyboard-first navigation and quick actions in an admin application. |
| [Cropper](upstream-source/components/ui/glass/cropper.tsx) | Let a user frame product photos, profile images, or portfolio project artwork before saving. |
| [Drawer](upstream-source/components/ui/glass/drawer.tsx) | Show a mobile-friendly cart, filter panel, or quick-navigation area from the screen edge. |
| [Hover Card](upstream-source/components/ui/glass/hover-card.tsx) | Preview linked user, product, or project information without opening a separate page. |
| [Input OTP](upstream-source/components/ui/glass/input-otp.tsx) | Enter an account verification or checkout confirmation code. |
| [Navigation Menu](upstream-source/components/ui/glass/navigation-menu.tsx) | Organize top-level links on an ecommerce storefront, SaaS site, or portfolio. |
| [Pagination](upstream-source/components/ui/glass/pagination.tsx) | Divide large product, order, article, or project listings into manageable pages. |
| [Scroll Area](upstream-source/components/ui/glass/scroll-area.tsx) | Present long product descriptions, category menus, activity feeds, or side panels in constrained space. |
| [Sheet](upstream-source/components/ui/glass/sheet.tsx) | Show a larger cart, filter, or detail panel while keeping the current page visible. |
| [Sidebar](upstream-source/components/ui/glass/sidebar.tsx) | Navigate between catalog, orders, analytics, and settings in an admin workspace. |
| [Slider](upstream-source/components/ui/glass/slider.tsx) | Set a price range, service budget, duration, or other continuous value. |
| [Sonner](upstream-source/components/ui/glass/sonner.tsx) | Show brief non-blocking messages after save, cart, copy, or form actions. |
| [Table](upstream-source/components/ui/glass/table.tsx) | Display and manage orders, inventory, customers, or structured project data. |
| [Toggle](upstream-source/components/ui/glass/toggle.tsx) | Expose a single binary state such as favorite, pin, or compact-view mode. |
| [Toggle Group](upstream-source/components/ui/glass/toggle-group.tsx) | Choose a display format, alignment, or compact set of related controls. |
| [Mode Toggle](upstream-source/components/ui/glass/mode-toggle.tsx) | Allow users to switch the interface between light and dark themes. |
| [Spinner](upstream-source/components/ui/glass/spinner.tsx) | Indicate an in-progress operation such as loading a product, submitting checkout, or saving. |
| [Button Group](upstream-source/components/ui/glass/button-group.tsx) | Keep related actions together, such as quantity controls or adjacent list actions. |
| [Input Group](upstream-source/components/ui/glass/input-group.tsx) | Combine a value with a prefix/suffix such as currency, URL, or unit in a form. |
| [Empty State](upstream-source/components/ui/glass/empty-state.tsx) | Explain that a product search, order list, or portfolio collection has no results and suggest a next step. |
| [Menu Bar](upstream-source/components/ui/glass/menu-bar.tsx) | Organize application-level menus in a desktop-oriented editor or business interface. |
| [Date Picker Input](upstream-source/components/ui/glass/date-picker-input.tsx) | Enter or select dates for booking, order filtering, reporting, or project scheduling. |
| [Context Menu](upstream-source/components/ui/glass/context-menu.tsx) | Provide contextual actions for an order row, product, file, or editor canvas. |
| [Carousel](upstream-source/components/ui/glass/carousel.tsx) | Browse product photos, featured services, client quotes, or portfolio work. |

## Shared engine

The `liquid-glass` registry item and `LiquidGlassProvider` are useful in an app that intentionally enables the shared WebGL-refraction layer. The upstream README documents CSS fallback when WebGL is unavailable or reduced transparency is preferred. It is a shared foundation, not an additional wrapper component.

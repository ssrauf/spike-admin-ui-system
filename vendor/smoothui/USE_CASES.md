# SmoothUI use cases

Use cases below are practical selection suggestions based on each exact SmoothUI registry item and its official documentation. They do not guarantee host compatibility; review the [catalog](CATALOG.md), [dependency closure](DEPENDENCIES.md), and source manifest before adopting an item.

## Basic UI

### Basic Accordion (`accordion`)

**What it does:** Provides expandable sections that reveal or hide associated content, with CSS height/opacity animation and a rotating chevron; it supports either one open panel or multiple open panels.

**Use case:** On an ecommerce product page, group shipping, returns, sizing, and care information into collapsible sections so shoppers can open the details they need without a long page of expanded text.

**Good fit:** `ecommerce`, `FAQ`

**Sources:** [1] [2] [3] · [preserved registry manifest](registry/component/basic-ui/basic-accordion/registry.json)

### Animated Input (`float-input`)

**What it does:** A text input whose label smoothly floats above the field on focus or when it contains text, with optional leading icons, focus styling, and reduced-motion support.

**Use case:** In a SaaS onboarding form, use it for the email, password, and username fields so labels stay clear while the compact fields remain easy to complete.

**Good fit:** `SaaS onboarding`, `forms`

**Sources:** [4] [5] [2] · [preserved registry manifest](registry/component/basic-ui/animated-input/registry.json)

### Animated Progress Bar (`progress`)

**What it does:** An accessible animated progress bar for determinate values or an indeterminate state: a Motion-driven fill moves to the reported percentage, or a short bar slides across when the value is unknown. It supports optional labels, formatted values, three track sizes, and reduced-motion behavior.

**Use case:** In a SaaS dashboard, show the progress of a background data import with a percentage and label; use the indeterminate state while the server has not yet reported progress.

**Good fit:** `SaaS dashboard`

**Sources:** [6] [2] [7] · [preserved registry manifest](registry/component/basic-ui/animated-progress-bar/registry.json)

### Basic Dropdown (`dropdown-menu`)

**What it does:** Opens an animated menu from a trigger, with selectable items, nested submenus, keyboard navigation, separators, groups, shortcuts, and destructive-action styling.

**Use case:** In a SaaS dashboard, use it on a user-avatar trigger for actions such as Profile, Preferences, switching workspaces in a submenu, and Sign out.

**Good fit:** `SaaS dashboard`

**Sources:** [8] [2] [9] [10] · [preserved registry manifest](registry/component/basic-ui/basic-dropdown/registry.json)

### Searchable Dropdown (`combobox`)

**What it does:** An accessible dropdown that filters static options as you type or queries options asynchronously with a debounced search, loading state, keyboard navigation, and selectable values.

**Use case:** In a SaaS onboarding form, let a user search and select their company from a large directory while results load asynchronously.

**Good fit:** `SaaS onboarding`, `forms`

**Sources:** [11] [2] [12] · [preserved registry manifest](registry/component/basic-ui/searchable-dropdown/registry.json)

### Basic Modal (`dialog`)

**What it does:** An animated modal dialog with optional title, description, content, footer, trigger, and close button; it traps focus and includes an AlertDialog variant for actions requiring explicit confirmation.

**Use case:** In a SaaS dashboard, use the AlertDialog variant to ask a user to confirm deleting a project, with Cancel and Continue actions before the irreversible operation proceeds.

**Good fit:** `SaaS dashboard`

**Sources:** [13] [2] [14] · [preserved registry manifest](registry/component/basic-ui/basic-modal/registry.json)

### Basic Toast (`toast`)

**What it does:** Provides queued toast notifications through a Base UI manager, with success/error/info/warning/loading variants, optional descriptions and actions, auto-dismiss, swipe-to-dismiss, and Motion enter/exit animation in a bottom-right stack.

**Use case:** In a SaaS dashboard, show a success toast after a user saves settings, briefly confirming that the changes were saved and offering an optional Undo action.

**Good fit:** `SaaS dashboard`

**Sources:** [15] [2] [16] · [preserved registry manifest](registry/component/basic-ui/basic-toast/registry.json)

### Button (`smooth-button`)

**What it does:** A React button component offering solid, soft, outline, ghost, link, and candy styles across multiple color families and sizes, with press animation, focus/disabled states, polymorphic asChild support, and an optional loading spinner.

**Use case:** In a SaaS marketing landing page, use a candy or solid Smooth Button labeled "Get Started" as the primary signup CTA, with its loading state shown while the signup request is submitted.

**Good fit:** `SaaS marketing`, `onboarding`

**Sources:** [17] [2] [18] · [preserved registry manifest](registry/component/basic-ui/smooth-button/registry.json)

## Buttons

### Button Copy (`button-copy`)

**What it does:** An animated copy-to-clipboard button that invokes an optional copy handler, shows loading and success icon states, then returns to idle; it exposes live ARIA status labels and respects reduced-motion preferences.

**Use case:** In a SaaS marketing site’s code-snippet section, place it beside an install command so visitors can copy the command and receive clear visual and screen-reader feedback while the copy action completes.

**Good fit:** `SaaS marketing`, `developer documentation`

**Sources:** [19] [2] [20] · [preserved registry manifest](registry/component/buttons/button-copy/registry.json)

### Clip Corners Button (`clip-corners-button`)

**What it does:** A themed button with geometric clipped-corner accents that animate outward on hover-capable devices; it accepts a label or icon and click handler, while respecting reduced-motion preferences.

**Use case:** On a SaaS marketing landing page, use it for a prominent “Start free trial” hero CTA to add a distinctive interactive accent without changing the button’s core action.

**Good fit:** `SaaS marketing`

**Sources:** [21] [2] [22] · [preserved registry manifest](registry/component/buttons/clip-corners-button/registry.json)

### Dot Morph Button (`dot-morph-button`)

**What it does:** A rounded labeled button with an optional click handler whose brand-colored dot morphs from a small circle into a taller, narrower pill on hover-capable devices; the hover animation is disabled for reduced-motion preferences and touch devices.

**Use case:** On a SaaS marketing landing page, use it as a “Start free trial” call-to-action to provide a subtle hover cue while keeping the action as a standard button.

**Good fit:** `SaaS marketing`

**Sources:** [23] [2] [24] · [preserved registry manifest](registry/component/buttons/dot-morph-button/registry.json)

## Text effects

### Wave Text (`wave-text`)

**What it does:** Animates each character in a text string with a repeating, staggered vertical wave; amplitude, duration, and stagger delay are configurable, and the animation is disabled when reduced motion is enabled.

**Use case:** On a SaaS marketing homepage, use Wave Text for a short hero headline such as “Build better workflows” to add a subtle continuous wave while preserving a static rendering for reduced-motion users.

**Good fit:** `SaaS marketing`

**Sources:** [25] [26] [2] · [preserved registry manifest](registry/component/text/wave-text/registry.json)

### Reveal Text (`reveal-text`)

**What it does:** Animates a string into view inside an inline span, sliding it in from up, down, left, or right while fading to full opacity. It supports an optional one-time viewport trigger and delay, and shows the text immediately when reduced motion is preferred.

**Use case:** In a SaaS marketing landing-page hero, reveal the product headline as it enters the viewport, using the directional entrance to draw attention without changing the headline’s content.

**Good fit:** `SaaS marketing`, `landing-page hero`

**Sources:** [27] [28] [2] · [preserved registry manifest](registry/component/text/reveal-text/registry.json)

### Typewriter Text (`typewriter-text`)

**What it does:** Reveals supplied text one character at a time at a configurable speed, with optional looping and an immediate full-text fallback when reduced motion is preferred.

**Use case:** On an AI SaaS landing page, use it in the hero headline to cycle through concise value propositions such as different workflow benefits, then leave the complete text visible for visitors who prefer reduced motion.

**Good fit:** `SaaS marketing`, `AI chat`

**Sources:** [29] [2] [30] · [preserved registry manifest](registry/component/text/typewriter-text/registry.json)

### Scramble Hover (`scramble-hover`)

**What it does:** Displays text that briefly cycles through random characters on hover (and focus), then returns to the original text; its speed and duration are configurable, and the effect is disabled for reduced-motion preferences and non-hover devices.

**Use case:** On a SaaS marketing homepage, apply it to a product-name or call-to-action label to add a short interactive accent while keeping the original text available and usable.

**Good fit:** `SaaS marketing`

**Sources:** [31] [2] [32] · [preserved registry manifest](registry/component/text/scramble-hover/registry.json)

### Scroll Reveal Paragraph (`scroll-reveal-paragraph`)

**What it does:** Reveals a paragraph word by word as it enters the viewport: each word fades from a faint placeholder to full opacity according to scroll progress. It renders a semantic paragraph and shows all text immediately when reduced motion is preferred.

**Use case:** On a SaaS marketing landing page, use it for a product-value paragraph so the copy unfolds progressively as visitors scroll through the hero or product story section.

**Good fit:** `SaaS marketing`

**Sources:** [33] [34] [2] · [preserved registry manifest](registry/component/text/scroll-reveal-paragraph/registry.json)

## AI components

### AI Branch (`ai-branch`)

**What it does:** Displays one active branch of an AI conversation and lets users cycle through alternate branches with previous/next controls and a branch count; transitions are animated and respect reduced-motion preferences.

**Use case:** In a SaaS AI writing assistant, show alternate responses generated for the same user prompt so the user can review each version and switch between them without leaving the conversation.

**Good fit:** `SaaS`, `AI chat`

**Sources:** [35] [36] [2] · [preserved registry manifest](registry/component/ai/ai-branch/registry.json)

### AI Prompt Input (current AI input) (`ai-prompt-input`)

**What it does:** A chat-style AI prompt composer with an autogrowing textarea, optional attachment chips and toolbar controls, a near-limit character counter, Enter-to-send behavior, and a submit button that becomes a stop control while the AI is streaming.

**Use case:** In a SaaS analytics dashboard, let users ask questions about their account data, attach a supporting file, and stop an in-progress generated answer from the same composer.

**Good fit:** `SaaS dashboard`, `AI assistant/chat`

**Sources:** [37] [38] [2] [39] · [preserved registry manifest](registry/component/ai/ai-prompt-input/registry.json)

## Other components

### Animated OTP Input (`otp-slots`)

**What it does:** A numeric one-time-password input split into animated slots (six by default) that auto-advances as digits are entered, supports backspace, and animates slot focus, digit changes, and the caret; it respects reduced-motion preferences.

**Use case:** Use on a SaaS sign-in or onboarding verification step to let a user enter the six-digit code sent to their phone or email before continuing.

**Good fit:** `SaaS`, `onboarding`, `forms`

**Sources:** [40] [2] [41] · [preserved registry manifest](registry/component/other/animated-otp-input/registry.json)

### Animated Tags (`animated-tags`)

**What it does:** An interactive tag picker that lets users add available tags to a selected list and remove them again, with Motion-powered add/remove animations and reduced-motion support.

**Use case:** In an ecommerce product-listing filter, let shoppers select and remove attributes such as color, size, or material while the chosen filters appear as animated tags.

**Good fit:** `ecommerce`, `forms`

**Sources:** [42] [2] [43] · [preserved registry manifest](registry/component/other/animated-tags/registry.json)

### App Download Stack (`app-download-stack`)

**What it does:** An expandable animated stack of app icons that lets users select one or more apps, calls an optional download handler with the selected IDs, and shows downloading and completion states before resetting.

**Use case:** On a SaaS marketing landing page, use it in a companion-app download area so visitors can expand the stack, select the apps they want, and start the site’s download flow.

**Good fit:** `SaaS marketing`, `onboarding`

**Sources:** [44] [2] [45] · [preserved registry manifest](registry/component/other/app-download-stack/registry.json)

### Apple Invites (`apple-invites`)

**What it does:** Displays event cards in an animated, auto-advancing carousel: the centered card shows an image or background, badge, participant avatars, title, subtitle, and location, with adjacent cards tilted to either side. Card sizing can be responsive and the active card can be controlled programmatically.

**Use case:** On an event-platform or SaaS marketing page, showcase upcoming webinars or meetups as a rotating invitation-style card display with event imagery, attendee avatars, and venue details.

**Good fit:** `event platform`, `SaaS marketing`

**Sources:** [46] [2] [47] · [preserved registry manifest](registry/component/other/apple-invites/registry.json)

### Contribution Graph (`contribution-graph`)

**What it does:** Displays a yearly, GitHub-style contribution heatmap using dated counts and intensity levels, with month/day labels, optional legend, and hover tooltips showing the date and contribution count.

**Use case:** In a SaaS developer-analytics dashboard, show each team member’s code-activity pattern across the year so managers can review contribution trends by day without scanning a long activity log.

**Good fit:** `SaaS dashboard`, `developer analytics`

**Sources:** [48] [49] [2] · [preserved registry manifest](registry/component/other/contribution-graph/registry.json)

### Cursor Follow (`cursor-follow`)

**What it does:** Adds a spring-animated cursor bubble that follows pointer movement and expands to show text from hovered or focused elements marked with data-cursor-text; it also respects reduced-motion preferences.

**Use case:** On a creative portfolio’s project gallery, show a cursor-follow bubble reading “View case study” when visitors hover or focus project links, providing a lightweight interaction cue without adding separate tooltip UI.

**Good fit:** `portfolio`

**Sources:** [50] [51] [2] · [preserved registry manifest](registry/component/other/cursor-follow/registry.json)

### Dynamic Island (`dynamic-island`)

**What it does:** An animated, compact status pill that smoothly expands between idle, incoming-call, timer, notification, and music views; its view can be controlled externally and idle, call, and timer content can be customized.

**Use case:** In a SaaS dashboard, place it above the main workspace to show a compact background-job timer or notification state, letting users monitor activity without covering the primary data view.

**Good fit:** `SaaS dashboard`, `dashboard`

**Sources:** [52] [53] [2] · [preserved registry manifest](registry/component/other/dynamic-island/registry.json)

### Expandable Cards (`expandable-cards`)

**What it does:** Displays image-backed cards in a horizontally scrollable row; selecting a card smoothly widens it to reveal its content and optional author details, and selecting it again collapses it.

**Use case:** On a SaaS marketing page, use it for customer-story cards so visitors can browse visual stories and expand one to read its summary and attribution without leaving the page.

**Good fit:** `SaaS marketing`

**Sources:** [54] [2] [55] · [preserved registry manifest](registry/component/other/expandable-cards/registry.json)

### Figma Comment (`figma-comment`)

**What it does:** An animated comment bubble that starts as an author avatar and expands to show the author, timestamp, and message; it can be dismissed by clicking outside and supports configurable width/content and reduced-motion behavior.

**Use case:** In a design-collaboration SaaS canvas, place the bubble beside a mockup annotation so a reviewer’s avatar can expand into the full feedback message without occupying much space when closed.

**Good fit:** `SaaS`, `design collaboration`

**Sources:** [56] [57] [2] · [preserved registry manifest](registry/component/other/figma-comment/registry.json)

### Glow Hover Cards (`glow-hover-card`)

**What it does:** Displays supplied cards with a cursor-following radial glow overlay; each card can use a custom HSL theme or the brand color, and the effect is disabled when reduced motion is preferred.

**Use case:** On a SaaS marketing pricing page, use it around plan cards so moving the pointer across the plans reveals a localized glow that highlights the card being considered without changing the card content.

**Good fit:** `SaaS marketing`

**Sources:** [58] [59] [2] · [preserved registry manifest](registry/component/other/glow-hover-card/registry.json)

### GitHub Stars Animation (`github-stars-animation`)

**What it does:** Fetches a repository’s GitHub star count and a limited set of stargazer avatars from GitHub or a custom endpoint, then displays them with an animated count-up and staggered avatar entrance; it also supports loading, error, and reduced-motion states.

**Use case:** On an open-source SaaS landing-page hero, show the repository’s current star count and a few linked stargazer avatars as compact community proof beside the product introduction.

**Good fit:** `SaaS marketing`, `Landing page`, `Open-source portfolio`

**Sources:** [60] [61] [2] · [preserved registry manifest](registry/component/other/github-stars-animation/registry.json)

### Image Metadata Preview (`image-metadata-preview`)

**What it does:** Shows an image with an expandable animated metadata panel containing the filename, description, created and updated dates, author, and source; it also provides an optional Share action.

**Use case:** In a portfolio gallery, let visitors open an artwork’s details to see its filename, description, creator, source, and creation or update dates without leaving the image view.

**Good fit:** `portfolio`

**Sources:** [62] [2] [63] · [preserved registry manifest](registry/component/other/image-metadata-preview/registry.json)

### Infinite Slider (`infinite-slider`)

**What it does:** A seamless, continuously looping marquee that repeats its content and scrolls horizontally or vertically, with configurable speed, gap, direction, reverse mode, pause behavior, and reduced-motion support.

**Use case:** On a SaaS marketing homepage, continuously scroll customer or partner logos in a compact brand-showcase strip, with hover pausing or slowing the motion so visitors can inspect a logo.

**Good fit:** `SaaS marketing`

**Sources:** [64] [65] [2] · [preserved registry manifest](registry/component/other/infinite-slider/registry.json)

### Interactive Image Selector (`interactive-image-selector`)

**What it does:** Displays images in a grid with an optional selection mode: users can select or deselect multiple images, see the selected count, invoke share or delete callbacks, and reset the grid and selection. Selection changes can also be controlled or reported through component callbacks.

**Use case:** In a SaaS media library, let users enter selection mode to choose several uploaded assets, then share the selected assets or delete them in one action.

**Good fit:** `SaaS`, `media library`, `gallery management`

**Sources:** [66] [67] [2] · [preserved registry manifest](registry/component/other/interactive-image-selector/registry.json)

### Job Listing Component (`job-listing-component`)

**What it does:** Displays supplied job records as animated cards showing company, title, salary, location/remote status, and job type; clicking a card expands its full description in an overlay that can be dismissed by clicking outside or pressing Escape.

**Use case:** On a SaaS company’s careers page, present open roles in a scannable list and use the supported onJobClick callback to start the selected role’s application flow after the visitor reviews its expanded description.

**Good fit:** `careers page`, `recruiting`, `SaaS marketing`

**Sources:** [68] [2] [69] · [preserved registry manifest](registry/component/other/job-listing-component/registry.json)

### Number Flow (`number-flow`)

**What it does:** A bounded three-digit number counter with increase and decrease buttons; changed digits slide vertically when the value changes, with controlled or internal state, min/max limits, an onChange callback, and reduced-motion handling.

**Use case:** In a SaaS billing dashboard, use it for an editable seat-count control so an administrator can increment or decrement seats within the plan limits while the updated quantity is clearly animated.

**Good fit:** `SaaS dashboard`

**Sources:** [70] [2] [71] · [preserved registry manifest](registry/component/other/number-flow/registry.json)

### Phototab (`phototab`)

**What it does:** Phototab is an animated, accessible tabbed photo gallery: each icon-labeled tab selects its corresponding image, with lazy-loaded image panels and a motion-based hover indicator.

**Use case:** On an ecommerce product page, use Phototab to let shoppers switch between product angles, color variants, or detail shots from a compact image gallery.

**Good fit:** `ecommerce`, `product gallery`

**Sources:** [72] [73] [2] · [preserved registry manifest](registry/component/other/phototab/registry.json)

### Power Off Slide (`power-off-slide`)

**What it does:** An animated horizontal power-off slider: the user drags the power handle past the confirmation threshold to trigger an onPowerOff callback, after which it shows a brief “Shutting down...” state and resets. It also exposes disabled and reduced-motion states.

**Use case:** In a SaaS admin dashboard, use it as the deliberate confirmation control for shutting down a staging environment, reducing accidental activation of this destructive action.

**Good fit:** `SaaS`, `dashboard`

**Sources:** [74] [75] [2] · [preserved registry manifest](registry/component/other/power-off-slide/registry.json)

### Price Flow (`price-flow`)

**What it does:** Renders a two-digit numeric value and animates changed tens and ones digits vertically up or down when the value changes; the ones digit starts 50 ms after the tens digit.

**Use case:** On a SaaS pricing page, animate the displayed plan price when a visitor switches between monthly and annual billing, making the updated amount visually clear without changing the surrounding plan card.

**Good fit:** `SaaS marketing`, `pricing page`

**Sources:** [76] [77] [2] · [preserved registry manifest](registry/component/other/price-flow/registry.json)

### Rich Popover (`rich-popover`)

**What it does:** An animated, trigger-anchored popover that presents a title with icon, optional description, external link, metadata, and an optional action button; it supports configurable placement, Radix positioning, and reduced-motion behavior.

**Use case:** On a SaaS marketing page, attach it to an integration or feature badge to show a short explanation, a metadata label such as setup time, and a button linking to the relevant demo or documentation without leaving the page.

**Good fit:** `SaaS marketing`

**Sources:** [78] [2] [79] · [preserved registry manifest](registry/component/other/rich-popover/registry.json)

### Reviews Carousel (`reviews-carousel`)

**What it does:** Displays review or testimonial objects as a stacked card carousel with animated transitions, previous/next controls, indicators, optional autoplay, and ArrowLeft/ArrowRight keyboard navigation.

**Use case:** On a SaaS marketing landing page, place customer testimonials beneath the product overview so visitors can browse or automatically rotate through several reviews without leaving the page.

**Good fit:** `SaaS marketing`

**Sources:** [80] [81] [2] · [preserved registry manifest](registry/component/other/reviews-carousel/registry.json)

### Siri Orb (`siri-orb`)

**What it does:** An animated Siri-style orb made from layered conic gradients; it reads shared AI states and can react to live microphone loudness, with distinct idle, listening, thinking, streaming, done, and error motion states.

**Use case:** In a SaaS voice-assistant interface, place the orb beside the voice control to show idle status, visibly respond while the user is speaking, and signal thinking or completion while the assistant processes a request.

**Good fit:** `SaaS`, `voice interface`

**Sources:** [82] [2] [83] · [preserved registry manifest](registry/component/other/siri-orb/registry.json)

### Social Selector (`social-selector`)

**What it does:** An animated selector for switching among configurable social platforms; selecting a platform updates the displayed domain and handle link, with accessible platform buttons and reduced-motion support.

**Use case:** On a creator portfolio, place it in the social-links section so visitors can choose X, Bluesky, or Threads and open the creator’s corresponding profile.

**Good fit:** `portfolio`, `social links`

**Sources:** [84] [85] [2] · [preserved registry manifest](registry/component/other/social-selector/registry.json)

### Scrollable Card Stack (`scrollable-card-stack`)

**What it does:** An interactive stacked card carousel that advances one card at a time with wheel, touch, keyboard, or navigation-dot controls, using snap navigation plus parallax/reveal motion.

**Use case:** On a SaaS marketing page, use it to present customer testimonial or profile cards as a compact, navigable showcase, with each active card linking to the person’s profile.

**Good fit:** `SaaS marketing`, `showcase`, `gallery`

**Sources:** [86] [2] [87] · [preserved registry manifest](registry/component/other/scrollable-card-stack/registry.json)

### Switchboard Card (`switchboard-card`)

**What it does:** A feature card with title and subtitle plus a configurable light-grid illustration: lights can follow a supplied 2D/flat pattern or animate randomly, with optional link or button behavior.

**Use case:** On a SaaS marketing page, use it as a clickable feature card that highlights a product capability with a branded light-grid visual and links to its detail page.

**Good fit:** `SaaS marketing`, `documentation`

**Sources:** [88] [89] [2] · [preserved registry manifest](registry/component/other/switchboard-card/registry.json)

### User Account Avatar (`user-account-avatar`)

**What it does:** Displays a circular user avatar button that opens an animated popover with an Edit Profile form for name and email, plus a Last Orders section with order status, progress, and view actions.

**Use case:** In an ecommerce account header, let a signed-in shopper open their avatar to update profile details or quickly review and open recent orders without leaving the current page.

**Good fit:** `ecommerce`, `dashboard`

**Sources:** [90] [91] [2] · [preserved registry manifest](registry/component/other/user-account-avatar/registry.json)

## FAQ blocks

### faq-1 (`faq-1`)

**What it does:** A React FAQ section with customizable title, description, and categorized question-and-answer groups. Users switch category tabs to view an icon-supported FAQ grid, with animated tab/content transitions that can respect reduced-motion preferences.

**Use case:** On a SaaS marketing page, group answers about the product, components, and support into tabs so visitors can scan the relevant FAQ category without leaving the page.

**Good fit:** `SaaS marketing`

**Sources:** [92] [93] [94] · [preserved registry manifest](registry/block/faqs/faq-1/registry.json)

### faq-2 (`faq-2`)

**What it does:** A configurable FAQ section with a heading, description, and question-and-answer items in expandable accordion panels; the first item is open by default, with staggered entrance and interaction motion that can respect reduced-motion preferences.

**Use case:** On a SaaS marketing landing page, use it below the product overview to let prospective customers expand answers about setup, customization, and support before signing up.

**Good fit:** `SaaS marketing landing page`, `product FAQ`

**Sources:** [95] [93] [94] · [preserved registry manifest](registry/block/faqs/faq-2/registry.json)

### faq-3 (`faq-3`)

**What it does:** A searchable FAQ section that filters questions and answers as the user types, then presents matching entries in expandable accordion items with animated transitions and reduced-motion support.

**Use case:** On a SaaS marketing site, use it for a product FAQ so visitors can search billing, setup, and integration questions instead of scanning the full list.

**Good fit:** `SaaS marketing`, `product documentation`

**Sources:** [96] [93] [94] · [preserved registry manifest](registry/block/faqs/faq-3/registry.json)

### faq-4 (`faq-4`)

**What it does:** A categorized FAQ section with tab navigation: users switch between topic groups and expand individual questions in accordion panels to read answers. Its title, description, and category/question data are configurable.

**Use case:** On a SaaS marketing page, organize presales questions into Getting Started, Billing, and Technical tabs so visitors can quickly open the answers relevant to their purchase decision.

**Good fit:** `SaaS marketing`, `product FAQ`

**Sources:** [97] [93] [94] · [preserved registry manifest](registry/block/faqs/faq-4/registry.json)

## Footer blocks

### footer-1 (`footer-1`)

**What it does:** A configurable footer section with company name and description, Product/Company/Support link columns, optional Twitter, LinkedIn, GitHub, and Discord links, and a copyright line; its elements animate into view and respect reduced-motion preferences.

**Use case:** On a SaaS marketing site, place it at the bottom of the homepage to give visitors clear paths to product information, company pages, support resources, social communities, and legal/copyright information.

**Good fit:** `SaaS marketing`

**Sources:** [98] [93] · [preserved registry manifest](registry/block/footer/footer-1/registry.json)

### footer-2 (`footer-2`)

**What it does:** A responsive, animated site footer with company information, a newsletter signup, configurable Product/Company/Support/Legal link columns, optional social links, and copyright text.

**Use case:** On a SaaS marketing site, place it below the pricing or final call-to-action section to collect newsletter subscriptions and provide organized access to product resources, company pages, support, and legal policies.

**Good fit:** `SaaS marketing`

**Sources:** [99] [93] [100] · [preserved registry manifest](registry/block/footer/footer-2/registry.json)

### footer-3 (`footer-3`)

**What it does:** Provides an animated site footer with a logo and description, configurable Product/Company/Resources/Legal link columns, a newsletter email form, copyright text, and social links.

**Use case:** On a SaaS marketing site, place it below the landing page to give visitors navigation to product and company pages, subscribe them to product updates, and link to the company’s social channels.

**Good fit:** `SaaS marketing site`

**Sources:** [101] [93] · [preserved registry manifest](registry/block/footer/footer-3/registry.json)

### footer-4 (`footer-4`)

**What it does:** A minimal footer that places a logo and copyright beside configurable navigation links and social icons, stacking on narrow screens with subtle entrance and hover motion that respects reduced-motion preferences.

**Use case:** At the bottom of a SaaS marketing landing page, use it to show the product logo and copyright, link to Privacy, Terms, and Contact, and direct visitors to the company’s social profiles.

**Good fit:** `SaaS marketing`, `landing page`

**Sources:** [102] [93] · [preserved registry manifest](registry/block/footer/footer-4/registry.json)

## Hero blocks

### header-1 (`header-1`)

**What it does:** A hero section with a navigation header, animated headline and supporting text, two CTA buttons, and a hover-reactive colored grid background.

**Use case:** SaaS marketing landing page: introduce the product above the fold with a short value proposition and primary Get Started and Learn more actions.

**Good fit:** `SaaS marketing`, `Product landing page`

**Sources:** [103] [93] · [preserved registry manifest](registry/block/hero/header-1/registry.json)

### header-2 (`header-2`)

**What it does:** A landing-page hero/header section with a logo badge, animated headline and supporting text, two configurable CTA buttons, and an animated product screenshot; it also respects reduced-motion preferences.

**Use case:** SaaS marketing homepage: introduce a product with a short value proposition, link visitors to start building, offer a video/demo action, and show the product interface below the CTAs.

**Good fit:** `SaaS marketing`, `landing page`

**Sources:** [104] [93] [105] · [preserved registry manifest](registry/block/hero/header-2/registry.json)

### header-3 (`header-3`)

**What it does:** A responsive animated hero section with a headline, supporting description, optional primary and secondary CTA buttons, avatar-based review social proof with rating, and a product-screen image; entrance motion respects reduced-motion preferences.

**Use case:** SaaS marketing landing page: introduce a new product with a concise value proposition, a Get Started CTA, a Watch Demo link, customer-rating proof, and an accompanying app screenshot.

**Good fit:** `SaaS marketing`, `landing page`

**Sources:** [106] [93] [105] · [preserved registry manifest](registry/block/hero/header-3/registry.json)

### header-4 (`header-4`)

**What it does:** A hero section with animated headline and supporting text, two CTA buttons, and a customizable interactive 40×40 perspective grid background whose tiles change color on hover.

**Use case:** On a SaaS marketing landing page, use it as the opening section to introduce the product and direct visitors to get started or learn more, with the interactive grid providing visual emphasis.

**Good fit:** `SaaS marketing`, `product landing page`

**Sources:** [107] [93] [105] · [preserved registry manifest](registry/block/hero/header-4/registry.json)

### header-5 (`header-5`)

**What it does:** A dark, centered hero section with a gradient headline, supporting text, two call-to-action buttons, a spotlight beam, floating particles, and viewport entrance animation with reduced-motion support.

**Use case:** Use it as the opening section of a SaaS marketing landing page to introduce the product and direct visitors to start using it or read its documentation.

**Good fit:** `SaaS marketing`, `landing page`

**Sources:** [108] [93] · [preserved registry manifest](registry/block/hero/header-5/registry.json)

### header-6 (`header-6`)

**What it does:** A minimal, centered hero section with a large headline, supporting paragraph, and underlined text link; Motion adds a viewport fade-in and headline letter-spacing animation, with reduced-motion handling.

**Use case:** SaaS marketing homepage: introduce the product with a concise value proposition and link visitors to a product overview or feature section.

**Good fit:** `SaaS marketing`, `Landing page`

**Sources:** [109] [93] [105] · [preserved registry manifest](registry/block/hero/header-6/registry.json)

## Logo cloud blocks

### logo-cloud-1 (`logo-cloud-1`)

**What it does:** A simple logo-cloud section with a centered, customizable title and description above a responsive two-to-four-column grid of logos; the displayed logo count can be limited via a count prop.

**Use case:** On a SaaS marketing homepage, place it below the hero to show selected customer or partner logos and reinforce social proof without taking over the page.

**Good fit:** `SaaS marketing`

**Sources:** [110] [93] · [preserved registry manifest](registry/block/logo-clouds/logo-cloud-1/registry.json)

### logo-cloud-2 (`logo-cloud-2`)

**What it does:** A configurable logo-cloud section with a title, description, and linked logos that animate in a continuously looping horizontal scroll; logos also have hover motion, with movement disabled when reduced motion is preferred.

**Use case:** On a SaaS marketing landing page, place it beneath the hero as a “Trusted by” section showing customer or partner logos that link to their sites, reinforcing social proof without taking much vertical space.

**Good fit:** `SaaS marketing`, `landing page`, `social proof`

**Sources:** [111] [93] [112] · [preserved registry manifest](registry/block/logo-clouds/logo-cloud-2/registry.json)

### logo-cloud-3 (`logo-cloud-3`)

**What it does:** Displays a centered heading and description above a horizontally scrolling, infinitely looping row of logos; the logo list, direction, speed, and hover-pause behavior are configurable, with animation disabled for reduced-motion preferences.

**Use case:** On a SaaS marketing homepage, place it below the hero to show customer or partner logos as a compact social-proof section.

**Good fit:** `SaaS marketing`, `landing pages`

**Sources:** [113] [93] · [preserved registry manifest](registry/block/logo-clouds/logo-cloud-3/registry.json)

### logo-cloud-4 (`logo-cloud-4`)

**What it does:** Renders a responsive, configurable logo grid with a title and description; logos are initially grayscale and partially opaque, then gain color, full opacity, a slight lift, and a name tooltip on hover. Each logo can optionally link to an external URL, and the grid supports selectable column counts.

**Use case:** On a SaaS marketing homepage, place it beneath the hero as a "Trusted by innovative companies" section to present customer or partner logos, with hover names and optional links to customer stories or partner sites.

**Good fit:** `SaaS marketing`, `landing page`

**Sources:** [114] [93] [112] · [preserved registry manifest](registry/block/logo-clouds/logo-cloud-4/registry.json)

## Pricing blocks

### pricing-1 (`pricing-1`)

**What it does:** A single-plan pricing section with a Monthly/Annually toggle, animated price change (€19 monthly or €15 annually), a Get Started button, and an included-features list. It uses entrance motion with reduced-motion support.

**Use case:** Use on a SaaS marketing landing page to present one Pro subscription, let visitors compare monthly and annual billing, and send them to signup via the Get Started CTA.

**Good fit:** `SaaS marketing landing page`, `subscription pricing`

**Sources:** [115] [93] · [preserved registry manifest](registry/block/pricing/pricing-1/registry.json)

### pricing-2 (`pricing-2`)

**What it does:** A three-tier pricing section with Basic, Pro, and Enterprise cards, a monthly/annual billing toggle, animated price changes, feature lists, and plan CTAs.

**Use case:** Use on a SaaS marketing pricing page to let visitors compare startup, team, and enterprise offerings and switch between monthly and annual prices before choosing Get Started or Contact Sales.

**Good fit:** `SaaS marketing`, `pricing page`

**Sources:** [116] [117] [93] · [preserved registry manifest](registry/block/pricing/pricing-2/registry.json)

### pricing-3 (`pricing-3`)

**What it does:** A two-plan SaaS pricing section with Hobby and Pro cards, monthly/annual billing toggle, animated price changes, feature lists, and Get Started buttons; the cards use entrance motion with reduced-motion support.

**Use case:** Use on a SaaS marketing landing page to let visitors compare a free personal-project plan with a paid team/pro plan and switch between monthly and annual pricing before starting signup.

**Good fit:** `SaaS marketing`, `pricing page`, `product landing page`

**Sources:** [118] [93] [117] · [preserved registry manifest](registry/block/pricing/pricing-3/registry.json)

## Stats blocks

### stats-1 (`stats-1`)

**What it does:** A responsive four-column stats section that renders configurable values, labels, and optional descriptions in cards, with staggered viewport entrance/scale animations and hover border, shadow, and gradient effects; it respects reduced-motion preferences.

**Use case:** On a SaaS marketing landing page, present metrics such as active users, uptime, countries served, and support availability to summarize product traction and service coverage.

**Good fit:** `SaaS marketing landing page`

**Sources:** [119] [120] [93] · [preserved registry manifest](registry/block/stats/stats-1/registry.json)

### stats-2 (`stats-2`)

**What it does:** A responsive stats section with a heading and a four-column card grid; each configurable card can show an icon, value, label, description, and up/down trend, with viewport-entry, staggered, hover, and reduced-motion behavior.

**Use case:** On a SaaS marketing landing page, place it below the hero to present verified metrics such as annual recurring revenue, customer count, satisfaction rate, and app downloads, replacing the sample values and copy with the company’s own data.

**Good fit:** `SaaS marketing landing page`, `Product marketing page`

**Sources:** [121] [93] [120] · [preserved registry manifest](registry/block/stats/stats-2/registry.json)

## Team sections

### team-1 (`team-1`)

**What it does:** A responsive team section that presents member photos in a one-to-four-column grid with names, roles, and optional locations or bios. It includes viewport entrance animations, staggered card reveals, and subtle hover scaling/overlay effects, with motion disabled when reduced motion is preferred.

**Use case:** On a SaaS marketing site’s About page, use it to introduce the product team beneath a short company statement, showing each person’s photo, role, and optional bio in a scannable responsive grid.

**Good fit:** `SaaS marketing`, `About page`

**Sources:** [122] [93] [123] · [preserved registry manifest](registry/block/team-sections/team-1/registry.json)

### team-2 (`team-2`)

**What it does:** A motion-enhanced team section that presents member avatar, name, role, and experience cards in a horizontally navigable carousel with autoplay; previous/next controls are available on desktop and reduced-motion preferences are respected.

**Use case:** On a SaaS company’s About page, showcase the engineering and leadership team in a compact carousel beneath the company introduction, letting visitors browse member roles and experience without a long vertical roster.

**Good fit:** `SaaS marketing`, `About/team page`

**Sources:** [124] [93] · [preserved registry manifest](registry/block/team-sections/team-2/registry.json)

## Testimonial blocks

### testimonials-1 (`testimonials-1`)

**What it does:** Displays one of four customer testimonials with the person’s avatar, name, and role, using an animated transition and progress indicators; its timer advances the displayed testimonial after five seconds and respects reduced-motion preferences.

**Use case:** Add it as the social-proof section on a SaaS marketing landing page to cycle through customer quotes beneath the product value proposition.

**Good fit:** `SaaS marketing`, `landing page`

**Sources:** [125] [93] [126] · [preserved registry manifest](registry/block/testimonials/testimonials-1/registry.json)

### testimonials-2 (`testimonials-2`)

**What it does:** A two-column testimonial section with introductory copy on the left and an animated testimonial card on the right; previous and next arrows cycle through testimonials, showing each quote with the person’s avatar, name, and role.

**Use case:** Add it to a SaaS marketing landing page as a social-proof section where visitors can click through customer quotes without taking up space with multiple cards at once.

**Good fit:** `SaaS marketing`, `landing page`, `social proof`

**Sources:** [127] [93] [126] · [preserved registry manifest](registry/block/testimonials/testimonials-2/registry.json)

### testimonials-3 (`testimonials-3`)

**What it does:** Displays four customer testimonials in a responsive grid, with star ratings, quote text, avatar, name, and role; Motion adds entrance and hover effects and respects reduced-motion preferences.

**Use case:** On a SaaS marketing landing page, place it below the product features to show customer feedback and ratings in a compact social-proof section.

**Good fit:** `SaaS marketing`, `landing page`

**Sources:** [128] [93] · [preserved registry manifest](registry/block/testimonials/testimonials-3/registry.json)

## Alias and availability notes

- **AI Input:** the requested legacy `ai-input` route is only a compatibility shim for `morph-surface`, not a prompt-input component. The current `AI Prompt Input` entry above is the actual prompt composer; no separate AI-input use case is assigned to the alias. [129] [130]
- **Matrix Card:** its official registry route returned HTTP 404 on 2026-11-27, so no source or use case has been invented. [131]

## References
[1]: https://smoothui.dev/r/basic-accordion.json "SmoothUI registry item basic-accordion"
[2]: https://smoothui.dev/docs/components "SmoothUI component documentation"
[3]: https://smoothui.dev/docs/primitives/accordion "SmoothUI official source reference accordion"
[4]: https://smoothui.dev/r/animated-input.json "SmoothUI registry item animated-input"
[5]: https://smoothui.dev/docs/components/animated-input "SmoothUI official source reference animated-input"
[6]: https://smoothui.dev/r/animated-progress-bar.json "SmoothUI registry item animated-progress-bar"
[7]: https://smoothui.dev/docs/components/animated-progress-bar "SmoothUI official source reference animated-progress-bar"
[8]: https://smoothui.dev/r/basic-dropdown.json "SmoothUI registry item basic-dropdown"
[9]: https://smoothui.dev/docs/components/basic-dropdown "SmoothUI official source reference basic-dropdown"
[10]: https://smoothui.dev/docs/components/dropdown-menu "SmoothUI official source reference dropdown-menu"
[11]: https://smoothui.dev/r/searchable-dropdown.json "SmoothUI registry item searchable-dropdown"
[12]: https://smoothui.dev/docs/components/combobox "SmoothUI official source reference combobox"
[13]: https://smoothui.dev/r/basic-modal.json "SmoothUI registry item basic-modal"
[14]: https://smoothui.dev/docs/primitives/dialog "SmoothUI official source reference dialog"
[15]: https://smoothui.dev/r/basic-toast.json "SmoothUI registry item basic-toast"
[16]: https://smoothui.dev/docs/components/basic-toast "SmoothUI official source reference basic-toast"
[17]: https://smoothui.dev/r/smooth-button.json "SmoothUI registry item smooth-button"
[18]: https://smoothui.dev/docs/components/smooth-button "SmoothUI official source reference smooth-button"
[19]: https://smoothui.dev/r/button-copy.json "SmoothUI registry item button-copy"
[20]: https://smoothui.dev/docs/components/button-copy "SmoothUI official source reference button-copy"
[21]: https://smoothui.dev/r/clip-corners-button.json "SmoothUI registry item clip-corners-button"
[22]: https://smoothui.dev/docs/components/clip-corners-button "SmoothUI official source reference clip-corners-button"
[23]: https://smoothui.dev/r/dot-morph-button.json "SmoothUI registry item dot-morph-button"
[24]: https://smoothui.dev/docs/components/dot-morph-button "SmoothUI official source reference dot-morph-button"
[25]: https://smoothui.dev/r/wave-text.json "SmoothUI registry item wave-text"
[26]: https://smoothui.dev/docs/components/wave-text "SmoothUI official source reference wave-text"
[27]: https://smoothui.dev/r/reveal-text.json "SmoothUI registry item reveal-text"
[28]: https://smoothui.dev/docs/components/reveal-text "SmoothUI official source reference reveal-text"
[29]: https://smoothui.dev/r/typewriter-text.json "SmoothUI registry item typewriter-text"
[30]: https://smoothui.dev/docs/components/typewriter-text "SmoothUI official source reference typewriter-text"
[31]: https://smoothui.dev/r/scramble-hover.json "SmoothUI registry item scramble-hover"
[32]: https://smoothui.dev/docs/components/scramble-hover "SmoothUI official source reference scramble-hover"
[33]: https://smoothui.dev/r/scroll-reveal-paragraph.json "SmoothUI registry item scroll-reveal-paragraph"
[34]: https://smoothui.dev/docs/components/scroll-reveal-paragraph "SmoothUI official source reference scroll-reveal-paragraph"
[35]: https://smoothui.dev/r/ai-branch.json "SmoothUI registry item ai-branch"
[36]: https://smoothui.dev/docs/components/ai-branch "SmoothUI official source reference ai-branch"
[37]: https://smoothui.dev/r/ai-prompt-input.json "SmoothUI registry item ai-prompt-input"
[38]: https://smoothui.dev/docs/components/ai-prompt-input "SmoothUI official source reference ai-prompt-input"
[39]: https://smoothui.dev/r/ai-core.json "SmoothUI registry item ai-core"
[40]: https://smoothui.dev/r/animated-otp-input.json "SmoothUI registry item animated-otp-input"
[41]: https://smoothui.dev/docs/components/otp-slots "SmoothUI official source reference otp-slots"
[42]: https://smoothui.dev/r/animated-tags.json "SmoothUI registry item animated-tags"
[43]: https://smoothui.dev/docs/components/animated-tags "SmoothUI official source reference animated-tags"
[44]: https://smoothui.dev/r/app-download-stack.json "SmoothUI registry item app-download-stack"
[45]: https://smoothui.dev/docs/components/app-download-stack "SmoothUI official source reference app-download-stack"
[46]: https://smoothui.dev/r/apple-invites.json "SmoothUI registry item apple-invites"
[47]: https://smoothui.dev/docs/components/apple-invites "SmoothUI official source reference apple-invites"
[48]: https://smoothui.dev/r/contribution-graph.json "SmoothUI registry item contribution-graph"
[49]: https://smoothui.dev/docs/components/contribution-graph "SmoothUI official source reference contribution-graph"
[50]: https://smoothui.dev/r/cursor-follow.json "SmoothUI registry item cursor-follow"
[51]: https://smoothui.dev/docs/components/cursor-follow "SmoothUI official source reference cursor-follow"
[52]: https://smoothui.dev/r/dynamic-island.json "SmoothUI registry item dynamic-island"
[53]: https://smoothui.dev/docs/components/dynamic-island "SmoothUI official source reference dynamic-island"
[54]: https://smoothui.dev/r/expandable-cards.json "SmoothUI registry item expandable-cards"
[55]: https://smoothui.dev/docs/components/expandable-cards "SmoothUI official source reference expandable-cards"
[56]: https://smoothui.dev/r/figma-comment.json "SmoothUI registry item figma-comment"
[57]: https://smoothui.dev/docs/components/figma-comment "SmoothUI official source reference figma-comment"
[58]: https://smoothui.dev/r/glow-hover-card.json "SmoothUI registry item glow-hover-card"
[59]: https://smoothui.dev/docs/components/glow-hover-card "SmoothUI official source reference glow-hover-card"
[60]: https://smoothui.dev/r/github-stars-animation.json "SmoothUI registry item github-stars-animation"
[61]: https://smoothui.dev/docs/components/github-stars-animation "SmoothUI official source reference github-stars-animation"
[62]: https://smoothui.dev/r/image-metadata-preview.json "SmoothUI registry item image-metadata-preview"
[63]: https://smoothui.dev/docs/components/image-metadata-preview "SmoothUI official source reference image-metadata-preview"
[64]: https://smoothui.dev/r/infinite-slider.json "SmoothUI registry item infinite-slider"
[65]: https://smoothui.dev/docs/components/infinite-slider "SmoothUI official source reference infinite-slider"
[66]: https://smoothui.dev/r/interactive-image-selector.json "SmoothUI registry item interactive-image-selector"
[67]: https://smoothui.dev/docs/components/interactive-image-selector "SmoothUI official source reference interactive-image-selector"
[68]: https://smoothui.dev/r/job-listing-component.json "SmoothUI registry item job-listing-component"
[69]: https://smoothui.dev/docs/components/job-listing-component "SmoothUI official source reference job-listing-component"
[70]: https://smoothui.dev/r/number-flow.json "SmoothUI registry item number-flow"
[71]: https://smoothui.dev/docs/components/number-flow "SmoothUI official source reference number-flow"
[72]: https://smoothui.dev/r/phototab.json "SmoothUI registry item phototab"
[73]: https://smoothui.dev/docs/components/phototab "SmoothUI official source reference phototab"
[74]: https://smoothui.dev/r/power-off-slide.json "SmoothUI registry item power-off-slide"
[75]: https://smoothui.dev/docs/components/power-off-slide "SmoothUI official source reference power-off-slide"
[76]: https://smoothui.dev/r/price-flow.json "SmoothUI registry item price-flow"
[77]: https://smoothui.dev/docs/components/price-flow "SmoothUI official source reference price-flow"
[78]: https://smoothui.dev/r/rich-popover.json "SmoothUI registry item rich-popover"
[79]: https://smoothui.dev/docs/components/rich-popover "SmoothUI official source reference rich-popover"
[80]: https://smoothui.dev/r/reviews-carousel.json "SmoothUI registry item reviews-carousel"
[81]: https://smoothui.dev/docs/components/reviews-carousel "SmoothUI official source reference reviews-carousel"
[82]: https://smoothui.dev/r/siri-orb.json "SmoothUI registry item siri-orb"
[83]: https://smoothui.dev/docs/components/siri-orb "SmoothUI official source reference siri-orb"
[84]: https://smoothui.dev/r/social-selector.json "SmoothUI registry item social-selector"
[85]: https://smoothui.dev/docs/components/social-selector "SmoothUI official source reference social-selector"
[86]: https://smoothui.dev/r/scrollable-card-stack.json "SmoothUI registry item scrollable-card-stack"
[87]: https://smoothui.dev/docs/components/scrollable-card-stack "SmoothUI official source reference scrollable-card-stack"
[88]: https://smoothui.dev/r/switchboard-card.json "SmoothUI registry item switchboard-card"
[89]: https://smoothui.dev/docs/components/switchboard-card "SmoothUI official source reference switchboard-card"
[90]: https://smoothui.dev/r/user-account-avatar.json "SmoothUI registry item user-account-avatar"
[91]: https://smoothui.dev/docs/components/user-account-avatar "SmoothUI official source reference user-account-avatar"
[92]: https://smoothui.dev/r/faq-1.json "SmoothUI registry item faq-1"
[93]: https://smoothui.dev/docs/blocks "SmoothUI block documentation"
[94]: https://smoothui.dev/docs/blocks/faqs "SmoothUI official source reference faqs"
[95]: https://smoothui.dev/r/faq-2.json "SmoothUI registry item faq-2"
[96]: https://smoothui.dev/r/faq-3.json "SmoothUI registry item faq-3"
[97]: https://smoothui.dev/r/faq-4.json "SmoothUI registry item faq-4"
[98]: https://smoothui.dev/r/footer-1.json "SmoothUI registry item footer-1"
[99]: https://smoothui.dev/r/footer-2.json "SmoothUI registry item footer-2"
[100]: https://smoothui.dev/docs/blocks/footer "SmoothUI official source reference footer"
[101]: https://smoothui.dev/r/footer-3.json "SmoothUI registry item footer-3"
[102]: https://smoothui.dev/r/footer-4.json "SmoothUI registry item footer-4"
[103]: https://smoothui.dev/r/header-1.json "SmoothUI registry item header-1"
[104]: https://smoothui.dev/r/header-2.json "SmoothUI registry item header-2"
[105]: https://smoothui.dev/docs/blocks/hero "SmoothUI official source reference hero"
[106]: https://smoothui.dev/r/header-3.json "SmoothUI registry item header-3"
[107]: https://smoothui.dev/r/header-4.json "SmoothUI registry item header-4"
[108]: https://smoothui.dev/r/header-5.json "SmoothUI registry item header-5"
[109]: https://smoothui.dev/r/header-6.json "SmoothUI registry item header-6"
[110]: https://smoothui.dev/r/logo-cloud-1.json "SmoothUI registry item logo-cloud-1"
[111]: https://smoothui.dev/r/logo-cloud-2.json "SmoothUI registry item logo-cloud-2"
[112]: https://smoothui.dev/docs/blocks/logo-clouds "SmoothUI official source reference logo-clouds"
[113]: https://smoothui.dev/r/logo-cloud-3.json "SmoothUI registry item logo-cloud-3"
[114]: https://smoothui.dev/r/logo-cloud-4.json "SmoothUI registry item logo-cloud-4"
[115]: https://smoothui.dev/r/pricing-1.json "SmoothUI registry item pricing-1"
[116]: https://smoothui.dev/r/pricing-2.json "SmoothUI registry item pricing-2"
[117]: https://smoothui.dev/docs/blocks/pricing "SmoothUI official source reference pricing"
[118]: https://smoothui.dev/r/pricing-3.json "SmoothUI registry item pricing-3"
[119]: https://smoothui.dev/r/stats-1.json "SmoothUI registry item stats-1"
[120]: https://smoothui.dev/docs/blocks/stats "SmoothUI official source reference stats"
[121]: https://smoothui.dev/r/stats-2.json "SmoothUI registry item stats-2"
[122]: https://smoothui.dev/r/team-1.json "SmoothUI registry item team-1"
[123]: https://smoothui.dev/docs/blocks/team-sections "SmoothUI official source reference team-sections"
[124]: https://smoothui.dev/r/team-2.json "SmoothUI registry item team-2"
[125]: https://smoothui.dev/r/testimonials-1.json "SmoothUI registry item testimonials-1"
[126]: https://smoothui.dev/docs/blocks/testimonial "SmoothUI official source reference testimonial"
[127]: https://smoothui.dev/r/testimonials-2.json "SmoothUI registry item testimonials-2"
[128]: https://smoothui.dev/r/testimonials-3.json "SmoothUI registry item testimonials-3"

[129]: https://smoothui.dev/r/ai-input.json "SmoothUI legacy AI Input registry alias"
[130]: https://smoothui.dev/r/morph-surface.json "SmoothUI Morph Surface registry dependency"
[131]: https://smoothui.dev/r/matrix-card.json "SmoothUI Matrix Card registry route"

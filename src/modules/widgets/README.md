# Module: widgets — Widgets (cards, banners, charts)

## Pages
| Route | Page file | Screenshots | Layout |
|---|---|---|---|
| `/widgets/cards` | `pages/CardsPage.tsx` | 048, 049, 050, 051 | full |
| `/widgets/banners` | `pages/BannersPage.tsx` | 052, 053 | full |
| `/widgets/charts` | `pages/ChartsPage.tsx` | 054, 055 | full |

## Screenshot analysis
### 048 — Cards, initial viewport
- Layout: existing admin shell; page title card “Cards” followed by a 3-column row of blue KPI cards and a 3-column row of article cards. The visible article cards are ~300px wide, ~360px tall, with 190px rectangular cover image areas, overlapping circular author portraits, tag chips, two-line headlines, views/comments/date metadata.
- Elements: KPI text is “2358 +23% Sales”, “356 +8% Refunds”, and “235.8 -3% Earnings”; blue cards use small finance/download icons and corner color accents. Article copy is verbatim: “As yen tumbles, gadget-loving Japan goes for iPhones”, “Intel loses bid to revive antitrust case against patent foe Fortress”, “COVID outbreak deepens as more lockdowns loom in China”; tags Social, Gadget, Health; metadata 9,125 / 3 / Mon, Dec 19; 4,150 / 38 / Sun, Dec 18; 9,480 / 12 / Sat, Dec 17.
- Interactions: shell customizer remains available; cards are static showcase content.
- Images: `widgets.cards.article.dark`, `.pastel`, `.balls`, and avatar slots `widgets.cards.avatar.andrew`, `.leo`, `.charles`.

### 049 — Cards, product/music/profile scroll
- Layout: viewport is scrolled below the article cards. Four product cards form a 4-column row with rectangular cover media, followed by three music player cards and three compact friend rows.
- Elements: products are Boat Headphone ($285, $375, 4 filled stars), MacBook Air Pro ($900, $650, 5), Red Valvet Dress ($200, $150, 3), Cute Soft Teddybear ($345, $285, 2); each has a blue circular gift action. Music cards read Uptown / Jon Bon Jovi, Blank Space / Madonna, Lean On / Jennifer Lopez and show previous/play/next controls. Friend rows read Andrew Grant / El Salvador, Leo Pratt / Bulgaria, Charles Nunez / Nepal with Follow buttons.
- Interactions: Follow buttons are presentational; product/music cards have no navigation in the reference.
- Images: product, music, and avatar slots registered in `images.ts`.

### 050 — Cards, profile/settings scroll
- Layout: viewport is scrolled to a 4-column friend suggestion row, then settings and gift cards. Profile cards contain a large circular portrait, name, three small mutual avatars, “3 mutual friends”, Add Friend and Remove buttons.
- Elements: Andrew Grant, Leo Pratt, Charles Nunez, Lora Powers; Settings card has Sound at 45%, slider, Chat “Turn on chat during call”, switch, Cancel and Save. Gift cards read Andrew Grant and Leo Pratt with a gift icon, image, and “Gift to Friend ($50.00)”.
- Interactions: sound slider and Chat switch are functional; profile Add Friend/Remove buttons are visual controls.
- Images: avatar, `widgets.cards.gift.yellow`, and `widgets.cards.gift.psalms`.

### 051 — Cards, lower scroll
- Layout: lower cards show Settings, two gift cards, a wide Upcoming Activity card, a Figma feature card, New Goals progress card, and Adam Johnson developer card.
- Elements: Upcoming Activity / In New year lists Trip to singapore / working on / 5 mins, Archived Data / working on / 10 mins, Meeting with client / pending / 15 mins, Screening Task Team / working on / 20 mins. Feature copy is “Figma Tips and Tricks with Stephan” and “Checkout latest events going to happen in USA.” New Goals is 83%; Adam Johnson is “Top Developer” and “#1 in DevOps”.
- Interactions: sliders and switches remain functional from 050.
- Images: `widgets.cards.feature.gift`, avatar slots including Adam Johnson.

### 052 — Banner, initial viewport
- Layout: title card “Banner”; a wide Transction card at left and Notification card in a narrow right rail. Below are Error and Empty Cart cards at left and the start of Friend Card at right.
- Elements: Transaction copy is “Track your every Transaction Easily”, “Track and record your every income and expence easily to control your balance”, Download. Notification reads LEVEL UP, “You reach all Notifications”, “Congratulations, Tap to continue next task.” Error and Empty Cart cards show code icons in headers and centered illustrations.
- Interactions: Yes, Got it!, Retry, and Go for shopping! are buttons; no backend action is required.
- Images: transaction, notification, error, empty cart, and friend image slots.

### 053 — Banner, scrolled viewport
- Layout: shell header is fixed while the page is scrolled to the full Error, Empty Cart, and Friend Card bodies.
- Elements: Error reads “Oops something went wrong!”, “Trying again to bypasses these temporary error.”, Retry. Empty Cart reads “Oop, Your cart is empty!”, “Get back to shopping and get rewards from it.”, Go for shopping! Friend card reads “Mutual Friend Revealed”, “Tommorie Henderson”, “Accept the request and type a message”, Accept, Remove.
- Interactions: Accept changes to Accepted; other buttons remain visual.
- Images: same banner slots as 052.

### 054 — Charts, initial viewport
- Layout: title card “Charts”; four top KPI cards (Followers, Views, Earned, Sales) followed by a Current Value card with Buy/Sell controls and three inner metrics.
- Elements: KPI values are 2,545 Followers +1.20%, 15,480 Views -4.150%, 2,545 Earned +1.20%, and $16.5k↗ Sales. Current Value metrics read Income $25,260 +1.25%, Expance $12,260 +4.25%, Current Year $98,260 +2.5%. Sparkline/column/donut treatments use active palette colors.
- Interactions: Buy and Sell controls are present; charts are static visualizations.
- Images: none.

### 055 — Charts, lower analytics scroll
- Layout: three-column analytics grid: left stack Yearly Breakup, Monthly Earnings, Most Visited; tall middle Yearly Sales, Page Impressions, Customers/Projects; right stack Revenue Updates and Sales Overview.
- Elements: Yearly Breakup $36,358 +9% last year, legend 2023 / 2023; Monthly Earnings $6,820 +9%; Most Visited dropdown March 2023; Yearly Sales labels Apr, May, June, July, Aug, Sept and Salary $36,358 / Expance $5,296; Page Impressions $456,120 (Change Yesterday), +9%; Customers 36,358 +9%; Projects 78,298 +9%; Revenue Updates overview; Sales Overview donut $500,458.
- Interactions: Most Visited month button toggles March 2023 / April 2023.
- Images: none.

## Components
| Component | File | Used on | Customise |
|---|---|---|---|
| WidgetPrimitives | `components/WidgetPrimitives.tsx` | all pages | card radius, metadata, sparklines, bars, donut and section title primitives |
| CardsPage | `pages/CardsPage.tsx` | `/widgets/cards` | card composition and controls |
| BannersPage | `pages/BannersPage.tsx` | `/widgets/banners` | banner composition and action behavior |
| ChartsPage | `pages/ChartsPage.tsx` | `/widgets/charts` | SVG/CSS chart geometry and analytics grid |
| widgets data | `data/widgets.ts` | all pages | copy, values, names, and statuses |

## Customisation notes
All mutable copy and repeated mock values live in `data/widgets.ts`. Image specifications and replacement paths live in `images.ts`; reference-derived WebP crops are stored under `public/images/widgets/` and registered with `src` on each corresponding spec. Widget card/media radii are explicitly constrained in the module primitives so shell radius presets cannot turn rectangular covers into circles. Scroll capture overrides for 049–051, 053, and 055 live in `reference/shot-states/widgets.json`. Chart colors intentionally read from the active MUI palette through `sx`, so theme presets, dark mode, and RTL continue to work. The current implementation uses lightweight inline SVG/CSS charts because the reference widgets only require compact static series; replace the primitives with Apex series/options if live chart behavior is later needed.

# Module: frontend-pages — Spike Admin marketing pages

## Pages

| Route | Page file | Screenshots | Layout |
|---|---|---|---|
| `/frontend-pages/homepage` | `pages/AboutPage.tsx` | — | none |
| `/frontend-pages/about` | `pages/AboutPage.tsx` | 153 | none |
| `/frontend-pages/portfolio` | `pages/PortfolioPage.tsx` | 154 | none |
| `/frontend-pages/blog` | `pages/BlogPage.tsx` | — | none |
| `/frontend-pages/blog/Blog_1` | `pages/BlogDetailPage.tsx` | 155, 156 | none |

The supplied captures use the address-bar paths `/frontend-pages/about`, `/frontend-pages/portfolio`, and `/frontend-pages/blog/Blog_1`. The homepage and blog index routes are registered for the existing sidebar menu and reuse the closest captured frontend state until dedicated captures are available.

## Screenshot analysis

### 153 — About frontend page

- Layout: standalone marketing page, with a 46px dark announcement strip, a 100px navigation row, a 400px pale-primary hero, and a white setup section. The centered capture column is approximately 1170px wide.
- Elements: announcement says `New` and `Frontend Pages Included`; navigation shows Spike Admin, About Spike (active), Blog, Portfolio with New badge, Dashboard, Pricing, Contact, and Log In. The hero heading is `Get to know Spike Dashboard Template`, with `Create an account` and `View Open Positions` buttons. The right paragraph contains the visible Spike Next.js Admin Template and Murbased bold phrases. The setup heading is `The hassle-free setup process`, followed by Effective Support, Expert Advisor, Low Fees, and Loan Facility cards with four pastel palette fills and 40px white icon boxes.
- Interactions: navigation links route to the registered frontend/admin paths; buttons are visually actionable; the announcement close control is available. The marketing navigation remains sticky when scrolling.
- Images: no reference raster media is visible; the Spike rocket is the shared `SpikeLogoMark` icon.

### 154 — Portfolio page

- Layout: the announcement/nav shell is followed by a 190px pale-primary title banner, then a `background.default` gallery region. The gallery uses a 1170px centered column and a three-column grid with approximately 375px cards, 22px gaps, 225px media areas, and 90px metadata areas.
- Elements: title `Explore Our Latest Works`; right breadcrumb `SPIKE > PORTFOLIO PAGE`; `Gallery` heading with `12` count chip; `Search Gallery` field with search icon. Visible card copy is `Sug zhuilewo no.jpg`, `Emvu ewoetete cele.jpg`, `Rokco ujonic jeceded.jpg`, followed by the visible second-row image cards for headphones, laptop, and controller. Each card shows `Mon, Nov 16, 2026` and a vertical actions icon.
- Interactions: the search field filters gallery cards; each card exposes a compact actions control; navigation remains usable while scrolling.
- Images: `frontend-pages.portfolio.matt-ridley`, `frontend-pages.portfolio.psalms`, `frontend-pages.portfolio.psychology-money`, and the nine additional portfolio thumbnail slots.

### 155 — Blog detail top state

- Layout: the same 46px announcement and 100px sticky navigation are followed by a 190px title banner and a 1170px article card. The article card begins 32px below the banner and uses a 1170×448px hero media area.
- Elements: title `Our most recent articles`; breadcrumb `SPIKE > BLOG DETAIL PAGE`; hero image; `2 min Read` pill at lower-right; overlapping author avatar; `Lifestyle` chip; title `Business from the brink of ruin by optimizing our website….`; view/comment metadata and `08 Nov 2024` date.
- Interactions: nav links and the fixed back-to-top button are actionable; the article content continues below the viewport.
- Images: `frontend-pages.blog.hero` and `frontend-pages.blog.author`.

### 156 — Blog detail scrolled state

- Layout: the sticky 100px marketing nav is visible at the top after the announcement/title banner have scrolled away. The article card remains centered at 1170px with the cropped hero, metadata section, divider, and body content.
- Elements: visible body copy includes `Main Heading & Points`, the Lorem Ipsum intro, three bullet points, the second paragraph, two separated text callouts, `Tags` with Trends, Design, Research, and the beginning of `Share`. A blue circular up-arrow control is fixed at bottom-right.
- Interactions: up-arrow control returns toward the page top; links and navigation remain available.
- Images: reuses `frontend-pages.blog.hero` and `frontend-pages.blog.author`.

## Components

| Component | File | Used on | Customise |
|---|---|---|---|
| MarketingShell | `components/MarketingShell.tsx` | About, portfolio, blog | Change nav labels/paths and the shared 936px content width. |
| AboutPage | `pages/AboutPage.tsx` | About, homepage alias | Change hero copy and feature cards in the page constants. |
| PortfolioPage | `pages/PortfolioPage.tsx` | Portfolio | Change filtering and gallery card layout; data is in `data/gallery.ts`. |
| BlogDetailPage | `pages/BlogDetailPage.tsx` | Blog detail and blog alias | Change article structure and hero dimensions here; copy is in `data/blog.ts`. |
| BlogPage | `pages/BlogPage.tsx` | Blog menu route | Replace the alias with a dedicated listing when a listing capture exists. |

## Customisation notes

All colors use theme palette tokens so the shell works in light/dark mode and with theme presets. Gallery/article media are registered `ImageSlot`s with local crops under `public/images/frontend-pages/`; the crop sources preserve the reference composition. Gallery copy and article copy are typed data exports. Logical `insetInlineEnd` spacing is used for right-side controls so RTL remains usable.

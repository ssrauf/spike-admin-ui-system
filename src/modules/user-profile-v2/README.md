# Module: user-profile-v2 — Users v2

Users v2 contains Mike Nielsen’s profile, teams, projects, and connections pages from the Spike Admin reference.

## Pages

| Route | Page file | Screenshots | Layout |
|---|---|---|---|
| `/apps/user-profile2/profile` | `pages/ProfilePage.tsx` | 030, 031, 032, 033 | full |
| `/apps/user-profile2/teams` | `pages/TeamsPage.tsx` | 034 | full |
| `/apps/user-profile2/projects` | `pages/ProjectsPage.tsx` | 035 | full |
| `/apps/user-profile2/connections` | `pages/ConnectionsPage.tsx` | 036 | full |

## Screenshot analysis

### 030 — Profile, initial viewport
- Layout: the shared shell occupies the left rail; the page content is centred in the shell’s boxed content column. The cover begins below the header and is approximately 930px wide by 266px tall. A white profile summary card overlaps the lower cover by approximately 40px.
- Elements: abstract green/cream/lilac/blue cover; Mike Nielsen avatar; `Mike Nielsen`, outlined `Admin` chip, `Dream big. Think different. Do great!`, green `Active` indicator, `Edit Profile`; four tabs (`My Profile`, `Teams`, `Projects`, `Connections`). Below are the `About me` card, three KPI cards (`680 Tasks Done`, `42 Projects`, `$780 Sales`) and the top of the feed composer.
- Interactions: profile tabs navigate to the four module routes; `Edit Profile`, feed tabs, composer buttons, and post controls are available UI controls.
- Images: `user-profile-v2.profile.cover`, `user-profile-v2.avatar.mike`.

### 031 — Profile, first scrolled feed state
- Layout: the browser is scrolled so the cover and profile summary are above the viewport. The left rail stays fixed. The lower content remains a 278px information rail plus a flexible feed column.
- Elements: full `About me` text; `Contact` rows (`Call`, `Email`, `Skype`); `Other` rows (`Location`, `Education`, `Language`); `Teams` card; KPI cards; `Feeds`/`Timeline` tabs; composer with rich-text toolbar, `Attachments`, `Link`, `Emoji`, and `Post`; Macky Dawn post with yellow book attachment.
- Interactions: feed/timeline tabs, post/comment buttons, and overflow buttons are interactive.
- Images: `user-profile-v2.avatar.mike`, `user-profile-v2.avatar.macky`, `user-profile-v2.connection.book-innovation`.

### 032 — Profile, comments scrolled state
- Layout: feed card fills the right column and reaches the bottom of the viewport. The shell/sidebar remains unchanged.
- Elements: yellow attachment tail, reaction row (`67`, `2`), share icon, comments from `Deran Mac`, `Jonathan Bg`, and `Carry minati`, reaction counts, `Reply (0)`, `Reply (1)`, and bottom comment composer.
- Interactions: comment field, `Comment` button, reactions, replies, share, and post overflow controls.
- Images: `user-profile-v2.connection.book-innovation`, `user-profile-v2.avatar.deran`, `user-profile-v2.avatar.jonathan`, `user-profile-v2.avatar.carry`, `user-profile-v2.avatar.mike`.

### 033 — Profile, video post scrolled state
- Layout: a later scroll position exposes the Himesh R post card in the right column, with its attachment and reaction row.
- Elements: `Himesh R`, `15 min ago`, the verbatim body copy, large media card, `129` likes, `0` comments, share icon, bottom comment composer, and the visible `Users v2` sidebar highlight with `Profile` leaf active.
- Interactions: media card, reactions, share, comment input/button, and overflow menu.
- Images: `user-profile-v2.avatar.himesh`, `user-profile-v2.connection.book-psalms`.

### 034 — Teams
- Layout: cover/profile header matches 030, with `Teams` active. The lower section has `Teams` heading with `20` badge, `Search Teams`, and a three-column grid of approximately 284px cards.
- Elements: cards for Antonio Boyd / Solomon Islands, Adelaide Fox / Marshall Islands, Lewis Dixon / Russian Federation, Ray Malone / Afghanistan, Jesse Meyer / Somalia, and Philip Herrera / Croatia; outlined `Follow` buttons and one filled `Followed` state.
- Interactions: profile tabs, Teams search field, and Follow buttons.
- Images: `user-profile-v2.profile.cover`, `user-profile-v2.avatar.mike`, and the avatar slots used by team cards.

### 035 — Projects
- Layout: cover/profile header matches 030, with `Projects` active. The lower section has `Projects` heading with `20` badge, `Search Projects`, and a three-column card grid.
- Elements: centred profile cards for Agnes Cortez / Paralegal, Gussie Jacobs / Professional Coach, and Claudia Ferguson / Managing Partner; each has a pale social footer with Facebook, Instagram, GitHub, and Twitter icons.
- Interactions: profile tabs, Projects search field, and social links/icons.
- Images: `user-profile-v2.profile.cover`, `user-profile-v2.avatar.mike`, `user-profile-v2.avatar.macky`, `user-profile-v2.avatar.deran`, `user-profile-v2.avatar.jonathan`.

### 036 — Connections gallery
- Layout: unlike the profile/teams/projects captures, this state shows the gallery directly below the header; the three-column gallery cards are approximately 284px wide with 178px image crops and 72px metadata rows.
- Elements: `Connections` heading with `12` badge, `Search Connections`, gallery files `Zotwow pewpocra nu.jpg`, `Odpam ob iomirfid.jpg`, `Ve ja kof.jpg`, `Elme ek ihufamej.jpg`, `Ja tog dij.jpg`, and `Lof beteog korup.jpg`, with dates and overflow menus. Additional cards continue below the viewport.
- Interactions: search field and per-card overflow buttons.
- Images: `user-profile-v2.connection.book-innovation`, `book-psalms`, `book-money`, `headphones`, `laptop`, and `gamepad`.

## Components

| Component | File | Used on | Customise |
|---|---|---|---|
| ProfileHeader | `components/ProfileHeader.tsx` | Profile, Teams, Projects | Cover height, profile copy, tab destinations |
| ProfileParts | `components/ProfileParts.tsx` | All tabs | Search box, section headings, stats, avatar and menu primitives |
| FeedCards | `components/FeedCards.tsx` | Profile | Feed tabs, composer, posts, comments |
| ProfilePage | `pages/ProfilePage.tsx` | Profile | About/contact/other cards and feed composition |
| TeamsPage | `pages/TeamsPage.tsx` | Teams | Team member data and follow interaction |
| ProjectsPage | `pages/ProjectsPage.tsx` | Projects | Project card data and social footer |
| ConnectionsPage | `pages/ConnectionsPage.tsx` | Connections | Gallery cards and image crops |
| profileData | `data/profileData.ts` | All tabs | Verbatim people, posts, projects, and gallery data |

## Customisation notes

- Change visible copy, names, counts, posts, projects, and gallery metadata in `data/profileData.ts`.
- Reference-derived WebP crops now back the profile cover, people avatars, and the six visible Connections gallery images in `public/images/user-profile-v2/`; update `images.ts` when replacing them, and do not hot-link remote images.
- Theme colours intentionally use `primary`, `info`, `success`, `warning`, `error`, `text`, `divider`, and `background` palette tokens so light/dark presets and RTL remain supported.
- The profile feed is intentionally taller than the first viewport so the normal browser scroll produces the states represented by screenshots 031–033.
- The owned capture overrides in `reference/shot-states/user-profile-v2.json` preserve the automatic scroll matching for 031–033.

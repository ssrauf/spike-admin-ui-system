# Module: user-profile — Chats + Users (profile v1)

## Pages

| Route | Page file | Screenshots | Layout |
| --- | --- | --- | --- |
| `/apps/chats` | `pages/ChatsPage.tsx` | 023 | full |
| `/apps/user-profile/profile` | `pages/ProfilePage.tsx` | 024, 025, 029, 158 | full |
| `/apps/user-profile/followers` | `pages/FollowersPage.tsx` | 026 | full |
| `/apps/user-profile/friends` | `pages/FriendsPage.tsx` | — (sidebar route; same profile-v1 shell) | full |
| `/apps/user-profile/gallery` | `pages/GalleryPage.tsx` | 027, 028 | full |

## Screenshot analysis

### 023 — Chats, three-pane desktop state
- **Layout:** Full admin shell; content card begins below the shared header and is approximately 930px wide by 658px high at the reference viewport. The card is split into a 258px recent-chat list, a flexible conversation pane, and a 258px media/attachments pane.
- **Elements:** Left pane has Mathew Anderson / Designer identity, contact search, “Recent Chats⌄”, eight visible chat rows with relative times. The center has James Johnson online, phone/video/more actions, incoming and outgoing bubbles, a dark shared-media image, and the message composer with photo/attachment/send controls. Right pane has “Media (1)” thumbnail and “Attachments (5)” rows for `service-task.pdf`, `homepage-design.fng`, `about-us.html`, `work-project.zip`, and `custom.js`, each with file size and download glyph.
- **Interactions:** Chat rows are selectable through the shared list-button styling; composer controls are present and the search field accepts text. The shell highlights `Chats` in the Apps section.
- **Images:** `user-profile.chat-avatar-1` through `user-profile.chat-avatar-8`; `user-profile.chat-media`.

### 024 — Profile landing page, top of page
- **Layout:** Full shell with Users expanded and Profile selected. The profile hero is a full-width card: 267px cover, 104px identity/stat strip, and 40px tab strip. Below is a 295px sidebar plus flexible feed column with a 20px gutter.
- **Elements:** Pastel abstract cover; circular Mathew Anderson avatar; stats `938 Posts`, `3,586 Followers`, `2,659 Following`; identity `Mathew Anderson` / `Designer`; four social icons and `Add To Story`; tabs Profile, Followers, Friends, Gallery. The lower viewport shows the Introduction card, share composer, Photos card, and first feed card.
- **Interactions:** Profile tabs navigate to the four user-profile routes. Add To Story and Post are styled buttons; composer textarea is editable. Shell highlights Users > Profile.
- **Images:** `user-profile.cover`, `user-profile.profile-avatar`, `user-profile.photo-1` through `user-profile.photo-9`, `user-profile.post-media`.

### 025 — Profile page scrolled to the feed
- **Layout:** Same 295px sidebar / flexible feed grid after vertical scrolling. The Photos card remains a 3×3 tile grid; the feed card is wider and shows its large media.
- **Elements:** Introduction text and four metadata rows remain visible on the left; Photos title and nine square photo tiles are visible. The Macky Dawn post contains timestamp, body copy, reactions `67` and `2`, and the yellow Ridley image with rounded corners. The next Deran Mac post begins below.
- **Interactions:** Reaction/share glyphs are visible as lightweight actions; the feed remains vertically scrollable.
- **Images:** `user-profile.photo-1` through `user-profile.photo-9`, `user-profile.post-media`.

### 026 — Followers grid
- **Layout:** Same hero and tabs, with a 20px gap before the Followers section. The people grid uses three equal columns and compact 77px cards.
- **Elements:** Heading `Followers` with count badge `20`; rounded search field `Search Followers`; visible cards for Ray Young / Japan, Maggie Lyons / North Macedonia, Evan Fox / Tunisia, Dora Carter / Djibouti, Mario Craig / South Africa, Elnora Garner / Burundi, Mack McClure / Canada, Olin McCullough / Brazil, and Jody McKnight / France. Follow/Followed buttons use palette primary styling.
- **Interactions:** Search filters the cards by name; Follow/Followed toggles are local React state. Shell highlights Users > Followers.
- **Images:** `user-profile.chat-avatar-1`, `user-profile.photo-2` through `user-profile.photo-9`.

### 027 — Gallery top
- **Layout:** Same profile hero with Gallery tab active, then Gallery heading/search and a three-column card grid. Gallery image tiles are 177px tall with card metadata beneath.
- **Elements:** Heading `Gallery` with count badge `12`; `Search Gallery` field; visible media cards with filenames and dates. The first row uses the Ridley cover, a pale book/leaf image, and a Psychology of Money image; each card has a vertical-more action.
- **Interactions:** Search filters filenames; each card’s more glyph is a presentational action. Shell highlights Users > Gallery.
- **Images:** `user-profile.gallery-1` through `user-profile.gallery-6`, `user-profile.cover`, `user-profile.profile-avatar`.

### 028 — Gallery scrolled state
- **Layout:** Gallery is captured after vertical scrolling so the hero is partially above the viewport and the first two media rows are the dominant content.
- **Elements:** Three-column gallery remains aligned; first-row filenames and dates stay under each image, and second-row cards continue below. The same rounded image treatment and 20px grid gaps are preserved.
- **Interactions:** Search remains available above the grid when scrolled back to the section; gallery cards retain their more actions.
- **Images:** `user-profile.gallery-1` through `user-profile.gallery-6`.

### 029 — Profile feed / Photos detail crop
- **Layout:** Scrolled profile view focuses on the Photos sidebar and the large Macky Dawn post, with the next post visible beneath.
- **Elements:** Photos card shows all nine 74px square tiles. The feed shows Macky Dawn’s body copy, large yellow Ridley media, reaction counts `67` and `2`, and the Deran Mac card with counts `55` and `0` below.
- **Interactions:** Feed action glyphs and the composer above the scroll position remain consistent with Profile.
- **Images:** `user-profile.photo-1` through `user-profile.photo-9`, `user-profile.post-media`.

### 158 — tight Photos-card crop
- **Layout:** Reference-only crop of the 3×3 Photos card; implemented at the same compact grid geometry inside `PhotosCard`.
- **Elements:** Nine distinct square profile tiles, card title `Photos`, rounded card surface and even grid spacing.
- **Interactions:** Tiles are image slots and can be replaced without changing layout.
- **Images:** `user-profile.photo-1` through `user-profile.photo-9`.

## Components

| Component | File | Used on | Customise |
| --- | --- | --- | --- |
| `ProfileHero` | `components/profile/ProfileHero.tsx` | Profile, Followers, Friends, Gallery | Cover/avatar slots, stats, social actions, active tab and tab routes |
| `PhotosCard` | `components/profile/PhotosCard.tsx` | Profile | `photoSlots`, tile size and grid gap |
| `PeopleGrid` | `components/profile/PeopleGrid.tsx` | Followers, Friends | People array, search/filter behavior, follow button state |
| `ShareComposer` / `SocialPost` | `components/profile/SocialPost.tsx` | Profile | Composer copy, feed copy, reaction counts and post media |
| `ChatsPage` | `pages/ChatsPage.tsx` | Chats | Three-pane dimensions, message copy and attachment rows |
| `ProfilePage` | `pages/ProfilePage.tsx` | Profile | Intro content and feed composition |
| `FollowersPage` | `pages/FollowersPage.tsx` | Followers | Followers heading/count and data array |
| `FriendsPage` | `pages/FriendsPage.tsx` | Friends | Friends heading/count and data array |
| `GalleryPage` | `pages/GalleryPage.tsx` | Gallery | Gallery card data, search and grid geometry |

## Customisation notes

- Typed content lives in `data/profileData.ts`; edit names, locations, counts, dates and visible copy there first.
- All 27 distinct images are declared once in `images.ts` and rendered through `ImageSlot`. Local crops are under `public/images/user-profile/`; replace those files or update `src` in the spec to use production artwork.
- Reference-derived crops are installed for the profile cover/avatar, Photos tiles, gallery media, Ridley post, and chat avatars/media. The hero cover is measured at 280px, while the compact Photos grid remains 74px tiles in normal profile views.
- Capture overrides live in `reference/shot-states/user-profile.json`: 025/028 use best-match auto-scroll, 029 uses the measured 600px feed scroll, and 158 uses the dedicated `photosCrop=1` tight-crop route state with a longer image-load wait.
- Layout measurements are named directly in the component styles and annotated in each file header. The module uses palette keys (`primary`, `info`, `secondary`, `grey`, `text`, `background`, `divider`) so light/dark presets and RTL direction remain theme-driven.
- The route file statically imports these small pages so the parallel Vite preview does not leave a route stuck on a Suspense loader while dependencies are being optimized; the route paths and shell layout are unchanged.

# captions.events dependencies and setup

This is a standalone Next.js/Supabase app. Its exact package declarations and lockfile are retained in [`upstream-source/package.json`](upstream-source/package.json) and [`upstream-source/pnpm-lock.yaml`](upstream-source/pnpm-lock.yaml). No dependencies were added to the host app.

## Runtime dependencies

| Package | Upstream version range |
|---|---|
| `@elevenlabs/react` | `^0.9.1` |
| `@hookform/resolvers` | `^3.10.0` |
| `@radix-ui/react-accordion` | `1.2.2` |
| `@radix-ui/react-alert-dialog` | `1.1.4` |
| `@radix-ui/react-aspect-ratio` | `1.1.1` |
| `@radix-ui/react-avatar` | `1.1.2` |
| `@radix-ui/react-checkbox` | `1.1.3` |
| `@radix-ui/react-collapsible` | `1.1.2` |
| `@radix-ui/react-context-menu` | `2.2.4` |
| `@radix-ui/react-dialog` | `1.1.4` |
| `@radix-ui/react-dropdown-menu` | `2.1.4` |
| `@radix-ui/react-hover-card` | `1.1.4` |
| `@radix-ui/react-label` | `2.1.1` |
| `@radix-ui/react-menubar` | `1.1.4` |
| `@radix-ui/react-navigation-menu` | `1.2.3` |
| `@radix-ui/react-popover` | `1.1.4` |
| `@radix-ui/react-progress` | `1.1.1` |
| `@radix-ui/react-radio-group` | `1.2.2` |
| `@radix-ui/react-scroll-area` | `1.2.2` |
| `@radix-ui/react-select` | `2.1.4` |
| `@radix-ui/react-separator` | `1.1.1` |
| `@radix-ui/react-slider` | `1.2.2` |
| `@radix-ui/react-slot` | `1.1.1` |
| `@radix-ui/react-switch` | `1.1.2` |
| `@radix-ui/react-tabs` | `1.1.2` |
| `@radix-ui/react-toast` | `1.2.4` |
| `@radix-ui/react-toggle` | `1.1.1` |
| `@radix-ui/react-toggle-group` | `1.1.1` |
| `@radix-ui/react-tooltip` | `1.1.6` |
| `@supabase/ssr` | `latest` |
| `@supabase/supabase-js` | `latest` |
| `@vercel/analytics` | `1.3.1` |
| `autoprefixer` | `^10.4.20` |
| `class-variance-authority` | `^0.7.1` |
| `clsx` | `^2.1.1` |
| `cmdk` | `1.0.4` |
| `date-fns` | `4.1.0` |
| `embla-carousel-react` | `8.5.1` |
| `framer-motion` | `^12.23.24` |
| `input-otp` | `1.4.1` |
| `lucide-react` | `^0.454.0` |
| `motion` | `^12.23.24` |
| `nanoid` | `latest` |
| `next` | `16.0.0` |
| `next-themes` | `^0.4.6` |
| `react` | `19.2.0` |
| `react-day-picker` | `9.8.0` |
| `react-dom` | `19.2.0` |
| `react-hook-form` | `^7.60.0` |
| `react-resizable-panels` | `^2.1.7` |
| `recharts` | `2.15.4` |
| `sonner` | `^1.7.4` |
| `tailwind-merge` | `^2.5.5` |
| `tailwindcss-animate` | `^1.0.7` |
| `vaul` | `^0.9.9` |
| `zod` | `3.25.76` |

## Development dependencies

| Package | Upstream version range |
|---|---|
| `@tailwindcss/postcss` | `^4.1.9` |
| `@types/node` | `^22` |
| `@types/react` | `^19` |
| `@types/react-dom` | `^19` |
| `postcss` | `^8.5` |
| `supabase` | `^2.54.11` |
| `tailwindcss` | `^4.1.9` |
| `tw-animate-css` | `1.3.3` |
| `typescript` | `^5` |

## Framework and run commands

The pinned manifest uses Next.js ``16.0.0``, React/React DOM ``19.2.0``, and Tailwind CSS ``^4.1.9``. The upstream README says Node.js 18+ and pnpm; however, the pinned lockfile records Next.js 16.0.0 with Node.js `>=20.9.0`, so use Node 20.9 or newer.

Upstream scripts are `pnpm dev`, `pnpm build`, `pnpm start`, and `pnpm lint`. Run them from `vendor/captions-events/upstream-source/` only when setting up the standalone app. The import did not install dependencies, configure any external service, or start the app.

## Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL used by browser and server clients. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key used by the app; keep Row Level Security policies appropriate because this key is exposed to the client. |
| `NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL` | Optional development redirect destination for Supabase auth. |
| `NEXT_PUBLIC_SITE_URL` | Public site URL used for metadata and event viewer links. |
| `ELEVENLABS_API_KEY` | Server-side API key used to request realtime Scribe tokens. Never expose or commit it. |

GitHub OAuth client credentials are configured in Supabase Auth provider settings, following the upstream [`GITHUB_AUTH_SETUP.md`](upstream-source/GITHUB_AUTH_SETUP.md). The tracked [`example.env.local`](upstream-source/example.env.local) contains blank values only. Use private credentials in a local `.env.local` file or deployment secret store.

## Important data-access note

The pinned migrations allow unauthenticated public reads of `events` and `captions` so event viewer pages can work without login. They restrict event mutation and caption insertion to the authenticated owner. Review the exact SQL in [`supabase/migrations/`](upstream-source/supabase/migrations/) and adjust policies/retention for the intended deployment before transmitting any private event or educational data.

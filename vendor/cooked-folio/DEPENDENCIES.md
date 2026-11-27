# Cooked-folio dependencies and setup

Cooked-folio is a complete, standalone Next.js application. Its dependency declarations and lockfile are preserved unchanged in [`upstream-source/package.json`](upstream-source/package.json) and [`upstream-source/package-lock.json`](upstream-source/package-lock.json). The host app remains React 19/MUI/Vite; no Cooked-folio dependencies were added to it.

## Runtime dependencies

| Package | Upstream range |
|---|---|
| `@base-ui/react` | `^1.6.0` |
| `@calcom/embed-react` | `^1.5.3` |
| `@vercel/analytics` | `^1.6.1` |
| `@vercel/og` | `^0.11.1` |
| `class-variance-authority` | `^0.7.1` |
| `clsx` | `^2.1.1` |
| `cuelume` | `^0.1.2` |
| `framer-motion` | `^11.11.17` |
| `geist` | `^1.5.1` |
| `gray-matter` | `^4.0.3` |
| `lucide-react` | `^0.344.0` |
| `next` | `14.2.35` |
| `next-mdx-remote` | `^6.0.0` |
| `next-themes` | `^0.2.1` |
| `postprocessing` | `^6.39.2` |
| `react` | `^18.3.1` |
| `react-dom` | `^18.3.1` |
| `react-icons` | `^5.5.0` |
| `reading-time` | `^1.5.0` |
| `rehype-pretty-code` | `^0.14.4` |
| `swr` | `^2.3.7` |
| `tailwind-merge` | `^2.5.4` |
| `three` | `^0.185.1` |

## Development dependencies

| Package | Upstream range |
|---|---|
| `@types/mdx` | `^2.0.14` |
| `@types/node` | `^20.17.6` |
| `@types/react` | `^18.3.12` |
| `@types/react-dom` | `^18.3.1` |
| `@types/three` | `^0.185.1` |
| `autoprefixer` | `^10.4.20` |
| `eslint` | `^8.57.1` |
| `eslint-config-next` | `14.2.18` |
| `postcss` | `^8.4.49` |
| `tailwindcss` | `^3.4.14` |
| `tailwindcss-animate` | `^1.0.7` |
| `typescript` | `^5.6.3` |

## External-service configuration

The upstream README documents these environment variables. Create them locally in the standalone project; never commit real credentials.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_URL` | Public URL for site metadata and generated links. |
| `DISCORD_WEBHOOK_URL` | Discord webhook used by the contact form. Treat as a secret. |
| `NEXT_PUBLIC_DISCORD_USER_ID` | Discord user ID used by the public presence integration. |
| `SPOTIFY_CLIENT_ID` | Spotify application client ID. |
| `SPOTIFY_CLIENT_SECRET` | Spotify application client secret. Treat as a secret. |
| `SPOTIFY_REFRESH_TOKEN` | Spotify refresh token. Treat as a secret. |
| `GITHUB_USERNAME` | GitHub account used for contribution and star data. |
| `GITHUB_TOKEN` | GitHub token with the upstream README’s documented `read:user` permission. Treat as a secret. |

**Pinned-source caveat:** the upstream README instructs `cp .env.example .env.local`, but this revision does not contain a tracked `.env.example`. The snapshot does not fabricate one. Use the variable list above and the source README to configure a separate local environment.

## Run separately

The source README documents `npm install` followed by `npm run dev`, with the development server at `http://localhost:3000`. It also provides `npm run build` and `npm start`. Run commands from `vendor/cooked-folio/upstream-source/` only when intentionally setting up this standalone Next.js project; do not run them from the host repository root.

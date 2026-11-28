# shadcn-components-blocks dependencies and setup

This is a standalone upstream Next.js project. Its exact manifests and lockfile are preserved in [`upstream-source/package.json`](upstream-source/package.json) and [`upstream-source/package-lock.json`](upstream-source/package-lock.json). The host application remains React 19, MUI, TypeScript, and Vite; no dependencies from this project were added to it. The shadcn/Tailwind source is not a drop-in MUI integration.

The pinned package declares `next` 15.4.4, `react` and `react-dom` 19.1.0, and Tailwind CSS 4. The `package.json` name is `ecommercekit`, version `0.1.0`, with `private: true`.

## Runtime dependencies

| Package | Upstream range |
|---|---|
| `@hookform/resolvers` | `^5.1.1` |
| `@radix-ui/react-accordion` | `^1.2.11` |
| `@radix-ui/react-alert-dialog` | `^1.1.14` |
| `@radix-ui/react-aspect-ratio` | `^1.1.7` |
| `@radix-ui/react-avatar` | `^1.1.10` |
| `@radix-ui/react-checkbox` | `^1.3.2` |
| `@radix-ui/react-collapsible` | `^1.1.11` |
| `@radix-ui/react-context-menu` | `^2.2.15` |
| `@radix-ui/react-dialog` | `^1.1.14` |
| `@radix-ui/react-dropdown-menu` | `^2.1.15` |
| `@radix-ui/react-hover-card` | `^1.1.14` |
| `@radix-ui/react-label` | `^2.1.7` |
| `@radix-ui/react-menubar` | `^1.1.15` |
| `@radix-ui/react-navigation-menu` | `^1.2.13` |
| `@radix-ui/react-popover` | `^1.1.14` |
| `@radix-ui/react-progress` | `^1.1.7` |
| `@radix-ui/react-radio-group` | `^1.3.7` |
| `@radix-ui/react-scroll-area` | `^1.2.9` |
| `@radix-ui/react-select` | `^2.2.5` |
| `@radix-ui/react-separator` | `^1.1.7` |
| `@radix-ui/react-slider` | `^1.3.5` |
| `@radix-ui/react-slot` | `^1.2.3` |
| `@radix-ui/react-switch` | `^1.2.5` |
| `@radix-ui/react-tabs` | `^1.1.12` |
| `@radix-ui/react-toggle` | `^1.1.9` |
| `@radix-ui/react-toggle-group` | `^1.1.10` |
| `@radix-ui/react-tooltip` | `^1.2.7` |
| `@remixicon/react` | `^4.6.0` |
| `@tabler/icons-react` | `^3.34.1` |
| `@tanstack/react-table` | `^8.21.3` |
| `axios` | `^1.11.0` |
| `class-variance-authority` | `^0.7.1` |
| `clsx` | `^2.1.1` |
| `cmdk` | `^1.1.1` |
| `crypto-js` | `^4.2.0` |
| `date-fns` | `^4.1.0` |
| `embla-carousel-react` | `^8.6.0` |
| `hast-util-to-jsx-runtime` | `^2.3.6` |
| `input-otp` | `^1.4.2` |
| `lucide-react` | `^0.525.0` |
| `next` | `15.4.4` |
| `next-themes` | `^0.4.6` |
| `react` | `19.1.0` |
| `react-day-picker` | `^9.8.0` |
| `react-dom` | `19.1.0` |
| `react-ga4` | `^2.1.0` |
| `react-hook-form` | `^7.61.1` |
| `react-resizable-panels` | `^3.0.3` |
| `recharts` | `^2.15.4` |
| `shiki` | `^3.8.1` |
| `sonner` | `^2.0.6` |
| `tailwind-merge` | `^3.3.1` |
| `vaul` | `^1.1.2` |
| `zod` | `^4.0.9` |
| `zustand` | `^5.0.6` |

## Development dependencies

| Package | Upstream range |
|---|---|
| `@eslint/eslintrc` | `^3` |
| `@tailwindcss/postcss` | `^4` |
| `@types/crypto-js` | `^4.2.2` |
| `@types/node` | `^20` |
| `@types/react` | `^19` |
| `@types/react-dom` | `^19` |
| `eslint` | `^9` |
| `eslint-config-next` | `15.4.4` |
| `prettier` | `^3.6.2` |
| `prettier-plugin-tailwindcss` | `^0.6.14` |
| `tailwindcss` | `^4` |
| `tw-animate-css` | `^1.3.5` |
| `typescript` | `^5` |

## Environment configuration

The pinned source references these variables:

| Variable | Purpose |
|---|---|
| `BASE_URL` | Base URL used to construct registry install commands and sitemap/Open Graph URLs. |
| `NEXT_PUBLIC_GA_KEY` | Google Analytics key; analytics initialization is gated on production mode. |
| `COOKIE_SECRET_KEY` | AES key used by the cookie-token helper. The upstream code falls back to the literal `default_secret_key` when unset. Set a strong private value before running any authentication flow; never use the fallback for a deployed instance and never commit the secret. |

There is no tracked `.env` template in the pinned tree. Do not invent or commit real credentials.

## Run separately

The upstream scripts are `npm run dev` (`next dev --turbopack`), `npm run build`, `npm run start`, and `npm run lint`. If you intentionally set up this standalone project, run its commands from `vendor/shadcn-components-blocks/upstream-source/`, not the repository root. This addition did not install dependencies or run the upstream app. Check [attribution and source limitations](ATTRIBUTION.md) before using the project beyond private evaluation.

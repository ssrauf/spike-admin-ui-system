# Glass UI dependencies and setup

The project is preserved as a standalone upstream Next.js app. Exact package declarations and lockfile are retained in [`upstream-source/package.json`](upstream-source/package.json) and [`upstream-source/pnpm-lock.yaml`](upstream-source/pnpm-lock.yaml). No dependencies were added to the host React/MUI app.

## Runtime dependencies

| Package | Upstream version range |
|---|---|
| `@radix-ui/react-accordion` | `^1.2.12` |
| `@radix-ui/react-alert-dialog` | `^1.1.15` |
| `@radix-ui/react-avatar` | `^1.1.11` |
| `@radix-ui/react-checkbox` | `^1.3.3` |
| `@radix-ui/react-collapsible` | `^1.1.12` |
| `@radix-ui/react-context-menu` | `^2.2.16` |
| `@radix-ui/react-dialog` | `^1.1.15` |
| `@radix-ui/react-dropdown-menu` | `^2.1.16` |
| `@radix-ui/react-hover-card` | `^1.1.15` |
| `@radix-ui/react-label` | `^2.1.7` |
| `@radix-ui/react-navigation-menu` | `^1.2.14` |
| `@radix-ui/react-popover` | `^1.1.15` |
| `@radix-ui/react-radio-group` | `^1.3.8` |
| `@radix-ui/react-scroll-area` | `^1.2.10` |
| `@radix-ui/react-select` | `^2.2.6` |
| `@radix-ui/react-separator` | `^1.1.8` |
| `@radix-ui/react-slider` | `^1.3.6` |
| `@radix-ui/react-slot` | `^1.2.3` |
| `@radix-ui/react-switch` | `^1.2.6` |
| `@radix-ui/react-tabs` | `^1.1.13` |
| `@radix-ui/react-toggle` | `^1.1.10` |
| `@radix-ui/react-toggle-group` | `^1.1.11` |
| `@radix-ui/react-tooltip` | `^1.2.8` |
| `class-variance-authority` | `^0.7.1` |
| `clsx` | `^2.1.1` |
| `cmdk` | `^1.1.1` |
| `date-fns` | `^4.1.0` |
| `framer-motion` | `^12.23.24` |
| `input-otp` | `^1.4.2` |
| `lucide-react` | `^0.487.0` |
| `next` | `16.0.7` |
| `next-themes` | `^0.4.6` |
| `react` | `19.2.1` |
| `react-day-picker` | `^9.11.1` |
| `react-dom` | `19.2.1` |
| `react-easy-crop` | `^5.5.3` |
| `recharts` | `^3.3.0` |
| `shadcn` | `^3.0.0` |
| `sonner` | `^2.0.7` |
| `tailwind-merge` | `^3.3.1` |
| `tw-animate-css` | `^1.3.6` |
| `vaul` | `^1.1.2` |
| `zod` | `^3.25.76` |

## Development dependencies

| Package | Upstream version range |
|---|---|
| `@chromatic-com/storybook` | `^4.1.2` |
| `@eslint/eslintrc` | `^3.3.1` |
| `@storybook/addon-a11y` | `^10.0.7` |
| `@storybook/addon-docs` | `^10.0.7` |
| `@storybook/addon-onboarding` | `^10.0.7` |
| `@storybook/addon-vitest` | `^10.0.7` |
| `@storybook/nextjs` | `^10.0.7` |
| `@tailwindcss/postcss` | `^4.1.11` |
| `@types/node` | `^20.19.9` |
| `@types/react` | `19.1.2` |
| `@types/react-dom` | `19.1.2` |
| `eslint` | `^9.32.0` |
| `eslint-config-next` | `^16.0.0` |
| `eslint-plugin-storybook` | `^10.0.7` |
| `happy-dom` | `15.11.7` |
| `storybook` | `^10.0.7` |
| `tailwindcss` | `^4.1.11` |
| `typescript` | `^5.9.2` |
| `vitest` | `3.2.4` |

## Framework and setup

Pinned versions include Next.js ``16.0.7``, React ``19.2.1``, Tailwind CSS ``^4.1.11``, and TypeScript ``^5.9.2``. The package is named ``@crenspire/glass-ui``, version ``1.0.0``, and declares ``private: true``. The upstream README documents Node.js 20+ and pnpm 10.

For intentional standalone setup, use `pnpm install`, then `pnpm dev`, `pnpm test`, `pnpm storybook`, or `pnpm registry:build` from `vendor/glass-ui/upstream-source/`. These commands were not run as part of this import. Use the upstream README for workflow details.

## Environment references

The pinned source uses `NEXT_PUBLIC_BASE_URL` when constructing “open in v0” links. `NEXT_PUBLIC_STORYBOOK_URL` is optional; the source defaults to the published Storybook URL. The app also relies on standard Next.js `NODE_ENV`. The snapshot contains no `.env` template and no credential values.

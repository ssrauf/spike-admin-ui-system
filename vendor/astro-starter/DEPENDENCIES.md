# Astro Starter dependencies and setup

This is a standalone Astro project. Exact package declarations and the lockfile are preserved in [`upstream-source/package.json`](upstream-source/package.json) and [`upstream-source/pnpm-lock.yaml`](upstream-source/pnpm-lock.yaml). No packages were added to the host React/MUI application.

## Runtime dependencies

| Package | Upstream version range |
|---|---|
| `@astrojs/sitemap` | `^3.7.6` |
| `astro` | `^7.4.13` |
| `astro-seo` | `^1.2.0` |
| `sharp` | `^0.35.5` |

## Development dependencies

| Package | Upstream version range |
|---|---|
| `@astrojs/check` | `^0.9.12` |
| `@commitlint/cli` | `^21.2.4` |
| `@eslint-community/eslint-plugin-eslint-comments` | `^4.8.1` |
| `@eslint/js` | `^10.0.1` |
| `eslint` | `^10.15.0` |
| `eslint-plugin-astro` | `^3.2.1` |
| `eslint-plugin-jsx-a11y` | `^6.10.2` |
| `eslint-plugin-simple-import-sort` | `^14.0.0` |
| `globals` | `^17.14.0` |
| `husky` | `^9.1.7` |
| `lint-staged` | `^17.6.1` |
| `prettier` | `^3.10.1` |
| `prettier-plugin-astro` | `^1.1.2` |
| `rimraf` | `^6.1.4` |
| `typescript` | `^6.0.3` |
| `typescript-eslint` | `^8.73.0` |
| `vite` | `^8.3.8` |

## Toolchain

Pinned package metadata is `astro-starter@0.0.1` with license field `MIT`, package manager `pnpm@11.9.0`, Node requirement `>=22.13.0`, and pnpm requirement `>=10.0.0`. The `.nvmrc` is also preserved. Use the versions in `package.json` and `pnpm-lock.yaml`; the older installation paste does not state the current engine requirements.

## Environment

| Variable | Purpose |
|---|---|
| `SITE_URL` | Canonical site origin used by metadata/SEO and URL generation. |
| `APP_ENV` | Environment setting used by the robots behavior. |

The preserved `.env.example` contains placeholder values only. Copy it to `.env` in a separate working copy and set values for the intended deployment.

## Commands

From a separate clone or working directory of the project, run `pnpm install`, `pnpm dev`, `pnpm build`, and `pnpm preview`. The upstream scripts also include `pnpm run lint`, `pnpm run format`, `pnpm run format:check`, and `pnpm run type-check`. Do not run `pnpm install` directly inside this vendor folder: the upstream `prepare` script installs Husky hooks and could interact with the containing Git repository. For actual use, clone the upstream repo into its own directory or copy the snapshot into a separate project first.

The import did not install packages, run the Astro project, or configure a hosting provider.

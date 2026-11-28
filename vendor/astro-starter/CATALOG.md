# Astro Starter source catalog

The complete pinned upstream tree is preserved at [`upstream-source/`](upstream-source/) with its original paths: 40 tracked files totaling 355,370 bytes. The original MIT [`LICENSE`](upstream-source/LICENSE) and package lockfile are included. No files were copied into the host application.

## Project categories

| Category | Tracked entries | Contents |
|---|---:|---|
| `.github` | 3 | GitHub Actions quality/build workflows and Dependabot settings. |
| `.husky` | 3 | Pre-commit, commit-message, and pre-push hooks. |
| `.vscode` | 2 | Editor extensions and launch configuration. |
| `public` | 9 | Favicon set, Apple/Android icons, web manifest, and social preview image. |
| `src` | 7 | Astro welcome component, layout, landing page, 404 page, robots endpoint, and SVG assets. |
| `(root files)` | 16 | Astro/TypeScript/tooling configuration, environment template, README, MIT license, package/lock/workspace manifests, and project instructions. |

## Application source paths

| Role | Exact upstream path |
|---|---|
| Main SEO layout | [`src/layouts/Layout.astro`](upstream-source/src/layouts/Layout.astro) |
| Welcome component | [`src/components/Welcome.astro`](upstream-source/src/components/Welcome.astro) |
| Home route | [`src/pages/index.astro`](upstream-source/src/pages/index.astro) |
| 404 route | [`src/pages/404.astro`](upstream-source/src/pages/404.astro) |
| Robots endpoint | [`src/pages/robots.txt.ts`](upstream-source/src/pages/robots.txt.ts) |
| Build-time SVGs | [`src/assets/`](upstream-source/src/assets/) |
| Browser/OS icon assets and Open Graph image | [`public/`](upstream-source/public/) |

## Included quality and release tooling

The exact workflows are in [`.github/workflows/`](upstream-source/.github/workflows/) (remove the leading space inside the code path when opening) and run project quality and build checks in GitHub Actions. The `.husky/` hooks run staged quality checks, enforce commit message format, and run type checking before push. Dependabot configuration and the ESLint/Prettier/TypeScript/Astro configuration are retained as-is.

The upstream `.env.example` contains only non-secret placeholder values for `APP_ENV` and `SITE_URL`. See [dependencies/setup](DEPENDENCIES.md), [use cases](USE_CASES.md), and [attribution](ATTRIBUTION.md).

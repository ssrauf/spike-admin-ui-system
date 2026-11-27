# Cooked-folio source catalog

The full upstream project is preserved at [`upstream-source/`](upstream-source/) with its original directory layout. It contains 94 tracked files from one pinned Git commit; no components were merged, rewritten, or copied into the host app. See [Attribution](ATTRIBUTION.md), [Dependencies](DEPENDENCIES.md), and [Use cases](USE_CASES.md).

## Source categories

| Category | Files | What is included |
|---|---:|---|
| Root project configuration and documentation | 12 | `README.md`, `LICENSE`, `package.json`, `package-lock.json`, `components.json`, Next.js/Tailwind/PostCSS/TypeScript configuration, ESLint config, and `.gitignore`. |
| App routes and API handlers | 20 | `src/app/`: homepage, contact page, writing pages, metadata/OG image routes, sitemap, `llms.txt`, not-found page, and eight API route files. |
| UI components | 36 | `src/components/`: `common/`, `contact/`, `integrations/`, `layout/`, `sections/`, `ui/`, and `writing/`. Original per-file names and groups are retained. |
| Hooks and shared libraries | 5 | `src/hooks/` and `src/lib/`, including portfolio configuration, site metadata, utilities, Discord presence, and MDX writing helpers. |
| Writing content | 1 | `src/content/writing/` example post. |
| Public assets | 20 | `public/`: avatars, fonts, company/education/project imagery, Open Graph background, favicon, and robots/sitemap files. |
| **Total** | **94** | Exact tracked file tree at the pinned revision. |

## Integration routes present in the source

The eight API handlers cover contact submission, Discord presence and current activity, donations, GitHub contributions and stars, song suggestions, and Spotify now-playing data. The React components for live Discord presence, Spotify, GitHub heatmap, contact forms, theme switching, writing, navigation, and portfolio sections remain separate in their upstream category folders.

## Source details retained without correction

- The upstream `README.md` tells users to copy `.env.example`, but the pinned Git tree contains no tracked `.env.example`. No substitute file has been created.
- The tracked public file is named [`public/robots.tsxt`](upstream-source/public/robots.tsxt). That upstream name is preserved exactly rather than silently changed.
- The package manifest has no `license` field; the root MIT [`LICENSE`](upstream-source/LICENSE) is preserved and governs the source snapshot.
- The repository contains the original author’s profile/configuration content and visual assets. Replace those with your own information when using the template; do not treat them as generic sample data.

For app dependencies and environment-variable descriptions, see [`DEPENDENCIES.md`](DEPENDENCIES.md). For the exact Git revision and license credit, see [`ATTRIBUTION.md`](ATTRIBUTION.md).

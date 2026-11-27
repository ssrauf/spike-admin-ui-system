# Cooked-folio source group

This group preserves the **complete Cooked-folio portfolio project**, not a hand-built component port. The upstream files are unchanged and kept in [`upstream-source/`](upstream-source/).

- [Catalog](CATALOG.md): source categories, directory map, and exact snapshot notes.
- [Attribution](ATTRIBUTION.md): official source, pinned commit, MIT license, and verification details.
- [Dependencies](DEPENDENCIES.md): package versions, environment variables, and run instructions.
- [Use cases](USE_CASES.md): portfolio and landing-page scenarios supported by the upstream project.
- [SHA-256 manifest](SHA256SUMS.txt): integrity hashes for all 94 preserved source files.

The snapshot is from [`shahriaravi/cooked-folio`](https://github.com/shahriaravi/cooked-folio), `main` at commit `8917e9b3395dc723d027f2d5027f0c96fe785afb`. Its original [`LICENSE`](upstream-source/LICENSE) is retained with the source.

Cooked-folio is a standalone Next.js 14, React 18, and Tailwind CSS 3 project. It is intentionally **not integrated into** the host React 19/MUI/Vite application, and its dependencies were not installed into the host app. To run it independently, follow the pinned upstream [`README.md`](upstream-source/README.md) and [dependency notes](DEPENDENCIES.md).

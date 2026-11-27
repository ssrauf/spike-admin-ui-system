# CommerCN attribution

This group preserves 12 separate CommerCN registry blocks and their raw manifests. The registry source was copied from the live endpoints supplied in the user’s installation guide, not reimplemented or merged.

## Provenance

- Official site: [commercn.com](https://www.commercn.com/).
- Official repository: [Logging-Studio/Commercn](https://github.com/Logging-Studio/commercn).
- Pinned upstream revision: `main` at [`28d37eb9a6c3a91a731044e673d953beb6e07b55`](https://github.com/Logging-Studio/commercn/commit/28d37eb9a6c3a91a731044e673d953beb6e07b55).
- The exact upstream [`README.md`](upstream-metadata/README.md), [`package.json`](upstream-metadata/package.json), and root [`registry.json`](upstream-metadata/registry.json) are retained under `upstream-metadata/`.
- The 12 raw registry responses live in their individual category folders under [`registry/block/`](registry/block/). Every live response returned HTTP 200 and its raw JSON bytes match the corresponding `public/r/<id>.json` in the pinned GitHub revision.

## Licensing record

The upstream README’s License section says “MIT,” and the public GitHub repository page presents CommerCN as MIT-licensed. However, the pinned Git tree contains no `LICENSE`/`COPYING` file, and its `package.json` has no `license` field. The README statement is preserved, but there is no full MIT license text to copy. No substitute license text or fabricated LICENSE file has been added. Keep the attribution and confirm the applicable terms with the upstream maintainer before broader redistribution if a complete license notice is required.

## Registry versus repository payloads

All 12 registry manifests byte-match the pinned repository’s `public/r/<id>.json`. Nine extracted TSX payloads also match their same-path GitHub source file byte-for-byte. The three live registry payloads `promo-banner-01`, `promo-banner-02`, and `promo-banner-03` are not byte-identical to their same-path files in the pinned GitHub source. Because the supplied installation guide points to the registry endpoints, this group preserves the exact live registry `files[].content` versions for those items; it does not normalize or replace them with the GitHub files. [`REGISTRY_INDEX.json`](REGISTRY_INDEX.json) records per-file hashes and match status.

The raw manifests declare no additional registry or npm dependencies. The source imports local shadcn-style primitives and utilities; see [`DEPENDENCIES.md`](DEPENDENCIES.md). The upstream project’s repository README describes the full project technology stack as Next.js 16, React 19, and Tailwind CSS 4, but this addition preserves only the requested registry blocks and necessary source provenance, not the full site repository.

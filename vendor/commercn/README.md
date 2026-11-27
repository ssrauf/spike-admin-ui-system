# CommerCN source group

This group preserves the 12 user-listed **CommerCN e-commerce blocks** from the official shadcn registry. Each registry item remains separate in [`registry/block/`](registry/block/), with its exact raw JSON manifest and the corresponding `files[].content` extracted to the original registry path.

- [Catalog](CATALOG.md): all 12 blocks, exports, source files, and registry manifests by category.
- [Use cases](USE_CASES.md): evidence-grounded ecommerce and portfolio/demo scenarios with source limitations.
- [Dependencies](DEPENDENCIES.md): shadcn/Tailwind prerequisites and the imports used by the exact source files.
- [Attribution](ATTRIBUTION.md): official repository revision, upstream MIT statement, and registry/source comparison notes.
- [`REGISTRY_INDEX.json`](REGISTRY_INDEX.json): machine-readable source paths and SHA-256 metadata.
- [`SHA256SUMS.txt`](SHA256SUMS.txt): integrity hashes for this group’s preserved files (generated after documentation is complete).

The 12 live registry manifests were fetched from `commercn.com` and match the corresponding `public/r/<id>.json` files in pinned upstream commit `28d37eb9a6c3a91a731044e673d953beb6e07b55`. Nine of the 12 extracted component payloads also match their same-path GitHub source files byte-for-byte. The three Promo Banner registry payloads differ from the same-path GitHub files; the user-specified registry payloads are preserved exactly without normalization. See [Attribution](ATTRIBUTION.md) for details.

The upstream README declares MIT, but the pinned repository has no `LICENSE` file and its `package.json` has no license field. This limitation is documented; no license file has been fabricated. The blocks are standalone React/Tailwind/shadcn source, not connected commerce services. They remain isolated from the host MUI application.

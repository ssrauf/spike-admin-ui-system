# Lina attribution and provenance

This vendor group contains the exact user-requested Radix and Base UI ScrollArea registry payloads from **Lina**, by SameerJS6. The components were not recreated or adapted for this repository.

## Source provenance

- Official project site and documentation: [lina.sameer.sh](https://lina.sameer.sh/).
- Official source repository: [SameerJS6/lina](https://github.com/SameerJS6/lina).
- Pinned public source revision at retrieval: [`6c1934820003c6289dd603ea9bceb0de066c8489`](https://github.com/SameerJS6/lina/commit/6c1934820003c6289dd603ea9bceb0de066c8489).
- User-specified Radix registry response: [`lina-radix.json`](https://lina.sameer.sh/r/lina-radix.json), preserved as [`radix/registry.json`](radix/registry.json).
- User-specified Base UI registry response: [`lina-base.json`](https://lina.sameer.sh/r/lina-base.json), preserved as [`base/registry.json`](base/registry.json).
- Exact upstream `LICENSE`, `README.md`, `package.json`, and root `registry.json` are copied under [`upstream-metadata/`](upstream-metadata/).

## License and credits

The upstream repository identifies Lina as MIT-licensed and includes the complete license text at [`upstream-metadata/LICENSE`](upstream-metadata/LICENSE). Retain that notice with redistributed Lina source. The upstream README credits [Radix UI's Scroll Area](https://www.radix-ui.com/primitives/docs/components/scroll-area) and [Base UI's Scroll Area](https://base-ui.com/react/components/scroll-area) as the underlying primitives; this group includes Lina's wrappers, not copied source code for those libraries.

## Registry-to-repository comparison

Both live JSON responses were downloaded directly from the URLs above. Each of the four embedded source files (Radix ScrollArea, Base UI ScrollArea, and one hook included in each variant) is byte-identical to its same-path file at the pinned GitHub revision after newline normalization. The registry content uses CRLF line endings; the GitHub blobs use LF. The extracted files preserve the registry CRLF bytes, and both raw JSON responses are retained without rewriting.

The upstream README describes the Radix and Base variants as sharing an API. The actual preserved payloads differ in their primitive-specific props: Radix accepts `scrollHideDelay`, while Base UI declares `type`. This catalog notes the observed distinction without modifying either source variant.

The source remains isolated under `vendor/lina/`. It has not been installed or wired into the React/MUI host application.

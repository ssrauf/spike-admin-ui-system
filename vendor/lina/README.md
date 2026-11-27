# Lina adaptive ScrollArea source group

This directory preserves the two user-requested **Lina** shadcn registry variants as separate source packages: the Radix UI implementation and the Base UI implementation. Each folder contains the raw registry response and the exact `files[].content` extracted from that response at its original internal path. Nothing is integrated into or adapted for the host MUI app.

- [Catalog](CATALOG.md): separate variant names, files, exports, and important API differences.
- [Use cases](USE_CASES.md): suggested placements for ecommerce and portfolio interfaces.
- [Dependencies](DEPENDENCIES.md): declared npm packages, host aliases, styling requirements, and installation endpoints.
- [Attribution](ATTRIBUTION.md): MIT notice, pinned upstream revision, source URLs, and registry comparison notes.
- [Registry index](REGISTRY_INDEX.json): manifest/file paths, byte lengths, and SHA-256 values.
- [SHA-256 inventory](SHA256SUMS.txt): integrity hashes for the preserved group.

The registry payload files retain their original CRLF line endings. Their text is otherwise identical to the corresponding files in pinned upstream commit `6c1934820003c6289dd603ea9bceb0de066c8489` after newline normalization. See [Attribution](ATTRIBUTION.md) for the exact comparison note.

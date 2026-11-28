# shadcn-components-blocks attribution and source limitations

## Source provenance

- Original repository: [shadcn-examples/shadcn-components-blocks](https://github.com/shadcn-examples/shadcn-components-blocks). The upstream site's own header links to this repository.
- Pinned revision: commit [`4d9209419f4a5abff725b12ca1229a0afc35ec09`](https://github.com/shadcn-examples/shadcn-components-blocks/commit/4d9209419f4a5abff725b12ca1229a0afc35ec09), dated 2025-11-09.
- Exact source tree: all 290 tracked upstream entries, totaling 21,657,662 regular-file bytes, are retained in [`upstream-source/`](upstream-source/). No app integration, component rewrite, or guessed registry payload was added.
- Integrity: each copied file was checked against its pinned Git blob ID and executable mode. The corresponding SHA-256 values are in [`SHA256SUMS.txt`](SHA256SUMS.txt). Mixed upstream CRLF and lone-CR line endings are preserved by the group-level `.gitattributes` rule.

## License status

No `LICENSE`, `COPYING`, or `NOTICE` file and no package `license` field were present in the pinned revision. Its `package.json` sets `private: true`; that field is not an open-source license. The source therefore **cannot be verified as open source**, and this repository does not grant permission to redistribute or publish adaptations. It is retained in this private repository as a source reference at the user's request. Confirm rights with the upstream owner before using it beyond private evaluation.

## Registry status

The supplied install instructions use URLs such as `https://shadcncomponents.dev/r/accordion-01.json`. The registry host appeared parked or expired during the 2026-11-28 review, and no exact live manifests could be fetched. The pinned GitHub source constructs install URLs from `BASE_URL`, but does not contain those registry responses. No registry JSON or missing component payloads have been reconstructed or fabricated. The original metadata is preserved in `upstream-source/config/`.

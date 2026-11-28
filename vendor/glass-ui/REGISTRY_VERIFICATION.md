# Glass UI registry verification

The pinned upstream repository includes 51 JSON files in `public/r/`: 50 installable item payloads (49 `registry:component` entries and the shared `registry:ui` `liquid-glass` item) plus `registry.json`.

On 2026-11-28, each file was fetched from the matching `https://glass-ui.crenspire.com/r/<filename>` URL. All 51 responses matched the corresponding pinned Git source file byte-for-byte. A representative sample (`button`, `accordion`, `card`, `input`, `scroll-area`, and `button-group`) was also verified separately before the full check. The exact payloads are preserved in [`upstream-source/public/r/`](upstream-source/public/r/); no registry JSON was reconstructed.

The current README install name is `@glass-ui/<component>`, while the package manifest is named `@crenspire/glass-ui`. Use the live upstream instructions when installing a registry item into another shadcn project.

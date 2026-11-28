# captions.events source reference

This group preserves the complete public [ElevenLabs captions.events repository](https://github.com/elevenlabs/captions.events) as an exact source snapshot under [`upstream-source/`](upstream-source/), pinned to commit `86de4bb098e3503ee383abecbe8c084841f9f658`. The original framework, source layout, migrations, environment template, and docs are retained. No source code or UI has been rewritten or merged into the host application.

Read the [source catalog](CATALOG.md), [use cases](USE_CASES.md), [dependency and setup notes](DEPENDENCIES.md), and [attribution/license status](ATTRIBUTION.md). [`SHA256SUMS.txt`](SHA256SUMS.txt) contains the snapshot checksums.

This is a standalone Next.js/Supabase application, not a drop-in component group. It is kept separate from the host React/MUI/Vite app. The supplied README calls it open source, but the pinned repository has no license file or package license field, so permission to redistribute cannot be confirmed; see the attribution notes. The upstream database migrations also make event and caption reads public. Review their access policies before using real or sensitive event data.

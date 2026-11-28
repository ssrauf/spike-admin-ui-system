# captions.events attribution and source limitations

## Source provenance

- Official public repository: [elevenlabs/captions.events](https://github.com/elevenlabs/captions.events).
- Pinned branch and commit: `main` at [`86de4bb098e3503ee383abecbe8c084841f9f658`](https://github.com/elevenlabs/captions.events/commit/86de4bb098e3503ee383abecbe8c084841f9f658), dated 2025-11-12.
- Snapshot: all 113 tracked upstream entries (999,438 bytes) are retained at [`upstream-source/`](upstream-source/) in their original paths. Every file was checked against its pinned Git blob and mode. [`SHA256SUMS.txt`](SHA256SUMS.txt) records the copied-file hashes.
- Maintainer/project credit: ElevenLabs, as indicated by the official repository and project name.

## License status

The supplied description calls captions.events open source, but the pinned repository contains no `LICENSE`, `COPYING`, or `NOTICE` file and the package manifest has no `license` field; it also sets `private: true`. The repository is publicly accessible, but a public repository alone does not establish redistribution rights. The code is preserved in the user's private repository as a source reference. Confirm permission with the upstream owner before redistributing or deploying a derivative.

## Source notes

The upstream README's clone command uses a placeholder repository owner (`yourusername/v0_realtime_scribe`). The official repository identity was verified from GitHub and is `elevenlabs/captions.events`; the README itself was not changed. The original `example.env.local` has blank values and is preserved. No secrets were detected in the pinned tracked source during the import scan. The upstream migrations permit public reads of event and transcript rows; see the [catalog](CATALOG.md) and [setup note](DEPENDENCIES.md) before handling sensitive data.

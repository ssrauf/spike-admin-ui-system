# Snapcn free-registry dependencies

The exact dependency lists are preserved in each item manifest under `registry/items/`. The deduplicated package-name set across the 63 free scene entries and 3 shared UI entries is:

- `@paper-design/shaders-react`
- `@remotion/google-fonts`
- `class-variance-authority`
- `culori`
- `remotion`

These are recorded for a compatible Remotion project; they are not installed into the host MUI app. The registry `utils` dependency is the consuming shadcn project utility alias.

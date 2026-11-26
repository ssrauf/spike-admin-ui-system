# public/images

Static images served at `/images/...`. Each file here belongs to an **image slot** declared in code and documented
in [`docs/IMAGE_SPECIFICATIONS.md`](../../docs/IMAGE_SPECIFICATIONS.md) (also available as
[`image-specs.csv`](../../docs/image-specs.csv) for designers).

| Folder | Contents |
|---|---|
| `flags/` | Round language flags for the header language menu (SVG, 20 px display) |
| `<module>/` | Images for one module (for example `auth/`, `user-profile/`, `react-tables/`) |
| `shell/` | Header, sidebar and dropdown images (user avatar, notification avatars, empty cart) |

Files currently here are **samples**: crops of the reference screenshots or simple generated SVGs, included so
the screens look like the reference. To brand the UI:

1. Look up the slot in `docs/IMAGE_SPECIFICATIONS.md` for its purpose, display size, export size, format and
   transparency.
2. Overwrite the sample with your artwork at the same path, or save a new file at the slot's **save to** path
   and set `src` on its spec (`src/modules/<module>/images.ts` or `src/assets/shellImages.ts`).
3. Run `npm run docs:images` to refresh the checklist.

Slots without a file still render: `<ImageSlot>` draws a labelled placeholder at the exact size.

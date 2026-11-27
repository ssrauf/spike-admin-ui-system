# shadcn-docs-nuxt source catalog

This item preserves the **licensed documentation component library** that the supplied starter depends on. It does not copy or claim a license for the separate starter repository. The source remains isolated from the host React/MUI application.

## Preserved releases

- **Upstream Git snapshot:** [`upstream-source/`](./upstream-source/) is the complete tracked repository tree at tag `v1.2.2`, commit `7d15a3ce4aadfa71be51f989927d74367e2c1f97` (628 files).
- **Published npm release:** [`npm-release/unpacked/package/`](./npm-release/unpacked/package/) is the expanded `shadcn-docs-nuxt@1.2.2` package (241 files), and [`npm-release/shadcn-docs-nuxt-1.2.2.tgz`](./npm-release/shadcn-docs-nuxt-1.2.2.tgz) is the original registry tarball.
- The repository snapshot and the npm distribution are intentionally separate. The npm tarball's files match the pinned Git tree except for `package.json`, which is changed by the publish step. See [`ATTRIBUTION.md`](./ATTRIBUTION.md) for the exact integrity details.

## Component categories

The upstream directory layout is retained unchanged in both snapshots:

- **Nuxt Content / documentation and prose components:** `components/content/` — 64 Vue files. This includes Markdown prose renderers, code presentation, alerts, badges, callouts, cards, code and file trees, API fields, tabs, steps, page sections and related helpers.
- **Documentation-site layout:** `components/layout/` — 25 Vue files for navigation, search, sidebars, table of contents, page titles, breadcrumbs, footers and related layout parts.
- **shadcn-vue primitives:** `components/ui/` — 100 Vue component files and 22 TypeScript export barrels. These are kept as their upstream families and parts; they are not merged into the React host application.
- **Top-level theme and language components:** `components/DarkModeToggle.vue`, `LangSwitcher.vue`, `ThemeCustomizer.vue`, and `ThemePopover.vue`.
- **Open Graph image component:** `components/OgImage/ShadcnDocs.takumi.vue`.
- Remaining files such as the Nuxt module, app, composables, configuration, pages, types, styles and documentation are preserved in their original project locations.

## User-provided feature list crosswalk

The features described in the supplied item 10 attachment map to the source files below. Each source file remains separate under the original upstream directory.

- **Markdown / prose:** individual `Prose*.vue` components under `components/content/` (headings, paragraphs, links, lists, emphasis, blockquotes, tables, inline code and preformatted code).
- **Code blocks and code groups:** `ProsePre.vue`, `ProseCode.vue`, `ProseCodeInline.vue`, `CodeGroup.vue`, `CodeButton.vue`, `CodeCopy.vue`, and the separate code-tree files under `components/content/`.
- **Images and media:** `ProseImg.vue` and `ColorModeImage.vue`. The published package has no standalone component named `Embed.vue`; generic third-party embeds should not be assumed to be a distinct supplied component.
- **Mermaid diagrams:** `MermaidRenderer.vue`.
- **Docs components:** distinct files include `Alert.vue`, `Badge.vue`, `ButtonLink.vue`, `Callout.vue`, `Card.vue`, `CardGroup.vue`, `CodeGroup.vue`, `CodeTree.vue`, `Field.vue`, `FieldGroup.vue`, `FileTree.vue`, `SmartIcon.vue`, `Playground.vue`, `ReadMore.vue`, `Shortcut.vue`, `Stack.vue`, `Steps.vue`, and `Tabs.vue`. Package-manager code examples are provided by `PmInstall.vue`, `PmRun.vue`, and `PmX.vue`.
- **Page components:** `Accordion.vue`, `AccordionItem.vue`, `Collapsible.vue`, `Hero.vue`, `HeroAlt.vue`, `TeamCard.vue`, and `TeamCardGroup.vue`.
- **“New” label:** the published v1.2.2 component directory has no separate `New.vue`; this is a feature-label concept in the supplied list, not a standalone source file in this release.

The practical ecommerce and portfolio scenarios requested for the listed features are documented separately in [`USE_CASES.md`](./USE_CASES.md). Those examples are recommendations, not claims that the upstream project presents those as official demos.

## Starter repository status

The supplied setup URL points to [`ZTL-UwU/shadcn-docs-nuxt-starter`](https://github.com/ZTL-UwU/shadcn-docs-nuxt-starter). That repository has no declared license and its small starter project contains no component implementation; it depends on `shadcn-docs-nuxt@^1.2.2`. Its files are therefore not copied here. The MIT-licensed dependency containing the actual components is preserved instead. See [`ATTRIBUTION.md`](./ATTRIBUTION.md).

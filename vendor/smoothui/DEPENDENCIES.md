# SmoothUI dependency notes

This is a source reference only; no SmoothUI packages were installed in the host MUI app. The lists below are read from the preserved official registry JSON.

## NPM dependencies (12)

- `@base-ui/react`
- `@radix-ui/react-popover`
- `@radix-ui/react-tabs`
- `class-variance-authority`
- `cmdk`
- `input-otp`
- `lucide-react`
- `motion`
- `popmotion`
- `radix-ui`
- `react-use-measure`
- `usehooks-ts`

## Registry dependencies (16 unique endpoint URLs)

The CLI may fetch additional components, helper modules, data, or CSS token definitions. They are retained as exact registry artifacts where applicable. The `tokens.json` route is a CSS-only item and therefore has no `files[]` source file.

- [https://smoothui.dev/r/accordion.json](https://smoothui.dev/r/accordion.json) — `vendor/smoothui/registry/dependencies/accordion/registry.json`
- [https://smoothui.dev/r/ai-core.json](https://smoothui.dev/r/ai-core.json) — `vendor/smoothui/registry/dependencies/ai-core/registry.json`
- [https://smoothui.dev/r/avatar.json](https://smoothui.dev/r/avatar.json) — `vendor/smoothui/registry/dependencies/avatar/registry.json`
- [https://smoothui.dev/r/data.json](https://smoothui.dev/r/data.json) — `vendor/smoothui/registry/dependencies/data/registry.json`
- [https://smoothui.dev/r/field.json](https://smoothui.dev/r/field.json) — `vendor/smoothui/registry/dependencies/field/registry.json`
- [https://smoothui.dev/r/input.json](https://smoothui.dev/r/input.json) — `vendor/smoothui/registry/dependencies/input/registry.json`
- [https://smoothui.dev/r/lib.json](https://smoothui.dev/r/lib.json) — `vendor/smoothui/registry/dependencies/lib/registry.json`
- [https://smoothui.dev/r/morph-surface.json](https://smoothui.dev/r/morph-surface.json) — `vendor/smoothui/registry/dependencies/morph-surface/registry.json`
- [https://smoothui.dev/r/morph-toggle.json](https://smoothui.dev/r/morph-toggle.json) — `vendor/smoothui/registry/dependencies/morph-toggle/registry.json`
- [https://smoothui.dev/r/shared.json](https://smoothui.dev/r/shared.json) — `vendor/smoothui/registry/dependencies/shared/registry.json`
- [https://smoothui.dev/r/siri-orb.json](https://smoothui.dev/r/siri-orb.json) — `vendor/smoothui/registry/component/other/siri-orb/registry.json`
- [https://smoothui.dev/r/smooth-button.json](https://smoothui.dev/r/smooth-button.json) — `vendor/smoothui/registry/component/basic-ui/smooth-button/registry.json`
- [https://smoothui.dev/r/tabs.json](https://smoothui.dev/r/tabs.json) — `vendor/smoothui/registry/dependencies/tabs/registry.json`
- [https://smoothui.dev/r/toggle-group.json](https://smoothui.dev/r/toggle-group.json) — `vendor/smoothui/registry/dependencies/toggle-group/registry.json`
- [https://smoothui.dev/r/toggle.json](https://smoothui.dev/r/toggle.json) — `vendor/smoothui/registry/dependencies/toggle/registry.json`
- [https://smoothui.dev/r/tokens.json](https://smoothui.dev/r/tokens.json) — `vendor/smoothui/registry/dependencies/tokens/registry.json`

## Complete registry dependency closure

Fourteen additional official dependency endpoints were fetched recursively. Selected items such as `smooth-button` are reused from their component-category folder rather than duplicated. See [`REGISTRY_INDEX.json`](REGISTRY_INDEX.json) for exact names, target paths, and hashes.

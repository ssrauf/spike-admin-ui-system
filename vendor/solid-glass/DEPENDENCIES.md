# Solid Glass dependencies

The per-item `registryDependencies` and npm `dependencies` are preserved verbatim in `registry/items/*.json`.

## npm package names declared by the hosted Solid Glass registry

- `lucide-react`

## Registry dependencies

- `ask-card`
- `button`
- `composer`
- `context-ring`
- `diff-view`
- `dropdown-menu`
- `kbd`
- `panel`
- `popover`
- `status-glyph`
- `tag`
- `tool-steps`
- `turn-status`

The `button`, `dropdown-menu`, `popover`, and `kbd` items are shadcn/Base UI primitives. Their source reference files are kept under `base-nova/src/components/ui/`; the registry still declares those dependencies for compatible shadcn projects. The host MUI app does not receive these dependencies.

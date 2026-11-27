# Lina dependencies and compatibility

The raw registry manifests declare one primitive package per variant and `tw-animate-css` as a development dependency. The extracted source also expects a shadcn-style Tailwind project utility that is not part of either registry response.

| Variant | Registry-declared npm dependency | Registry-declared dev dependency |
|---|---|---|
| Radix | `@radix-ui/react-scroll-area` | `tw-animate-css` |
| Base UI | `@base-ui-components/react` | `tw-animate-css` |

Both source files import React, `cn` from `@/lib/utils`, and `useTouchPrimary` from `@/hooks/use-has-primary-touch`. The hook is included separately inside each variant folder at the exact manifest path. A consuming app must provide the `@/lib/utils` alias and compatible `cn` helper; it must not point one variant at the other variant's hook if keeping the packages independent.

The source uses Tailwind utility classes and shadcn theme tokens such as `background`, `muted`, and `border`, including dark-mode classes. The Radix source uses `animate-in`, `animate-out`, `fade-in-0`, and `fade-out-0`, which are why the manifests declare `tw-animate-css`. The components begin with a client directive and use browser input detection, `ResizeObserver`, and scroll events; use them within a client-capable React application.

The pinned Lina demo package uses React 19.1.0, but the registry manifests do not declare a React version range. Check the selected primitive's compatibility against the consuming app before installation. The registry commands are:

```bash
npx shadcn@latest add https://lina.sameer.sh/r/lina-radix.json
npx shadcn@latest add https://lina.sameer.sh/r/lina-base.json
```

Choose one primitive variant for a given component path. These files are preserved as source references only; no Lina or Tailwind dependencies have been added to the host MUI project.

# shadcn-animated dependency notes

This is a source archive, not an integration into the host application. No package dependencies were added to the root project. The exact declarations below are from the pinned upstream [`registry.ts`](./packages/ui/src/cli/registry.ts).

## Per-component declarations

- `accordion`: `@base-ui/react`, `class-variance-authority`, `clsx`, `motion`, `tailwind-merge`.
- `button`: `@base-ui/react`, `class-variance-authority`, `clsx`, `tailwind-merge`.
- `checkbox`: `@base-ui/react`, `clsx`, `lucide-react`, `motion`, `tailwind-merge`.
- `collapsible`: `@base-ui/react`, `clsx`, `lucide-react`, `motion`, `tailwind-merge`.
- `fab-menu`: `@base-ui/react`, `clsx`, `motion`, `tailwind-merge`; shadcn component dependency: `collapsible`.
- `hover-image`: `@base-ui/react`, `clsx`, `motion`, `tailwind-merge`; shadcn component dependency: `hover-card`.
- `icon-toggle`: `@base-ui/react`, `clsx`, `lucide-react`, `tailwind-merge`.
- `image-card`: `@base-ui/react`, `clsx`, `lucide-react`, `tailwind-merge`.
- `navigation-button`: `@base-ui/react`, `clsx`, `lucide-react`, `tailwind-merge`.
- `radio-group`: `@base-ui/react`, `clsx`, `lucide-react`, `motion`, `tailwind-merge`.
- `select`: `@base-ui/react`, `clsx`, `lucide-react`, `tailwind-merge`.
- `sheet`: `@base-ui/react`, `clsx`, `lucide-react`, `tailwind-merge`; shadcn registry dependency: `button`.
- `switch`: `@base-ui/react`, `class-variance-authority`, `clsx`, `tailwind-merge`.
- `tabs`: `@base-ui/react`, `class-variance-authority`, `clsx`, `motion`, `tailwind-merge`.

The package's shipped `dialog.tsx` and `hover-card.tsx` are preserved support sources, not separate animated registry items. `hover-card` is also declared as the shadcn component dependency for `hover-image`; `fab-menu` declares `collapsible`, and `sheet` declares the registry dependency `button`.

## Runtime and styling prerequisites

The upstream install guide requires Tailwind CSS and shadcn/ui; Motion is optional at package level, although selected components declare it. The CLI package requires Node.js `>=20.9.0` and peer React/ReactDOM 18 or 19. Individual npm dependencies are listed above in the registry declarations.

The host project is React 19 with MUI and does not include Tailwind CSS or Base UI. Therefore these components remain under `vendor/shadcn-animated/` and are not imported into the host app or exposed as working MUI pages. Use them in an appropriately configured Tailwind/shadcn project and install only the dependencies required by the chosen component.

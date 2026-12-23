# Contributing to lvcn

`lvcn-ui` is a React Native, Expo, TypeScript, and Tailwind CSS (NativeWind / Uniwind) component library.

## Before You Open a PR

Run the workspace checks before submitting changes:

```bash
pnpm install
pnpm build
pnpm check-types
pnpm lint
pnpm test
pnpm format
```

- `pnpm build` builds the CLI package (`packages/lvcn`) and the documentation app (`apps/v3`).
- `pnpm check-types` runs TypeScript typechecking across workspace packages that implement `check-types`.
- `pnpm lint` runs ESLint across workspace packages.
- `pnpm test` runs Vitest and Node test suites across workspace packages.
- `pnpm format` formats the codebase with Prettier (respecting `.prettierignore`).

## Monorepo Structure

- **`apps/v3`**: Next.js documentation site (Fumadocs) and static registry host (`apps/v3/public/r`).
- **`apps/preview`**: Expo Web app (`@lvcn/preview`) for live component, block, and customizer previews.
- **`packages/lvcn`**: The `lvcn-ui` CLI, preset codec, `design-system/`, canonical `registry-src/`, and build scripts.
- **`packages/templates`**: Base Expo project templates for NativeWind and Uniwind (SDK 54 and 57).
- **`skills/lvcn`**: Agent skill reference docs synced with the CLI and design system.

## Component & Styling Conventions

- **Accessible Primitives**: Leverage `@rn-primitives` for accessibility and cross-platform consistency.
- **Theme Variables**: Use semantic design tokens (`bg-background`, `text-foreground`, `border-border`) so components adapt cleanly across engines and presets.
- **Engine Portability**: Ensure Tailwind class strings work cleanly across both **NativeWind** and **Uniwind**.
- **Dark Mode**: Support light and dark modes with Tailwind's `dark:` modifier.
- **Imports**: Keep internal imports clean using `@/components/ui/` or `@/lib/`.
- **Registry Compilation**: Whenever you change `design-system/` or `registry-src/`, regenerate and verify the registry:

  ```bash
  pnpm --filter lvcn-ui registry:build
  pnpm --filter lvcn-ui registry:check
  pnpm --filter lvcn-ui registry:validate
  ```

## Local Development & CLI Testing

```bash
pnpm dev
```

To test local CLI changes against a scratch folder:

1. Build the CLI:
   ```bash
   pnpm --filter lvcn-ui build
   ```
2. Run against the local registry:
   ```bash
   LVCN_REGISTRY_URL=/absolute/path/to/apps/v3/public/r node packages/lvcn/dist/index.js init
   LVCN_REGISTRY_URL=/absolute/path/to/apps/v3/public/r node packages/lvcn/dist/index.js add button
   ```
3. Run tests:
   ```bash
   pnpm --filter lvcn-ui test
   ```

## Registry Structure

Compiled registry definitions live under `apps/v3/public/r` (and `apps/v3/public/r/beta` for prereleases):

```text
apps/v3/public/r/
  registry.json                                  # Canonical v3 root index
  styles/index.json                              # Active style list
  styles/<engine>/<style>/<component>.json       # Component items (plus index.json)
  blocks/index.json                              # Block list
  blocks/<style>/<block>.json                    # Styled block items
  icons/<engine>/<iconLibrary>/semantic-icon.json
```

- `<engine>` is `nativewind` or `uniwind`.
- Active `<style>` values are `nova`, `vega`, `maia`, `lyra`, `mira`, `luma`, `sera`, and `rhea` (`default` and `new-york` are legacy aliases mapped via `aliases.json`).

## Publishing Releases (Maintainers Only)

Use the workspace scripts in `packages/lvcn`:

```bash
pnpm --filter lvcn-ui version:beta
pnpm --filter lvcn-ui build
pnpm --filter lvcn-ui release:beta
```

For manual dist-tag management, use the published package name `lvcn-ui`:

```bash
npm dist-tag add lvcn-ui@<version> beta
```

## Pull Requests

- Open or comment on an issue on [IndeLabsUI/lvcn-ui](https://github.com/IndeLabsUI/lvcn-ui) before starting large changes.
- Create a feature branch from `main`.
- Include component source, preview updates, docs, and regenerated registry JSON together when applicable.

## About

Tailwind CSS components for React Native and Expo. Copy, paste, done.

- Website: [lvcn.vercel.app](https://lvcn.vercel.app)
- Repository: [github.com/IndeLabsUI/lvcn-ui](https://github.com/IndeLabsUI/lvcn-ui)

# lvcn-ui

> **Beta (`0.2.0-beta.0`):** The `@beta` channel is under active development and resolves from `https://lvcn.vercel.app/r/beta` by default. APIs and `@expo/ui` wrappers may change.

`lvcn-ui` is the CLI for **lvcn** — accessible, customizable UI components for **Expo & React Native**, built for Tailwind-based styling systems (**NativeWind** and **Uniwind**), with an optional native **`@expo/ui` beta base** (SwiftUI on iOS, Jetpack Compose on Android).

Inspired by [shadcn/ui](https://ui.shadcn.com): components are copied directly into your codebase, so you own the code and can customize everything.

**Requirements:** Node.js `>= 22.18.0`.

## Quick Start

You don't need to install anything globally — run it with your package manager's runner.

### Initialize a project

Sets up configuration (`lvcn.json`), theme tokens, font loading, portal host, and styling configs.

```sh
# Current beta release (uses r/beta and defaults to Expo SDK 58)
npx lvcn-ui@beta init

# pnpm
pnpm dlx lvcn-ui@beta init

# bun
bunx --bun lvcn-ui@beta init
```

Choose a specific Expo SDK template (`58` default, `57`, or legacy `54`), style engine (`nativewind` or `uniwind`), preset, or primitive base:

```sh
# Expo SDK 58 + Uniwind + @expo/ui beta base (requires Expo SDK 56+)
npx lvcn-ui@beta init --engine uniwind --expo-version 58 --base expo-ui

# Legacy Expo SDK 54 (rn-primitives only; @expo/ui requires SDK 56+)
npx lvcn-ui@beta init --expo-version 54

# Apply a shareable preset code, named preset, or style during init
npx lvcn-ui@beta init --preset nova
```

### Add components & blocks

```sh
# Single component
npx lvcn-ui@beta add button

# Multiple components
npx lvcn-ui@beta add input select checkbox

# Install the native @expo/ui variant (Expo SDK 56+, beta)
# Components without a native variant automatically fall back to rn-primitives.
npx lvcn-ui@beta add switch slider picker --base expo-ui

# Add a pre-composed block
npx lvcn-ui@beta add dashboard-01 login-04 stats-01
```

Running `add` with no arguments opens an interactive multi-select of all available components.

The beta `@expo/ui` base currently includes `LvcnExpoHost` (`expo-ui-host`) plus **9** universal wrappers: `bottom-sheet`, `button`, `checkbox`, `collapsible`, `list`, `picker`, `slider`, `switch`, and `text-input`.

### Run from GitHub source

Because this package lives under `packages/lvcn` in a monorepo, clone and build it to test unreleased commits:

```sh
git clone https://github.com/balakowshik31/ui.git
cd ui
pnpm install
pnpm --filter lvcn-ui build
node packages/lvcn/dist/index.js init
```

## Commands

- **`init`** — scaffolds or configures an Expo + NativeWind or Uniwind project (`lvcn.json`, theme tokens, metro/tailwind config, global CSS, portal host, fonts).
  - Flags: `-c, --cwd`, `-n, --name`, `-y, --yes`, `-f, --force`, `-p, --package-manager`, `--preset`, `--engine <nativewind|uniwind>`, `--base <rn-primitives|expo-ui>`, `--expo-version <54|57|58>`, `--channel <stable|beta>`.
- **`add [components...]`** — resolves components and dependencies in parallel waves from the registry, checks `minExpoSdk` compatibility, rewrites import aliases, installs dependencies (via `expo install` for Expo projects), and writes files into your project.
  - Flags: `-y, --yes`, `-o, --overwrite`, `-c, --cwd`, `-p, --package-manager`, `--base <rn-primitives|expo-ui>`, `--channel <stable|beta>`.
- **`preset`** — inspects the current project preset code and tokens (read-only; `present` kept as a hidden alias).
- **`apply <preset>`** — applies a shareable preset code, named preset, or style to your project (supports `--only theme,colors,font,icons,radius`, `--channel`, `--package-manager`).

## Expo SDK Support

Defined in `packages/lvcn/design-system/expo-sdks.json`:

| Expo SDK | Status | React Native | React | `@expo/ui` base |
| --- | --- | --- | --- | --- |
| **58** (default) | Current | `0.88.1` | `19.3.0` | Yes (`~58.2.1`) |
| **57** | Previous | `0.86.0` | `19.2.3` | Yes (`~57.0.4`) |
| **54** | Legacy | `0.81.5` | `19.1.0` | No (requires SDK `56+`) |

## Configuration & Channels

- Stable releases resolve from `https://lvcn.vercel.app/r`.
- Beta prereleases (`*-beta.*`, published under `@beta`) automatically resolve from `https://lvcn.vercel.app/r/beta`.
- Generated `phosphor` semantic icons use deep subpath imports (`phosphor-react-native/src/icons/<Glyph>`) to keep app bundles small and avoid Metro `EMFILE` limits.
- Override the registry base (HTTPS URL or local folder for development) with `LVCN_REGISTRY_URL`:

```sh
LVCN_REGISTRY_URL=https://your-registry/r npx lvcn-ui@beta add button
```

- Project config (`lvcn.json`) supports optional `"base": "rn-primitives" | "expo-ui"` and `"expoVersion": "54" | "57" | "58"` fields (schema: `https://lvcn.vercel.app/schema.json`).

## Publishing

GitHub Actions (`.github/workflows/publish-cli.yml`) verifies and publishes `lvcn-ui` to npm with `--provenance --ignore-scripts` when non-doc, non-test changes under `packages/lvcn/**` are pushed to `main` or a `lvcn-ui@*` / `v*` tag is pushed. Prerelease versions publish under `--tag beta`; stable versions publish under `--tag latest`. Configure either an `NPM_TOKEN` repository secret or npm OIDC Trusted Publishing.

## Links

- Documentation: https://lvcn.vercel.app
- Repository: https://github.com/balakowshik31/ui

## License

MIT

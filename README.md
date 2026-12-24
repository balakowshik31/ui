# lvcn

Accessible, customizable UI components for **Expo and React Native**, built for **NativeWind** and **Uniwind** (Tailwind CSS) — with an optional native **`@expo/ui` beta base** (SwiftUI on iOS, Jetpack Compose on Android).

Inspired by [shadcn/ui](https://ui.shadcn.com), `lvcn` (`lvcn-ui`) copies component source straight into your repository so you own the code, styling, motion, and design tokens with zero black-box lock-in.

![Version](https://img.shields.io/badge/lvcn--ui-0.2.0--beta.0-blue)
![Expo SDK](https://img.shields.io/badge/Expo%20SDK-58%20%7C%2057%20%7C%2054-000020)
![Node](https://img.shields.io/badge/Node.js-%E2%89%A522.18.0-339933)
![License](https://img.shields.io/badge/License-MIT-green)

> **Beta (`0.2.0-beta.0`):** The `@beta` channel uses `https://lvcn.vercel.app/r/beta` and defaults to **Expo SDK 58**. APIs and `@expo/ui` wrappers are under active development.

---

## Highlights

| Area | What ships today |
| --- | --- |
| **Style engines** | **NativeWind** and **Uniwind** across iOS, Android, and Web |
| **Expo SDKs** | **58** (default), **57**, and legacy **54** starter templates |
| **Native base (beta)** | Optional `--base expo-ui` (`LvcnExpoHost` + 9 universal wrappers) with automatic fallback to `rn-primitives` |
| **Design system** | **8** styles, **9** base colors, **26** themes, **28** Google Fonts (**29** heading options incl. `inherit`), **6** radii, **7** icon libraries |
| **Catalog** | **42** documented components, **10** ready-to-use blocks, **55** live preview renderers |
| **Performance** | Deep subpath imports for `phosphor-react-native` (`src/icons/*`) and `tabler` icons; parallel wave-based CLI fetching |
| **Docs & tooling** | Next.js 16 + Fumadocs (`apps/v3`, **146** static routes), Expo Router web preview (`apps/preview`), automated CI & npm provenance publishing |

---

## Quick Start

### Initialize a project

```sh
# npx (beta channel, defaults to Expo SDK 58)
npx lvcn-ui@beta init

# pnpm
pnpm dlx lvcn-ui@beta init

# bun
bunx --bun lvcn-ui@beta init

# Expo SDK 58 + Uniwind + @expo/ui beta base (requires Expo SDK 56+)
npx lvcn-ui@beta init --engine uniwind --expo-version 58 --base expo-ui

# Legacy Expo SDK 54 (rn-primitives only)
npx lvcn-ui@beta init --expo-version 54
```

This creates `lvcn.json` and scaffolds project folders, theme tokens, font loading, portal host, and NativeWind/Uniwind configs.

### Add components & blocks

```sh
# Single component
npx lvcn-ui@beta add button

# Multiple components
npx lvcn-ui@beta add input select checkbox

# Native @expo/ui controls on Expo SDK 56+ (falls back to rn-primitives when unavailable)
npx lvcn-ui@beta add switch slider picker --base expo-ui

# Blocks (dashboards, auth, stats)
npx lvcn-ui@beta add dashboard-01 login-04 stats-01
```

### Inspect & apply presets

```sh
# Inspect the current project preset code and tokens (read-only)
npx lvcn-ui@beta preset

# Apply a shareable preset code, named preset, or style
npx lvcn-ui@beta apply <code-or-name>

# Update only specific dimensions
npx lvcn-ui@beta apply nova --only colors,font,radius
```

### Run from GitHub source

Because `lvcn-ui` lives in the `packages/lvcn` workspace subdirectory, run it from a local clone when testing unreleased commits:

```sh
git clone https://github.com/balakowshik31/ui.git
cd ui
pnpm install
pnpm --filter lvcn-ui build
node packages/lvcn/dist/index.js init
```

---

## CLI Reference

| Command | Purpose | Key flags |
| --- | --- | --- |
| `init` | Scaffold or configure an Expo + NativeWind/Uniwind project | `-c, --cwd`, `-n, --name`, `-y, --yes`, `-f, --force`, `-p, --package-manager`, `--preset`, `--engine <nativewind\|uniwind>`, `--base <rn-primitives\|expo-ui>`, `--expo-version <54\|57\|58>`, `--channel <stable\|beta>` |
| `add [components...]` | Resolve, check `minExpoSdk`, rewrite aliases, install deps, and write components/blocks | `-y, --yes`, `-o, --overwrite`, `-c, --cwd`, `-p, --package-manager`, `--base <rn-primitives\|expo-ui>`, `--channel <stable\|beta>` |
| `preset` | Read-only inspection of current preset code and tokens (`present` alias kept) | — |
| `apply <preset>` | Apply a shareable code, named preset, or style | `--only`, `--channel`, `--package-manager` |

Override the registry URL (HTTPS endpoint or local directory) with `LVCN_REGISTRY_URL`:

```sh
LVCN_REGISTRY_URL=https://your-registry/r npx lvcn-ui@beta add button
```

---

## Expo SDK & `@expo/ui` Compatibility

Source of truth: [`packages/lvcn/design-system/expo-sdks.json`](packages/lvcn/design-system/expo-sdks.json)

| Expo SDK | Status | React Native | React | `@expo/ui` base |
| --- | --- | --- | --- | --- |
| **58** (default) | Current | `0.88.1` | `19.3.0` | Yes (`~58.2.1`) |
| **57** | Previous | `0.86.0` | `19.2.3` | Yes (`~57.0.4`) |
| **54** | Legacy | `0.81.5` | `19.1.0` | No (requires SDK `56+`) |

### Optional `@expo/ui` beta base

Pass `--base expo-ui` (or set `"base": "expo-ui"` in `lvcn.json`) on Expo SDK `56+` to install `LvcnExpoHost` (`expo-ui-host`) plus **9** universal wrappers:

`bottom-sheet` · `button` · `checkbox` · `collapsible` · `list` · `picker` · `slider` · `switch` · `text-input`

Components without an `@expo/ui` variant automatically fall back to `rn-primitives`.

---

## Design System Catalog

- **Styles (8):** `nova`, `vega`, `maia`, `lyra`, `mira`, `luma`, `sera`, `rhea`
- **Base colors (9):** `neutral`, `stone`, `zinc`, `gray`, `mauve`, `olive`, `mist`, `taupe`, `slate`
- **Themes:** **26** semantic color palettes
- **Typography:** **28** Google Fonts (**29** heading choices including `inherit`)
- **Icon libraries (7):** `lucide`, `hugeicons`, `tabler`, `phosphor`, `remixicon`, `expo`, `heroicons`
  - `phosphor` emits deep `phosphor-react-native/src/icons/<Glyph>` imports (49 icons instead of the 3,024-file barrel), keeping Metro exports free of `EMFILE` errors and cutting the web chunk to ~`149 KB`.
- **Radius presets (6):** `default`, `none`, `small`, `medium`, `large`, `full`
- **Blocks (10):** `dashboard-01`, `dashboard-02`, `login-01`–`login-04`, `signup-01`–`signup-03`, `stats-01`
- **Registry channels:**
  - Stable: `https://lvcn.vercel.app/r` (**1,004** items, **5,324** dependency edges)
  - Beta: `https://lvcn.vercel.app/r/beta` (**1,024** items, **5,344** dependency edges)

---

## Architecture & Workspace Layout

Managed with **pnpm workspaces** (`9.0.0`) and **Turborepo**:

```text
.
├── .github/workflows/
│   ├── ci.yml                # Encoding, build, typecheck, lint, test, registry checks
│   └── publish-cli.yml       # Automated npm publish with --provenance
├── apps/
│   ├── v3/                   # Next.js 16 + Fumadocs docs (146 static routes) & public/r host
│   └── preview/              # Expo Router web preview (@lvcn/preview, 55 component renderers)
├── packages/
│   ├── lvcn/                 # lvcn-ui CLI (0.2.0-beta.0), design-system catalog, registry-src, scripts
│   └── templates/            # Expo starter templates (nativewind & uniwind × SDK 54, 57, 58)
├── skills/lvcn/              # Agent skill docs and rules synced with v3 CLI & registry
└── tests/apps/               # Standalone Expo fixture apps (outside default workspace install)
```

---

## Development & CI Verification

### Prerequisites

- [Node.js `>= 22.18.0`](https://nodejs.org/) (pinned in [`.nvmrc`](.nvmrc) — required for unflagged `.ts` type stripping and `node:module`'s `registerHooks`)
- [pnpm `9.0.0`](https://pnpm.io/) (`npm install -g pnpm@9.0.0`)

### Setup

```sh
git clone https://github.com/balakowshik31/ui.git
cd ui
pnpm install --frozen-lockfile
```

### Everyday commands

```sh
# Run dev servers across the workspace
pnpm dev

# Docs app only (Next.js 16 + Fumadocs)
pnpm --filter v3 dev

# Preview app only (Expo Web)
pnpm --filter @lvcn/preview dev

# Build CLI only
pnpm --filter lvcn-ui build
```

### Full CI suite (matches `.github/workflows/ci.yml`)

```sh
pnpm build
pnpm check-types
pnpm lint
pnpm test
pnpm --filter lvcn-ui design-system:check
pnpm --filter lvcn-ui registry:check
pnpm --filter lvcn-ui exec node scripts/validate-all-registry-channels.cjs
```

### Rebuilding generated artifacts

After editing `apps/preview/src/components/ui/*` (used as source for extra components like `sidebar`, `calendar`, and `motion`) or `packages/lvcn/scripts/generate-design-system.cjs`:

```sh
# Regenerate design system & extra component JSONs for both channels
pnpm --filter lvcn-ui exec env LVCN_REGISTRY_CHANNEL=stable node scripts/generate-design-system.cjs
pnpm --filter lvcn-ui exec env LVCN_REGISTRY_CHANNEL=beta node scripts/generate-design-system.cjs
pnpm --filter lvcn-ui exec env LVCN_REGISTRY_CHANNEL=stable node scripts/build-extra-components.cjs
pnpm --filter lvcn-ui exec env LVCN_REGISTRY_CHANNEL=beta node scripts/build-extra-components.cjs

# Or rebuild all channels + @expo/ui beta base
pnpm --filter lvcn-ui registry:build:all
```

> **Note:** Package test scripts in `apps/v3` and `apps/preview` pass `--experimental-strip-types` to `node --test` so `.test.mjs` files importing `.ts` modules run cleanly even on older Node `22.6+` releases.

---

## Automated Publishing

[`.github/workflows/publish-cli.yml`](.github/workflows/publish-cli.yml) builds, typechecks, tests, validates registries, and publishes `lvcn-ui` to npm with `--provenance --ignore-scripts` on:

- Pushes to `main` touching `packages/lvcn/**` (excluding `**/*.md` and `**/*.test.ts`) or `.github/workflows/publish-cli.yml`
- Tags matching `lvcn-ui@*` or `v*`
- Manual `workflow_dispatch` runs (with optional `dist_tag` override)

Prerelease versions (`*-*`) automatically publish under `--tag beta`; stable versions publish under `--tag latest`. Configure either an `NPM_TOKEN` repository secret or npm OIDC Trusted Publishing before releasing.

---

## Contributing

Please read our [Contributing Guide](CONTRIBUTING.md) and [Code of Conduct](CODE_OF_CONDUCT.md) before opening a pull request.

## Security

To report a vulnerability safely, see our [Security Policy](SECURITY.md).

## License

This project is licensed under the [MIT License](LICENSE).

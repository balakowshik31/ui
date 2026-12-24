# lvcn 🚀

`lvcn` (`lvcn-ui`) is a CLI and registry tool for building accessible, customizable user interfaces for **Expo and React Native** projects using **NativeWind** and **Uniwind** (Tailwind CSS).

Inspired by `shadcn/ui`, `lvcn-ui` copies component source directly into your codebase so you own the code, styling, and design tokens.

---

## Key Features

- **Expo & React Native First**: Tailwind CSS component library optimized for mobile touch interactions, portals, and cross-platform consistency across iOS, Android, and Web.
- **Full Source Ownership**: Components are written directly into your repository with no black-box runtime lock-in.
- **Dual Style Engines & Expo SDKs**: Built-in support for **NativeWind** and **Uniwind** across Expo SDK `58` (default), `57`, and legacy `54` templates.
- **Optional `@expo/ui` Base (beta)**: Native SwiftUI (iOS) / Jetpack Compose (Android) universal wrappers (`--base expo-ui`, Expo SDK `56+`) with automatic fallback to `rn-primitives`.
- **Design Presets & Themes**: 8 active styles (`nova`, `vega`, `maia`, `lyra`, `mira`, `luma`, `sera`, `rhea`), 26 color themes, 28 Google Fonts, 7 icon libraries, and 10 ready-to-use blocks.
- **Built-in CLI**: Initialize projects, add components/blocks, inspect or apply shareable preset codes, and manage design tokens.

---

## Using lvcn-ui

### 1. Initialization

```sh
# Using npx (beta channel, defaults to Expo SDK 58)
npx lvcn-ui@beta init

# Using pnpm
pnpm dlx lvcn-ui@beta init

# Using bun
bunx --bun lvcn-ui@beta init

# Opt into Expo SDK 58 + Uniwind + @expo/ui beta base
npx lvcn-ui@beta init --engine uniwind --expo-version 58 --base expo-ui
```

This creates a `lvcn.json` configuration file and bootstraps project folders, theme tokens, font loading, and styling configs.

### 2. Adding Components

```sh
# Add a single component
npx lvcn-ui@beta add button

# Add multiple components
npx lvcn-ui@beta add input select checkbox

# Use native @expo/ui controls on Expo SDK 56+ (falls back to rn-primitives when unavailable)
npx lvcn-ui@beta add switch slider picker --base expo-ui
```

### 3. Presets & Themes

```sh
# Inspect the current project preset code (read-only)
npx lvcn-ui@beta preset

# Apply a shareable preset code or named preset
npx lvcn-ui@beta apply <code-or-name>
```

---

## Monorepo Workspace Structure

Managed with **pnpm workspaces** and **Turborepo**:

- **[apps/v3](apps/v3)**: Next.js 16 + Fumadocs documentation site and static registry host (`apps/v3/public/r` and `apps/v3/public/r/beta`).
- **[apps/preview](apps/preview)**: Expo Web app (`@lvcn/preview`) powering live component, block, and customizer previews.
- **[packages/lvcn](packages/lvcn)**: The `lvcn-ui` CLI (`lvcn` and `lvcn-ui` bins, currently `0.2.0-beta.0`), preset codec, design-system catalog (`expo-sdks.json`), canonical `registry-src` (including `bases/expo-ui`), and build/validation scripts.
- **[packages/templates](packages/templates)**: Base Expo starter templates for `nativewind` and `uniwind` (SDK `54`, `57`, and `58`).
- **[skills/lvcn](skills/lvcn)**: Agent skill documentation and rules aligned with the `lvcn-ui` v3 CLI and registry.
- **[tests/apps](tests/apps)**: Standalone Expo fixture apps for manual/regression verification (outside the default workspace install).

---

## Development Setup

### Prerequisites

- [Node.js >= 22.13.0](https://nodejs.org/)
- [pnpm 9](https://pnpm.io/)

```sh
npm install -g pnpm@9
```

### Installation

```sh
git clone https://github.com/IndeLabsUI/lvcn-ui.git
cd lvcn-ui
pnpm install
```

### Common Commands

```sh
# Start all dev servers
pnpm dev

# Build CLI and docs app
pnpm build

# Run workspace typechecks
pnpm check-types

# Run tests
pnpm test

# Start the docs app
pnpm --filter v3 dev

# Build the CLI tool
pnpm --filter lvcn-ui build

# Run CLI unit tests
pnpm --filter lvcn-ui test

# Rebuild & validate the registry
pnpm --filter lvcn-ui registry:build
pnpm --filter lvcn-ui registry:check
pnpm --filter lvcn-ui registry:validate
```

---

## Contributing

Please read our [Contributing Guide](CONTRIBUTING.md) and [Code of Conduct](CODE_OF_CONDUCT.md) before opening a pull request.

## Security

To report a vulnerability safely, see our [Security Policy](SECURITY.md).

## License

This project is licensed under the [MIT License](LICENSE).

#!/usr/bin/env node

/**
 * build-expo-ui-base.cjs
 *
 * Compiles `packages/lvcn/registry-src/bases/expo-ui/` into the BETA registry's
 * `bases/expo-ui/` directory (`apps/v3/public/r/beta/bases/expo-ui/*.json`).
 *
 * Kept beta-only so the frozen stable channel (`apps/v3/public/r`) is never touched.
 */

const fs = require('fs-extra');
const path = require('path');
const registryChannel = require('./lib/registry-channel.cjs');

const SRC_ROOT = path.resolve(__dirname, '../registry-src/bases/expo-ui');
const LIB_DIR = path.join(SRC_ROOT, 'lib');
const UI_DIR = path.join(SRC_ROOT, 'components/ui');

const CHANNEL = registryChannel.resolveChannel();
if (CHANNEL !== 'beta') {
  console.log(`Skipping expo-ui base build on "${CHANNEL}" channel (beta-only).`);
  process.exit(0);
}

const DEST_DIR = path.join(registryChannel.registryRoot(), 'bases/expo-ui');
fs.emptyDirSync(DEST_DIR);

const items = [];

// Lib wrapper: expo-ui-host
const hostPath = path.join(LIB_DIR, 'expo-ui-host.tsx');
if (fs.existsSync(hostPath)) {
  const hostItem = {
    name: 'expo-ui-host',
    type: 'registry:lib',
    base: 'expo-ui',
    minExpoSdk: 56,
    recommendedExpoUi: '~58.2.1',
    platforms: ['ios', 'android', 'web'],
    dependencies: ['@expo/ui'],
    registryDependencies: [],
    files: [
      {
        path: 'lib/expo-ui-host.tsx',
        target: 'lib/expo-ui-host.tsx',
        type: 'registry:lib',
        content: fs.readFileSync(hostPath, 'utf8'),
      },
    ],
  };
  fs.writeJsonSync(path.join(DEST_DIR, 'expo-ui-host.json'), hostItem, { spaces: 2 });
  items.push({ name: hostItem.name, type: hostItem.type, minExpoSdk: hostItem.minExpoSdk });
}

// Universal @expo/ui components
for (const entry of fs.readdirSync(UI_DIR).sort()) {
  if (!entry.endsWith('.tsx')) continue;
  const name = path.basename(entry, '.tsx');
  const content = fs.readFileSync(path.join(UI_DIR, entry), 'utf8');
  const item = {
    name,
    type: 'registry:ui',
    base: 'expo-ui',
    minExpoSdk: 56,
    recommendedExpoUi: '~58.2.1',
    platforms: ['ios', 'android', 'web'],
    dependencies: ['@expo/ui'],
    registryDependencies: ['expo-ui-host'],
    files: [
      {
        path: `components/ui/${entry}`,
        target: `components/ui/${entry}`,
        type: 'registry:ui',
        content,
      },
    ],
  };
  fs.writeJsonSync(path.join(DEST_DIR, `${name}.json`), item, { spaces: 2 });
  items.push({ name: item.name, type: item.type, minExpoSdk: item.minExpoSdk });
}

fs.writeJsonSync(
  path.join(DEST_DIR, 'index.json'),
  {
    base: 'expo-ui',
    channel: 'beta',
    minExpoSdk: 56,
    recommendedExpoUi: '~58.2.1',
    items,
  },
  { spaces: 2 }
);

console.log(`✔ Built ${items.length} @expo/ui beta base item(s) -> ${path.relative(registryChannel.LVCN_ROOT, DEST_DIR)}`);

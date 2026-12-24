#!/usr/bin/env node

/**
 * build-all-channels.cjs
 *
 * Compiles the lvcn registry into BOTH target channels:
 * 1. Stable ('latest') channel: apps/v3/public/r
 * 2. Beta channel: apps/v3/public/r/beta
 */

const { spawnSync } = require('child_process');
const path = require('path');

const PKG_DIR = path.resolve(__dirname, '..');

function run(script, env = {}) {
  const result = spawnSync(process.execPath, [path.join('scripts', script)], {
    cwd: PKG_DIR,
    stdio: 'inherit',
    env: { ...process.env, ...env },
  });
  if (result.status !== 0) {
    process.exit(result.status || 1);
  }
}

console.log('=== 1/3 Generating Design System Tokens & Presets (stable + beta) ===');
run('generate-design-system.cjs', { LVCN_REGISTRY_CHANNEL: 'stable' });
run('generate-design-system.cjs', { LVCN_REGISTRY_CHANNEL: 'beta' });

console.log('\n=== 2/3 Building Stable Channel (apps/v3/public/r) ===');
run('build-registry.cjs', { LVCN_REGISTRY_CHANNEL: 'stable' });

console.log('\n=== 3/4 Building Beta Channel (apps/v3/public/r/beta) ===');
run('build-registry.cjs', { LVCN_REGISTRY_CHANNEL: 'beta' });

console.log('\n=== 4/4 Building Beta @expo/ui Base Layer (apps/v3/public/r/beta/bases/expo-ui) ===');
run('build-expo-ui-base.cjs', { LVCN_REGISTRY_CHANNEL: 'beta' });

console.log('\n✔ Successfully built registry across both stable and beta channels!\n');

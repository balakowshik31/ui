import {
  normalizePreset,
  type PresetConfig,
  type PresetField,
} from '../preset/index.js'

export type LvcnConfigNormalization = {
  config: Record<string, any> & PresetConfig
  warnings: string[]
  changed: boolean
}

function stableStringify(value: unknown): string {
  if (value === null || typeof value !== 'object') {
    return JSON.stringify(value)
  }
  if (Array.isArray(value)) {
    return `[${value.map(stableStringify).join(',')}]`
  }
  const entries = Object.entries(value as Record<string, unknown>).sort(([a], [b]) =>
    a.localeCompare(b)
  )
  return `{${entries.map(([k, v]) => `${JSON.stringify(k)}:${stableStringify(v)}`).join(',')}}`
}

export function normalizeLvcnConfig(input: unknown): LvcnConfigNormalization {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new TypeError('lvcn.json must contain a JSON object.')
  }
  const record = input as Record<string, any>
  const tailwindObj =
    record.tailwind && typeof record.tailwind === 'object' && !Array.isArray(record.tailwind)
      ? record.tailwind
      : {}
  const candidate: Partial<Record<PresetField, unknown>> = {
    style: record.style,
    baseColor: record.baseColor ?? tailwindObj.baseColor,
    theme: record.theme,
    chartColor: record.chartColor,
    font: record.font,
    fontHeading: record.fontHeading,
    iconLibrary: record.iconLibrary,
    radius: record.radius,
    menuAccent: record.menuAccent,
    menuColor: record.menuColor,
  }
  const normalization = normalizePreset(candidate)
  const warnings = [...normalization.warnings]
  let base: 'rn-primitives' | 'expo-ui' | undefined
  if (record.base !== undefined) {
    if (record.base === 'rn-primitives' || record.base === 'expo-ui') {
      base = record.base
    } else {
      warnings.push(
        `Unknown base "${String(record.base)}" — falling back to "rn-primitives".`
      )
      base = 'rn-primitives'
    }
  }
  const config = {
    ...record,
    ...normalization.config,
    ...(base ? { base } : {}),
    tailwind: {
      ...tailwindObj,
      baseColor: normalization.config.baseColor,
    },
  } as Record<string, any> & PresetConfig
  return {
    config,
    warnings,
    changed: stableStringify(config) !== stableStringify(record),
  }
}

import { Command } from "commander"
import path from "path"
import fs from "fs-extra"
import pc from "picocolors"

import {
  decodePreset,
  encodePreset,
  FONT_FAMILIES,
  ICON_PACKAGES,
  RADIUS_VALUES,
  resolveEffectiveRadius,
} from "../preset/index.js"
import { normalizeLvcnConfig } from "../utils/normalize-config.js"

function getDlxRunner(cwd: string): string {
  if (fs.existsSync(path.join(cwd, "bun.lockb")) || fs.existsSync(path.join(cwd, "bun.lock"))) return "bunx --bun"
  if (fs.existsSync(path.join(cwd, "pnpm-lock.yaml"))) return "pnpm dlx"
  if (fs.existsSync(path.join(cwd, "yarn.lock"))) return "yarn dlx"
  return "npx"
}

export function createPresetCommand(name: string, description: string): Command {
  return new Command()
    .name(name)
    .description(description)
    .option(
      "-c, --cwd <cwd>",
      "the working directory. defaults to the current directory.",
      process.cwd()
    )
    .option("--json", "output as JSON", false)
    .action((opts) => {
      const cwd = path.resolve(opts.cwd)
      const lvcnPath = path.join(cwd, "lvcn.json")

      if (!fs.existsSync(lvcnPath)) {
        console.error(pc.red("No lvcn.json found. Run 'init' first."))
        process.exit(1)
      }

      let rawConfig: unknown
      try {
        rawConfig = fs.readJsonSync(lvcnPath)
      } catch (err) {
        console.error(
          pc.red(`Failed to parse lvcn.json: ${err instanceof Error ? err.message : String(err)}`)
        )
        process.exit(1)
      }

      let normalizedConfig
      try {
        normalizedConfig = normalizeLvcnConfig(rawConfig).config
      } catch (err) {
        console.error(pc.red(err instanceof Error ? err.message : String(err)))
        process.exit(1)
      }

      const code = encodePreset({
        style: normalizedConfig.style,
        baseColor: normalizedConfig.baseColor,
        theme: normalizedConfig.theme,
        chartColor: normalizedConfig.chartColor,
        font: normalizedConfig.font,
        fontHeading: normalizedConfig.fontHeading,
        iconLibrary: normalizedConfig.iconLibrary,
        radius: normalizedConfig.radius,
        menuAccent: normalizedConfig.menuAccent,
        menuColor: normalizedConfig.menuColor,
      })
      const decoded = decodePreset(code)
      if (!decoded) {
        console.error(pc.red(`Failed to decode generated preset code "${code}".`))
        process.exit(1)
      }

      const effectiveRadius = resolveEffectiveRadius(decoded)
      const dlx = getDlxRunner(cwd)

      if (opts.json) {
        console.log(
          JSON.stringify(
            {
              code,
              values: decoded,
              effectiveRadius,
              effectiveRadiusValue: RADIUS_VALUES[effectiveRadius],
            },
            null,
            2
          )
        )
        return
      }

      console.log()
      console.log(`  ${pc.bold("Current preset:")} ${pc.cyan(code)}`)
      console.log()
      console.log(`  ${pc.dim("style:")}        ${decoded.style}`)
      console.log(`  ${pc.dim("baseColor:")}    ${decoded.baseColor}`)
      console.log(`  ${pc.dim("theme:")}        ${decoded.theme}`)
      console.log(`  ${pc.dim("chartColor:")}   ${decoded.chartColor}`)
      console.log(`  ${pc.dim("font:")}         ${decoded.font} (${FONT_FAMILIES[decoded.font]})`)
      console.log(
        `  ${pc.dim("fontHeading:")}  ${decoded.fontHeading}${
          decoded.fontHeading === "inherit"
            ? ""
            : ` (${FONT_FAMILIES[decoded.fontHeading]})`
        }`
      )
      console.log(`  ${pc.dim("iconLibrary:")} ${decoded.iconLibrary} (${ICON_PACKAGES[decoded.iconLibrary]})`)
      console.log(
        `  ${pc.dim("radius:")}       ${decoded.radius} (${RADIUS_VALUES[effectiveRadius]}${
          effectiveRadius !== decoded.radius ? `, effective: ${effectiveRadius}` : ""
        })`
      )
      console.log(`  ${pc.dim("menuAccent:")}   ${decoded.menuAccent}`)
      console.log(`  ${pc.dim("menuColor:")}    ${decoded.menuColor}`)
      console.log()
      console.log(`  ${pc.dim("Apply a new one:")} ${pc.green(`${dlx} lvcn-ui apply <code>`)}`)
      console.log()
    })
}

// Primary command (`preset`) plus legacy `present` alias for backwards compatibility.
export const preset = createPresetCommand(
  "preset",
  "show the current preset of your project (read-only)"
)
export const present = createPresetCommand(
  "present",
  "alias for 'preset' (show the current preset of your project)"
)

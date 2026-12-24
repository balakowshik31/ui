import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { mkdtemp, readFile, rm, writeFile } from "fs/promises"
import os from "os"
import path from "path"
import { execa } from "execa"
import { runAdd } from "./add"
import { normalizeLvcnConfig } from "../utils/normalize-config"
import expoSdks from "../../design-system/expo-sdks.json"

vi.mock("prompts", () => ({
  default: vi.fn(),
}))

vi.mock("execa", () => ({
  execa: vi.fn(),
}))

describe("Expo SDK manifest and @expo/ui base layer", () => {
  let tempCwd: string
  let originalEnvRegistryUrl: string | undefined

  beforeEach(async () => {
    originalEnvRegistryUrl = process.env.LVCN_REGISTRY_URL
    tempCwd = await mkdtemp(path.join(os.tmpdir(), "lvcn-test-expo-ui-"))
    process.env.LVCN_REGISTRY_URL = path.resolve(
      __dirname,
      "../../../../apps/v3/public/r/beta"
    )
    vi.mocked(execa).mockResolvedValue({} as any)
  })

  afterEach(async () => {
    if (originalEnvRegistryUrl === undefined) {
      delete process.env.LVCN_REGISTRY_URL
    } else {
      process.env.LVCN_REGISTRY_URL = originalEnvRegistryUrl
    }
    vi.clearAllMocks()
    await rm(tempCwd, { recursive: true, force: true })
  })

  it("declares SDK 58 as default and marks SDK 54 incompatible with @expo/ui", () => {
    expect(expoSdks.default).toBe("58")
    expect(expoSdks.supported["58"].expoUi).toBe(true)
    expect(expoSdks.supported["57"].expoUi).toBe(true)
    expect(expoSdks.supported["54"].expoUi).toBe(false)
  })

  it("normalizes optional base field and warns on unknown values", () => {
    const valid = normalizeLvcnConfig({ style: "nova", base: "expo-ui" })
    expect(valid.config.base).toBe("expo-ui")
    expect(valid.warnings).toEqual([])

    const invalid = normalizeLvcnConfig({ style: "nova", base: "mystery" })
    expect(invalid.config.base).toBe("rn-primitives")
    expect(invalid.warnings.some((w) => w.includes('Unknown base "mystery"'))).toBe(true)
  })

  it("rejects --base expo-ui on Expo SDK 54 projects", async () => {
    await writeFile(
      path.join(tempCwd, "package.json"),
      JSON.stringify({ name: "old-app", dependencies: { expo: "~54.0.35" } })
    )
    await writeFile(
      path.join(tempCwd, "lvcn.json"),
      JSON.stringify({
        style: "nova",
        styleEngine: "uniwind",
        tailwind: { css: "global.css", baseColor: "neutral" },
        aliases: { components: "@/components", utils: "@/lib/utils", ui: "@/components/ui" },
      })
    )

    await expect(
      runAdd({
        components: ["switch"],
        yes: true,
        overwrite: true,
        cwd: tempCwd,
        base: "expo-ui",
        channel: "beta",
      })
    ).rejects.toThrow(/requires Expo SDK 56/)
  })

  it("installs @expo/ui switch + expo-ui-host on SDK 58 and falls back to rn-primitives when missing", async () => {
    await writeFile(
      path.join(tempCwd, "package.json"),
      JSON.stringify({ name: "sdk58-app", dependencies: { expo: "~58.0.0" } })
    )
    await writeFile(
      path.join(tempCwd, "lvcn.json"),
      JSON.stringify({
        style: "nova",
        styleEngine: "uniwind",
        base: "expo-ui",
        tailwind: { css: "global.css", baseColor: "neutral" },
        aliases: { components: "@/components", utils: "@/lib/utils", ui: "@/components/ui" },
      })
    )

    await runAdd({
      components: ["switch", "badge"],
      yes: true,
      overwrite: true,
      cwd: tempCwd,
      channel: "beta",
    })

    const switchSrc = await readFile(path.join(tempCwd, "components/ui/switch.tsx"), "utf8")
    const hostSrc = await readFile(path.join(tempCwd, "lib/expo-ui-host.tsx"), "utf8")
    const badgeSrc = await readFile(path.join(tempCwd, "components/ui/badge.tsx"), "utf8")

    expect(switchSrc).toContain("@expo/ui")
    expect(hostSrc).toContain("LvcnExpoHost")
    expect(badgeSrc).not.toContain("@expo/ui")
  })
})

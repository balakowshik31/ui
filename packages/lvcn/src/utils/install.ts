import path from "path"
import fs from "fs-extra"

export type PackageManager = "npm" | "yarn" | "pnpm" | "bun"

/**
 * Detect whether the target project is an Expo project (so we can defer to
 * `expo install` for SDK-compatible native module versions).
 */
export function isExpoProject(cwd: string): boolean {
  try {
    const pkg = fs.readJsonSync(path.join(cwd, "package.json"))
    return Boolean(pkg?.dependencies?.expo || pkg?.devDependencies?.expo)
  } catch {
    return false
  }
}

/**
 * Build the dependency-install command. For Expo projects we invoke the local
 * `expo install` via the chosen package manager's runner; `expo install` pins
 * native modules to the SDK's bundled versions and installs everything else
 * normally. Non-Expo projects fall back to a plain package-manager install.
 */
export function getInstallCommand(
  packageManager: PackageManager,
  deps: string[],
  useExpo: boolean
): { cmd: string; args: string[] } {
  if (!useExpo) {
    return { cmd: packageManager, args: ["install", ...deps] }
  }
  switch (packageManager) {
    case "pnpm":
      return { cmd: "pnpm", args: ["exec", "expo", "install", ...deps] }
    case "yarn":
      return { cmd: "yarn", args: ["expo", "install", ...deps] }
    case "bun":
      return { cmd: "bunx", args: ["--bun", "expo", "install", ...deps] }
    default:
      return { cmd: "npx", args: ["expo", "install", ...deps] }
  }
}

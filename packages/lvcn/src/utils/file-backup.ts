import path from "path"
import fs from "fs-extra"

export type FileSnapshot = {
  path: string
  existed: boolean
  content: Buffer | null
}

/** Capture the current on-disk byte state of the given regular files. */
export function snapshotFiles(paths: string[]): FileSnapshot[] {
  const seen = new Set<string>()
  const snapshots: FileSnapshot[] = []

  for (const p of paths) {
    const resolved = path.resolve(p)
    if (seen.has(resolved)) continue
    seen.add(resolved)

    const existed = fs.existsSync(resolved)
    if (existed && !fs.statSync(resolved).isFile()) {
      continue
    }

    snapshots.push({
      path: resolved,
      existed,
      content: existed ? fs.readFileSync(resolved) : null,
    })
  }

  return snapshots
}

/**
 * Restore files to a previously captured snapshot. Files that existed are
 * rewritten byte-for-byte (safe for binary lockfiles like bun.lockb); files
 * that did not exist are removed if created after the snapshot.
 */
export function restoreFiles(snapshots: FileSnapshot[]): void {
  for (const snap of snapshots) {
    if (snap.existed && snap.content !== null) {
      fs.ensureDirSync(path.dirname(snap.path))
      fs.writeFileSync(snap.path, snap.content)
    } else if (!snap.existed && fs.existsSync(snap.path)) {
      fs.removeSync(snap.path)
    }
  }
}

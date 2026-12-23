"use client"

import * as React from "react"

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

const PM_KEY = "lvcn-pm"

const MANAGERS = [
  { value: "npm", label: "npm" },
  { value: "yarn", label: "yarn" },
  { value: "pnpm", label: "pnpm" },
  { value: "bun", label: "bun" },
] as const

const VALID_MANAGERS = new Set<string>(MANAGERS.map((m) => m.value))

const pmListeners = new Set<() => void>()
let memoryPM: string | null = null

function getStoredPM(): string {
  if (typeof window === "undefined") return "npm"
  if (memoryPM && VALID_MANAGERS.has(memoryPM)) return memoryPM
  try {
    const stored = localStorage.getItem(PM_KEY)
    return stored && VALID_MANAGERS.has(stored) ? stored : "npm"
  } catch {
    return "npm"
  }
}

function subscribePM(callback: () => void) {
  pmListeners.add(callback)
  function onStorage(e: StorageEvent) {
    if (e.key === PM_KEY) {
      memoryPM = e.newValue && VALID_MANAGERS.has(e.newValue) ? e.newValue : null
      callback()
    }
  }
  window.addEventListener("storage", onStorage)
  return () => {
    pmListeners.delete(callback)
    window.removeEventListener("storage", onStorage)
  }
}

export function PackageManagerTabs({
  children,
}: {
  children: React.ReactNode
}) {
  const pm = React.useSyncExternalStore(subscribePM, getStoredPM, () => "npm")

  const handleChange = React.useCallback((value: string) => {
    if (!VALID_MANAGERS.has(value)) return
    memoryPM = value
    try {
      localStorage.setItem(PM_KEY, value)
    } catch {}
    for (const listener of pmListeners) listener()
  }, [])

  return (
    <Tabs
      value={pm}
      onValueChange={handleChange}
      className="my-6 w-full"
    >
      <TabsList>
        {MANAGERS.map((m) => (
          <TabsTrigger key={m.value} value={m.value}>
            {m.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {children}
    </Tabs>
  )
}

export { TabsContent as PMTabContent }

"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { MenuIcon, XIcon, Plus, Star } from "lucide-react"
import * as React from "react"
import Image from "next/image"

import { siteConfig } from "@/lib/config"
import { cn } from "@/lib/utils"
import { BetaToggle } from "@/components/beta-toggle"
import { ModeSwitcher } from "@/components/mode-switcher"
import { buttonVariants } from "@/components/ui/button"

function GithubIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

function formatStars(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`
  }
  return count.toString()
}

function isNavItemActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/"
  if (href === "/docs") return pathname === "/docs"
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = React.useState(false)
  const [stars, setStars] = React.useState<number | null>(null)

  React.useEffect(() => {
    const controller = new AbortController()
    fetch("https://api.github.com/repos/IndeLabsUI/lvcn-ui", {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.stargazers_count === "number") {
          setStars(data.stargazers_count)
        }
      })
      .catch(() => {
        // Ignore rate-limit or network errors silently on the client.
      })
    return () => controller.abort()
  }, [])

  React.useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl supports-backdrop-filter:bg-background/60">
      <div className="container-wrapper px-4 md:px-6">
        <div className="flex h-(--header-height) items-center gap-4">
          <Link href="/" className="mr-2 flex items-center gap-2 font-semibold">
            <Image
              src="/logo.png"
              alt={`${siteConfig.name} logo`}
              width={24}
              height={24}
              priority
              className="rounded-md"
            />
            <span className="hidden sm:inline-block">{siteConfig.name}</span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
            {siteConfig.navItems.map((item) => {
              const isActive = isNavItemActive(pathname, item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground",
                    isActive
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="ml-auto flex items-center gap-1.5">
            <BetaToggle />

            <Link
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-border/80 bg-muted/40 px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-muted/70 hover:border-border transition-all active:scale-[0.98] group"
            >
              <div className="flex items-center gap-1.5">
                <GithubIcon className="size-3.5 text-muted-foreground group-hover:text-foreground transition-colors" />
                <span>GitHub</span>
              </div>
              {stars !== null && (
                <>
                  <div className="h-3 w-px bg-border/80" />
                  <div className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                    <Star className="size-3 fill-amber-400/80 text-amber-400 group-hover:fill-amber-400 transition-all" />
                    <span>{formatStars(stars)}</span>
                  </div>
                </>
              )}
            </Link>
            <ModeSwitcher />
            <button
              type="button"
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "md:hidden"
              )}
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              aria-controls="mobile-site-nav"
            >
              {open ? <XIcon className="size-4" /> : <MenuIcon className="size-4" />}
            </button>
            <Link
              href="/create"
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap text-xs font-semibold transition-all outline-none h-8 px-3.5 rounded-full text-white bg-gradient-to-r from-[#d946ef] to-[#f97316] hover:opacity-90 hover:shadow-md active:scale-[0.98] shadow-xs"
            >
              <Plus className="size-3.5" aria-hidden="true" />
              <span>Create</span>
            </Link>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-site-nav"
            aria-label="Mobile navigation"
            className="flex flex-col gap-1 py-3 md:hidden"
          >
            {siteConfig.navItems.map((item) => {
              const isActive = isNavItemActive(pathname, item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted",
                    isActive ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>
        )}
      </div>
    </header>
  )
}

import type { MetadataRoute } from "next"
import { siteConfig } from "@/lib/config"
import { source } from "@/lib/source"
import { blockCategories, blocksByCategory, categorySlug } from "@/lib/blocks"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/+$/, "")
  const seen = new Set<string>()
  const entries: MetadataRoute.Sitemap = []

  const add = (entry: MetadataRoute.Sitemap[number]) => {
    if (seen.has(entry.url)) return
    seen.add(entry.url)
    entries.push(entry)
  }

  add({ url: baseUrl, changeFrequency: "daily", priority: 1.0 })
  add({ url: `${baseUrl}/docs`, changeFrequency: "daily", priority: 0.9 })
  add({ url: `${baseUrl}/blocks`, changeFrequency: "weekly", priority: 0.9 })
  add({ url: `${baseUrl}/create`, changeFrequency: "weekly", priority: 0.7 })

  for (const page of source.getPages()) {
    add({
      url: `${baseUrl}${page.url}`,
      changeFrequency: "weekly",
      priority: page.url === "/docs/components" ? 0.9 : 0.8,
    })
  }

  const activeCategories = blockCategories.filter(
    (category) => blocksByCategory(category).length > 0
  )
  for (const category of activeCategories) {
    add({
      url: `${baseUrl}/blocks/${categorySlug(category)}`,
      changeFrequency: "weekly",
      priority: 0.8,
    })
  }

  return entries
}

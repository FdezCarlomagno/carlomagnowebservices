import type { MetadataRoute } from "next"
import { site } from "@/lib/content"

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: `${site.url}/`, es: `${site.url}/es` }
  const lastModified = new Date("2026-12-13")

  return [
    { url: `${site.url}/`, lastModified, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: `${site.url}/es`, lastModified, changeFrequency: "monthly", priority: 0.9, alternates: { languages } },
  ]
}

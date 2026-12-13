import { defineRouting } from "next-intl/routing"

export const routing = defineRouting({
  locales: ["en", "es"],
  defaultLocale: "en",
  localePrefix: "as-needed",
  // Always serve English on "/" unless the visitor picks Spanish.
  // Search engines get both versions through hreflang.
  localeDetection: false,
})

export type Locale = (typeof routing.locales)[number]

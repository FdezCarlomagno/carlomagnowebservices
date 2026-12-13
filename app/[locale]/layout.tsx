import type { Metadata, Viewport } from "next"
import { Anybody, Geist } from "next/font/google"
import { notFound } from "next/navigation"
import { hasLocale, NextIntlClientProvider } from "next-intl"
import { setRequestLocale } from "next-intl/server"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { routing, type Locale } from "@/i18n/routing"
import { getContent, site } from "@/lib/content"
import { absoluteUrl, localePath, personJsonLd } from "@/lib/seo"
import SmoothScroll from "@/components/motion/SmoothScroll"
import "../globals.css"

const anybody = Anybody({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-anybody",
  display: "swap",
})

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
})

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export const viewport: Viewport = {
  themeColor: "#1a2036",
  colorScheme: "dark",
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params
  const locale = (hasLocale(routing.locales, raw) ? raw : routing.defaultLocale) as Locale
  const c = getContent(locale)
  const canonical = localePath(locale)

  return {
    metadataBase: new URL(site.url),
    title: c.meta.title,
    description: c.meta.description,
    applicationName: site.name,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    keywords: [
      site.fullName,
      site.name,
      "Valentin Carlomagno",
      "UI/UX Engineer",
      "Design Engineer",
      "React",
      "TypeScript",
      "Tandil",
      "diagnoVET",
    ],
    alternates: {
      canonical,
      languages: { en: "/", es: "/es", "x-default": "/" },
    },
    openGraph: {
      type: "profile",
      firstName: "Valentín",
      lastName: "Fernández Carlomagno",
      username: "FdezCarlomagno",
      url: canonical,
      siteName: site.name,
      title: c.meta.title,
      description: c.meta.description,
      locale: locale === "en" ? "en_US" : "es_AR",
      alternateLocale: locale === "en" ? ["es_AR"] : ["en_US"],
    },
    twitter: {
      card: "summary_large_image",
      title: c.meta.title,
      description: c.meta.description,
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : undefined,
    other: { "profile:url": absoluteUrl(canonical) },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)

  return (
    // suppressHydrationWarning: the inline script below adds `is-loading` before React hydrates.
    <html lang={locale} className={`${anybody.variable} ${geist.variable}`} suppressHydrationWarning>
      <body>
        <script
          // Turns the preloader on before the first paint. Without JavaScript it never shows.
          dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add("is-loading")` }}
        />
        <script
          type="application/ld+json"
          // JSON-LD must be inline; the content is our own static data.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(locale)) }}
        />
        <NextIntlClientProvider>
          <SmoothScroll />
          {children}
        </NextIntlClientProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}

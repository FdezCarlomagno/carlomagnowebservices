import { ImageResponse } from "next/og"
import { hasLocale } from "next-intl"
import { routing, type Locale } from "@/i18n/routing"
import { getContent } from "@/lib/content"

export const size = { width: 1200, height: 630 }
export const contentType = "image/png"
export const alt = "Valentín F. Carlomagno, UI/UX Engineer"

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params
  const locale = (hasLocale(routing.locales, raw) ? raw : "en") as Locale
  const c = getContent(locale)

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(180deg, #262b4a 0%, #1a2036 55%, #121729 100%)",
          color: "#ece7df",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#a49d96" }}>{c.hero.location}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 800, lineHeight: 0.95, letterSpacing: -3 }}>Valentín F.</div>
          <div style={{ fontSize: 112, fontWeight: 800, lineHeight: 0.95, letterSpacing: -3 }}>Carlomagno</div>
          <div style={{ display: "flex", marginTop: 32, fontSize: 40, color: "#e8a797" }}>UI/UX Engineer at diagnoVET</div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#a49d96" }}>carlomagnowebservices.vercel.app</div>
      </div>
    ),
    size,
  )
}

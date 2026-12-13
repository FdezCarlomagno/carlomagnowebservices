import { setRequestLocale } from "next-intl/server"
import type { Locale } from "@/i18n/routing"
import { getContent } from "@/lib/content"
import SceneMount from "@/components/three/SceneMount"
import Preloader from "@/components/motion/Preloader"
import KeepPlace from "@/components/motion/KeepPlace"
import Nav from "@/components/sections/Nav"
import Hero from "@/components/sections/Hero"
import About from "@/components/sections/About"
import Now from "@/components/sections/Now"
import Journey from "@/components/sections/Journey"
import Work from "@/components/sections/Work"
import Practice from "@/components/sections/Practice"
import Studio from "@/components/sections/Studio"
import Contact from "@/components/sections/Contact"

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale }
  setRequestLocale(locale)
  const c = getContent(locale)

  return (
    <>
      <Preloader copy={c.loader} />
      <SceneMount />
      <Nav c={c} locale={locale} />
      <Hero c={c} locale={locale} />
      <main id="main">
        <About c={c} />
        <Now c={c} />
        <Journey c={c} />
        <Work c={c} />
        <Practice c={c} />
        <Studio c={c} />
      </main>
      <Contact c={c} />
      <KeepPlace />
    </>
  )
}

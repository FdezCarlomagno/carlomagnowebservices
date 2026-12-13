import type { Locale } from "@/i18n/routing"
import { site, type Content } from "@/lib/content"
import HeroTitle from "@/components/motion/HeroTitle"
import LocalTime from "@/components/motion/LocalTime"
import Nav from "./Nav"

export default function Hero({ c, locale }: { c: Content; locale: Locale }) {
  return (
    <header id="top" className="relative z-10 flex min-h-[100svh] flex-col">
      <Nav c={c} locale={locale} />

      <div className="shell flex flex-1 flex-col justify-between pb-10 pt-[6vh] md:pb-14 md:pt-[10vh]">
        <HeroTitle name={["Valentín F.", "Carlomagno"]} role={c.hero.role} />

        <div className="mt-[34vh] grid grid-cols-12 gap-x-6 gap-y-8 md:mt-16">
          <div className="col-span-12 md:col-span-6 lg:col-span-5">
            <p className="max-w-[44ch] text-[1.15rem] leading-relaxed text-paper/90">{c.hero.line}</p>
            <p className="mt-5 flex flex-wrap gap-x-4 text-[0.95rem] text-granite">
              <span>{c.hero.location}</span>
              <LocalTime timeZone={site.timeZone} locale={locale} label={c.hero.localTime} />
            </p>
          </div>
          <p className="col-span-12 max-w-[34ch] self-end text-sm leading-relaxed text-granite md:col-span-4 md:col-start-9 md:justify-self-end">
            {c.hero.rockCaption}
          </p>
        </div>
      </div>
    </header>
  )
}

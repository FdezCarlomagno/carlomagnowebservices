import type { Locale } from "@/i18n/routing"
import { site, type Content } from "@/lib/content"
import HeroTitle from "@/components/motion/HeroTitle"
import LocalTime from "@/components/motion/LocalTime"
import IntroGate from "@/components/motion/IntroGate"
import SocialLinks from "./SocialLinks"
import Nav from "./Nav"

export default function Hero({ c, locale }: { c: Content; locale: Locale }) {
  return (
    <header id="top" className="relative z-10 flex min-h-[100svh] flex-col">
      <IntroGate />
      <Nav c={c} locale={locale} />

      <div className="shell flex flex-1 flex-col justify-between pb-10 pt-[calc(6vh+4.5rem)] md:pb-14 md:pt-[calc(8vh+5rem)]">
        <HeroTitle name={["Valentín F.", "Carlomagno"]} role={c.hero.role} />

        <div className="mt-[34vh] grid grid-cols-12 gap-x-6 gap-y-8 md:mt-16">
          <div className="col-span-12 md:col-span-8 lg:col-span-5">
            <p className="max-w-[44ch] text-[1.15rem] leading-relaxed text-paper/90">{c.hero.line}</p>
            <div className="mt-7">
              <SocialLinks c={c} />
            </div>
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

import type { Locale } from "@/i18n/routing"
import Link from "next/link"
import NavBar from "@/components/motion/NavBar"
import type { Content } from "@/lib/content"

export default function Nav({ c, locale }: { c: Content; locale: Locale }) {
  const other: Locale = locale === "en" ? "es" : "en"

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:text-night"
      >
        {c.nav.skip}
      </a>
      <NavBar>
      <nav aria-label="Primary" className="shell flex items-center justify-between py-4 md:py-5">
        <a href="#top" className="font-display text-lg font-bold [font-variation-settings:'wdth'_120]">
          VFC
          <span className="sr-only"> · Valentín F. Carlomagno</span>
        </a>
        <ul className="flex items-center gap-6 text-[0.95rem] md:gap-9">
          <li className="hidden sm:block">
            <a href="#work" className="link-underline">
              {c.nav.work}
            </a>
          </li>
          <li className="hidden sm:block">
            <a href="#journey" className="link-underline">
              {c.nav.journey}
            </a>
          </li>
          <li>
            <a href="#contact" className="link-underline">
              {c.nav.contact}
            </a>
          </li>
          <li>
            {/* Client-side navigation (prefetched): no full reload, and the reader keeps their place. */}
            <Link
              href={other === "en" ? "/" : "/es"}
              scroll={false}
              hrefLang={other}
              lang={other}
              className="rounded-full border rule px-3 py-1 text-sm text-granite transition-colors hover:border-paper hover:text-paper"
            >
              {c.nav.switchTo}
              <span className="sr-only">, {c.nav.switchLabel}</span>
            </Link>
          </li>
        </ul>
      </nav>
      </NavBar>
    </>
  )
}

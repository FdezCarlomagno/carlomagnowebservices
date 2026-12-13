"use client"

import { useRef } from "react"
import { gsap, useGSAP } from "@/lib/gsap"

/** A line draws itself down the timeline and lights each milestone as it passes. */
export default function JourneyLine({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".journey-progress",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 62%", end: "bottom 55%", scrub: 0.5 },
          },
        )
        gsap.utils.toArray<HTMLElement>(".milestone", root.current).forEach((item) => {
          gsap.fromTo(
            item,
            { opacity: 0.3 },
            {
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: item,
                start: "top 66%",
                end: "top 52%",
                scrub: true,
                toggleClass: { targets: item, className: "is-lit" },
              },
            },
          )
        })
      })
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.utils.toArray<HTMLElement>(".milestone", root.current).forEach((item) => item.classList.add("is-lit"))
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <div ref={root} className="relative">
      <div aria-hidden className="absolute bottom-3 left-[0.4375rem] top-3 w-px bg-line">
        <div className="journey-progress h-full w-full origin-top bg-feldspar" />
      </div>
      {children}
    </div>
  )
}

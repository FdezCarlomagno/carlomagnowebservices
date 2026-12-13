"use client"

import { useRef } from "react"
import { gsap, useGSAP } from "@/lib/gsap"

/**
 * On wide screens the section pins and its panels slide sideways with the scroll.
 * On small screens, or with reduced motion, the panels simply stack.
 */
export default function HorizontalTrack({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current
        const wrap = root.current
        if (!el || !wrap) return
        const distance = () => el.scrollWidth - wrap.clientWidth
        gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "center center",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <div ref={root} className="overflow-hidden lg:overflow-visible">
      <div
        ref={track}
        className="shell flex flex-col gap-16 lg:w-max lg:max-w-none lg:flex-row lg:gap-[6vw] lg:pr-[20vw] will-change-transform"
      >
        {children}
      </div>
    </div>
  )
}

"use client"

import { useRef } from "react"
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap"

/** A paragraph that lights up word by word as it scrolls through the viewport. */
export default function ScrubText({ children, className }: { children: string; className?: string }) {
  const root = useRef<HTMLParagraphElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion() || !root.current) return
      // Splitting into words keeps them readable for screen readers, so no aria rewrite is needed.
      const split = SplitText.create(root.current, { type: "words", aria: "none" })
      gsap.fromTo(
        split.words,
        { opacity: 0.16 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.08,
          scrollTrigger: { trigger: root.current, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
        },
      )
      return () => split.revert()
    },
    { scope: root },
  )

  return (
    <p ref={root} className={className}>
      {children}
    </p>
  )
}

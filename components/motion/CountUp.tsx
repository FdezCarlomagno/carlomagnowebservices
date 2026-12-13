"use client"

import { useRef } from "react"
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap"

export default function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const el = useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    if (prefersReducedMotion() || !el.current) return
    const counter = { value: 0 }
    gsap.to(counter, {
      value: to,
      duration: 1.8,
      ease: "power2.out",
      scrollTrigger: { trigger: el.current, start: "top 85%", once: true },
      onUpdate: () => {
        if (el.current) el.current.textContent = `${Math.round(counter.value)}${suffix}`
      },
    })
  })

  // The real number is in the markup for crawlers and for anyone without JavaScript.
  return (
    <span ref={el} className="tabular-nums">
      {to}
      {suffix}
    </span>
  )
}

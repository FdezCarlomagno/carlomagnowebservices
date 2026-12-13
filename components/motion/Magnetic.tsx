"use client"

import { useRef } from "react"
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap"

/** Pulls its child toward the cursor while hovered, then springs back. */
export default function Magnetic({ children, strength = 0.35 }: { children: React.ReactNode; strength?: number }) {
  const root = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el || prefersReducedMotion() || !window.matchMedia("(hover: hover)").matches) return
      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" })
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" })
      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect()
        xTo((e.clientX - (r.left + r.width / 2)) * strength)
        yTo((e.clientY - (r.top + r.height / 2)) * strength)
      }
      const onLeave = () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" })
      }
      el.addEventListener("pointermove", onMove)
      el.addEventListener("pointerleave", onLeave)
      return () => {
        el.removeEventListener("pointermove", onMove)
        el.removeEventListener("pointerleave", onLeave)
      }
    },
    { scope: root },
  )

  return (
    <span ref={root} className="inline-block will-change-transform">
      {children}
    </span>
  )
}

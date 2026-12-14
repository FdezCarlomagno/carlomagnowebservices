"use client"

import { useEffect } from "react"
import Lenis from "lenis"
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap"

/** One RAF for everything: Lenis is driven by GSAP's ticker and feeds ScrollTrigger. */
export default function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return

    const lenis = new Lenis({ duration: 1.1, anchors: { offset: -64 }, autoRaf: false })
    lenis.on("scroll", ScrollTrigger.update)

    // Scrolling stays locked while the preloader covers the page.
    const loading = document.documentElement.classList.contains("is-loading")
    const resume = () => lenis.start()
    if (loading) {
      lenis.stop()
      window.addEventListener("vfc:revealed", resume, { once: true })
    }

    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    // The screenshot viewer locks the page. Lenis listens to the wheel itself,
    // so overflow:hidden on its own does not hold the background still.
    const lock = () => lenis.stop()
    const unlock = () => {
      if (!document.documentElement.classList.contains("is-loading")) lenis.start()
    }
    window.addEventListener("vfc:scroll-lock", lock)
    window.addEventListener("vfc:scroll-unlock", unlock)

    return () => {
      window.removeEventListener("vfc:revealed", resume)
      window.removeEventListener("vfc:scroll-lock", lock)
      window.removeEventListener("vfc:scroll-unlock", unlock)
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])

  return null
}

"use client"

import dynamic from "next/dynamic"
import { useEffect, useRef, useState } from "react"
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap"
import { rig } from "./rig"
import type { Quality } from "./RockScene"

const RockScene = dynamic(() => import("./RockScene"), { ssr: false })

/**
 * Mounts the WebGL scene after the page is interactive (the H1 stays the LCP element),
 * drives it from scroll with GSAP, and stops rendering whenever it is out of view.
 */
export default function SceneMount() {
  const wrapper = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const [active, setActive] = useState(true)
  const [quality, setQuality] = useState<Quality>("high")
  // True only when remounting after a language switch (no fade-in then).
  const [instant] = useState(() => rig.landed)

  useEffect(() => {
    rig.reducedMotion = prefersReducedMotion()
    const lowEnd =
      window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4 || window.devicePixelRatio > 2.5
    setQuality(lowEnd ? "low" : "high")

    // After a language switch the scene code is already loaded: show it right away.
    if (rig.landed) {
      setReady(true)
      return
    }

    // three.js is ~900 KB and building the stone takes a moment, so it never competes with the
    // first paint: on capable devices it starts once the page has loaded and the main thread is idle;
    // on phones and low-end devices it waits for the first interaction, or a few seconds at most.
    let done = false
    const timers: number[] = []
    const events = ["pointerdown", "scroll", "keydown", "touchstart"] as const
    const start = () => {
      if (done) return
      done = true
      setReady(true)
      cleanup()
    }
    const whenIdle = () => {
      const w = window as Window & typeof globalThis
      if (typeof w.requestIdleCallback === "function") w.requestIdleCallback(start, { timeout: 1500 })
      else timers.push(w.setTimeout(start, 200))
    }
    const onLoad = () => (lowEnd ? timers.push(window.setTimeout(whenIdle, 3500)) : whenIdle())
    const cleanup = () => {
      timers.forEach((t) => window.clearTimeout(t))
      window.removeEventListener("load", onLoad)
      events.forEach((e) => window.removeEventListener(e, start))
    }

    if (lowEnd) events.forEach((e) => window.addEventListener(e, start, { once: true, passive: true }))
    if (document.readyState === "complete") onLoad()
    else window.addEventListener("load", onLoad, { once: true })
    return () => {
      done = true
      cleanup()
    }
  }, [])

  // Pointer: normalized position and horizontal velocity push the stone.
  useEffect(() => {
    let lastX = 0
    let lastT = performance.now()
    const onMove = (e: PointerEvent) => {
      const now = performance.now()
      const x = (e.clientX / window.innerWidth) * 2 - 1
      const dt = Math.max(now - lastT, 8) / 1000
      rig.pointerVX = rig.pointerVX * 0.5 + ((x - lastX) / dt) * 0.5
      rig.pointerX = x
      rig.pointerY = -((e.clientY / window.innerHeight) * 2 - 1)
      rig.pointerAt = now
      lastX = x
      lastT = now
    }
    // On touch screens there is no cursor: a tap pushes the stone away from the finger.
    const onTap = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return
      const x = (e.clientX / window.innerWidth) * 2 - 1
      rig.pointerX = x
      rig.pointerY = -((e.clientY / window.innerHeight) * 2 - 1)
      rig.pointerAt = performance.now()
      rig.kick += x < 0.3 ? -0.45 : 0.45
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerdown", onTap, { passive: true })
    return () => {
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerdown", onTap)
    }
  }, [])

  // Scroll choreography: the hill sinks away after the hero and comes back for the contact section.
  useEffect(() => {
    if (!ready || !wrapper.current) return
    const el = wrapper.current
    const apply = () => {
      const visible = rig.inContact ? rig.contact : 1 - rig.lift
      el.style.opacity = String(Math.max(0, Math.min(1, visible)))
      setActive(visible > 0.01)
    }

    const ctx = gsap.context(() => {
      gsap.to(rig, {
        lift: 1,
        ease: "none",
        onUpdate: apply,
        scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: true },
      })
      ScrollTrigger.create({
        trigger: "#contact",
        start: "top bottom",
        end: "top 25%",
        scrub: true,
        onUpdate: (self) => {
          // The hero framing is fully faded out by now, so switching framings is never visible.
          rig.inContact = self.progress > 0
          rig.contact = self.progress
          apply()
        },
        onLeaveBack: () => {
          rig.inContact = false
          rig.contact = 0
          apply()
        },
      })
    })
    apply()
    return () => ctx.revert()
  }, [ready])

  return (
    <div ref={wrapper} aria-hidden className="pointer-events-none fixed inset-0 z-0">
      {ready && (
        <div className={`h-full w-full ${instant ? "" : "animate-[scene-in_1.2s_ease-out_both]"}`}>
          <RockScene active={active} quality={quality} onDecline={() => setQuality("low")} />
        </div>
      )}
    </div>
  )
}

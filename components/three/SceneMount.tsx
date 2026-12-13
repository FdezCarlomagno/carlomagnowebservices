"use client"

import dynamic from "next/dynamic"
import { useEffect, useRef, useState } from "react"
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap"
import { rig } from "./rig"
import type { Quality } from "./RockScene"

const RockScene = dynamic(() => import("./RockScene"), { ssr: false })

/**
 * Mounts the WebGL scene as soon as the page hydrates (the preloader covers it while it builds),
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
    // The preloader covers the page until the stone and the grass have rendered,
    // so the scene starts right away instead of waiting for an idle moment.
    setReady(true)
  }, [])

  // Pointer: normalized position and horizontal velocity push the stone.
  useEffect(() => {
    let lastX = 0
    let lastT = performance.now()
    const track = (clientX: number, clientY: number) => {
      const now = performance.now()
      const x = (clientX / window.innerWidth) * 2 - 1
      const dt = Math.max(now - lastT, 8) / 1000
      rig.pointerVX = rig.pointerVX * 0.5 + ((x - lastX) / dt) * 0.5
      rig.pointerX = x
      rig.pointerY = -((clientY / window.innerHeight) * 2 - 1)
      rig.pointerAt = now
      lastX = x
      lastT = now
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") track(e.clientX, e.clientY)
    }

    // Touch: swiping across the screen pushes the stone the way the finger goes, and the grass
    // parts under it. The listeners are passive, so vertical scrolling is never blocked.
    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0]
      if (!t) return
      lastX = (t.clientX / window.innerWidth) * 2 - 1
      lastT = performance.now()
      rig.touchAt = lastT
      rig.pointerX = lastX
      rig.pointerY = -((t.clientY / window.innerHeight) * 2 - 1)
      rig.pointerAt = lastT
    }
    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0]
      if (!t) return
      track(t.clientX, t.clientY)
      rig.touchAt = performance.now()
    }
    // A tap knocks the stone away from the finger (the stone sits in the middle on phones).
    const onTap = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return
      const x = (e.clientX / window.innerWidth) * 2 - 1
      const center = window.innerWidth < 768 ? 0 : 0.4
      rig.kick += x < center ? -0.7 : 0.7
    }
    // Tilting the phone leans on the stone. Android reports this without asking; iOS needs a
    // permission prompt, which is not worth an interruption here, so there it simply stays at 0.
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null) return
      rig.tilt = Math.max(-1, Math.min(1, e.gamma / 35))
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerdown", onTap, { passive: true })
    window.addEventListener("touchstart", onTouchStart, { passive: true })
    window.addEventListener("touchmove", onTouchMove, { passive: true })
    window.addEventListener("deviceorientation", onTilt, { passive: true })
    return () => {
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerdown", onTap)
      window.removeEventListener("touchstart", onTouchStart)
      window.removeEventListener("touchmove", onTouchMove)
      window.removeEventListener("deviceorientation", onTilt)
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

    // The scene state outlives a language switch, so start from scratch and let the triggers
    // report where the page really is, both when scrolling and whenever the layout changes.
    rig.lift = 0
    rig.inContact = false
    rig.contact = 0

    const hero = (self: ScrollTrigger) => {
      rig.lift = self.progress
      apply()
    }
    // The hero framing is fully faded out by the contact section, so switching is never visible.
    const contact = (self: ScrollTrigger) => {
      rig.inContact = self.progress > 0
      rig.contact = self.progress
      apply()
    }
    const ctx = gsap.context(() => {
      ScrollTrigger.create({ trigger: "#top", start: "top top", end: "bottom top", onUpdate: hero, onRefresh: hero })
      ScrollTrigger.create({ trigger: "#contact", start: "top bottom", end: "top 25%", onUpdate: contact, onRefresh: contact })
    })
    apply()
    return () => ctx.revert()
  }, [ready])

  return (
    <div
      ref={wrapper}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0"
      // After a language switch, stay hidden until the triggers know the scroll position.
      style={instant ? { opacity: 0 } : undefined}
    >
      {ready && (
        <div className={`h-full w-full ${instant ? "" : "animate-[scene-in_1.2s_ease-out_both]"}`}>
          <RockScene active={active} quality={quality} onDecline={() => setQuality("low")} />
        </div>
      )}
    </div>
  )
}

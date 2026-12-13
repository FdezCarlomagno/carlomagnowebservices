"use client"

import { useEffect, useRef, useState } from "react"
import { gsap, prefersReducedMotion } from "@/lib/gsap"
import { rig } from "@/components/three/rig"
import type { Content } from "@/lib/content"

// The Movediza in profile: a dome resting on one small point, overhanging to the right.
const ROCK =
  "M120 175 C100 174 66 160 56 128 C46 96 68 52 112 44 C156 36 204 58 214 98 C222 128 196 156 156 168 C142 172 130 175 120 175 Z"
// The hill: a wide quadratic whose crest is exactly the stone's contact point (120, 175),
// fading into the night below so it has no visible edges.
const HILL = "M-400 230 Q120 120 640 230 L640 300 L-400 300 Z"

// Blades along the hill, placed deterministically so the server and client markup match.
const BLADES = Array.from({ length: 46 }, (_, i) => {
  const x = -14 + i * 6 + ((i * 7) % 3)
  const t = (x + 400) / 1040
  const y = 230 - 220 * t * (1 - t)
  const h = 9 + ((i * 37) % 11)
  const lean = ((i * 13) % 5) - 2
  return { x, y, h, lean, o: (i % 9) / 9 }
})

const MIN_MS = 1700
const MAX_MS = 10000

/**
 * Full-screen loader for the first paint of a visit. It waits for the 3D scene (canvas, stone and
 * grass rendered) so the page never appears with an empty background, then lifts away and hands
 * over to the hero entrance. Shown only while <html> has `is-loading`, which an inline script sets
 * before the first paint; without JavaScript it never appears.
 */
export default function Preloader({ copy }: { copy: Content["loader"] }) {
  const root = useRef<HTMLDivElement>(null)
  const counter = useRef<HTMLSpanElement>(null)
  const rock = useRef<SVGGElement>(null)
  const outline = useRef<SVGPathElement>(null)
  const fill = useRef<SVGPathElement>(null)
  const grass = useRef<SVGGElement>(null)
  const stage = useRef<HTMLSpanElement>(null)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const html = document.documentElement
    if (!html.classList.contains("is-loading")) {
      rig.revealed = true
      setDone(true)
      return
    }

    const reduced = prefersReducedMotion()
    const t0 = performance.now()
    const len = outline.current?.getTotalLength() ?? 600
    if (outline.current) outline.current.style.strokeDasharray = `${len}`

    // Without WebGL the scene never reports progress: just run the counter and move on.
    let webgl = true
    try {
      const c = document.createElement("canvas")
      webgl = !!(c.getContext("webgl2") || c.getContext("webgl"))
    } catch {
      webgl = false
    }

    const ctx = gsap.context(() => {
      if (!reduced && rock.current) {
        gsap.fromTo(
          rock.current,
          { rotation: -7 },
          { rotation: 7, duration: 1.1, ease: "sine.inOut", yoyo: true, repeat: -1, svgOrigin: "120 175" },
        )
      }
    }, root)

    let shown = 0
    let lastStage = -1
    let finishing = false

    const render = (p: number) => {
      if (counter.current) {
        counter.current.textContent = String(Math.round(p * 100)).padStart(3, "0")
        counter.current.style.setProperty("--wdth", String(62 + p * 63))
      }
      if (outline.current) outline.current.style.strokeDashoffset = String(len * (1 - Math.min(1, p * 1.15)))
      if (fill.current) fill.current.style.opacity = String(Math.max(0, (p - 0.55) / 0.45) * 0.9)
      grass.current?.style.setProperty("--p", String(p))
      const s = p < 0.5 ? 0 : p < 0.85 ? 1 : 2
      if (s !== lastStage && stage.current) {
        lastStage = s
        stage.current.textContent = copy.stages[s]
      }
    }

    const finish = () => {
      finishing = true
      gsap.ticker.remove(tick)
      const tl = gsap.timeline({ onComplete: () => setDone(true) })
      if (!reduced && rock.current) {
        gsap.killTweensOf(rock.current)
        tl.to(rock.current, { rotation: 0, duration: 0.7, ease: "elastic.out(1, 0.45)", svgOrigin: "120 175" })
      }
      tl.add(() => {
        // The page underneath starts its entrance as the curtain lifts.
        html.classList.remove("is-loading")
        window.scrollTo(0, 0)
        rig.revealed = true
        window.dispatchEvent(new Event("vfc:revealed"))
      }, reduced ? 0 : "+=0.05")
      if (reduced) tl.to(root.current, { opacity: 0, duration: 0.3 })
      else
        tl.to(root.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.05, ease: "expo.inOut" }, "<").to(
          root.current?.querySelector(".preloader-inner") ?? [],
          { yPercent: -18, duration: 1.05, ease: "expo.inOut" },
          "<",
        )
    }

    const tick = () => {
      const t = performance.now() - t0
      // Creeps up while the scene code downloads, then follows what the scene reports.
      const creep = 0.42 * (1 - Math.exp(-t / 900))
      let target = webgl ? Math.max(creep, rig.loaded >= 1 ? 1 : rig.loaded * 0.97) : Math.min(1, t / 1400)
      if (t > MAX_MS) target = 1
      shown += (target - shown) * 0.09
      if (target - shown < 0.002) shown = target
      render(shown)
      if (!finishing && shown >= 1 && t >= MIN_MS) finish()
    }

    render(0)
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      ctx.revert()
    }
  }, [copy.stages])

  if (done) return null

  return (
    <div
      ref={root}
      className="preloader fixed inset-0 z-[100] overflow-hidden bg-night text-paper"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      role="status"
      aria-label={copy.label}
    >
      <div className="preloader-inner shell relative flex h-full flex-col justify-between py-6 md:py-8">
        <div className="relative z-10 flex items-start justify-between text-sm text-granite">
          <span className="display text-base font-bold tracking-tight text-paper">VFC</span>
          <span>Tandil, Argentina</span>
        </div>

        <svg
          viewBox="-20 30 280 184"
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[44%] w-[min(84vw,30rem)] md:w-[min(56vw,46rem)] -translate-x-1/2 -translate-y-1/2 overflow-visible"
        >
          <defs>
            <linearGradient id="preloader-hill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2f2a3d" />
              <stop offset="1" stopColor="#2f2a3d" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={HILL} fill="url(#preloader-hill)" />
          <ellipse cx="124" cy="176" rx="34" ry="3.5" className="fill-black/40" />
          <g ref={grass} style={{ ["--p" as string]: 0 }}>
            {BLADES.map((b, i) => (
              <line
                key={i}
                x1={b.x}
                y1={b.y + 1}
                x2={b.x + b.lean}
                y2={b.y + 1 - b.h}
                strokeWidth="1.7"
                strokeLinecap="round"
                className="stroke-[#6c6280]"
                style={{
                  transformBox: "view-box",
                  transformOrigin: `${b.x}px ${b.y + 1}px`,
                  transform: `scaleY(clamp(0, calc(var(--p) * 1.6 - ${b.o * 0.6}), 1))`,
                }}
              />
            ))}
          </g>
          <g ref={rock}>
            <path ref={fill} d={ROCK} className="fill-[#8d8681]" style={{ opacity: 0 }} />
            <path
              ref={outline}
              d={ROCK}
              fill="none"
              strokeWidth="2"
              strokeLinejoin="round"
              className="stroke-feldspar"
            />
          </g>
        </svg>

        <div className="relative z-10 flex items-end justify-between gap-6">
          <span
            ref={counter}
            aria-hidden
            className="display block text-[clamp(5.5rem,24vw,17rem)] font-extrabold leading-[0.8] tabular-nums tracking-[-0.04em] [--wdth:62]"
          >
            000
          </span>
          <p className="mb-2 flex max-w-[16ch] items-center gap-2.5 text-right text-sm leading-snug text-paper/80 md:mb-4 md:max-w-none md:text-base">
            <span aria-hidden className="size-2 shrink-0 animate-pulse rounded-full bg-feldspar" />
            <span ref={stage}>{copy.stages[0]}</span>
          </p>
        </div>
      </div>
    </div>
  )
}

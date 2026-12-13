"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap"
import type { Project } from "@/lib/content"

/**
 * A plain list of names. Hovering stretches a name along the font's width axis and,
 * with a mouse, a screenshot of the project follows the cursor. Opening a row reveals
 * the screenshots, what it is, the stack and the links.
 * Screenshots are already webp. They skip the image optimizer: in dev that
 * request can hang, and the frame stays empty.
 */
export default function WorkList({
  projects,
  open,
  close,
  shot,
}: {
  projects: Project[]
  open: string
  close: string
  shot: string
}) {
  const root = useRef<HTMLOListElement>(null)
  const preview = useRef<HTMLDivElement>(null)
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [hoverIndex, setHoverIndex] = useState<number | null>(null)
  // Preview images mount on the first hover: nothing to download for touch or keyboard visitors.
  const [armed, setArmed] = useState(false)
  const follow = useRef<{ x: (v: number) => void; y: (v: number) => void } | null>(null)
  const { contextSafe } = useGSAP(
    () => {
      if (!preview.current) return
      follow.current = {
        x: gsap.quickTo(preview.current, "x", { duration: 0.6, ease: "power3.out" }),
        y: gsap.quickTo(preview.current, "y", { duration: 0.6, ease: "power3.out" }),
      }
    },
    { scope: root },
  )

  // The floating preview only makes sense with a precise pointer.
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return
    follow.current?.x(e.clientX + 24)
    follow.current?.y(e.clientY - 120)
  }
  const showPreview = (i: number | null) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return
    setArmed(true)
    setHoverIndex(i !== null && projects[i].images?.length && openIndex !== i ? i : null)
  }

  const toggle = contextSafe((index: number) => {
    const next = openIndex === index ? null : index
    const panels = gsap.utils.toArray<HTMLElement>(".work-panel", root.current)
    const instant = prefersReducedMotion()
    panels.forEach((panel, i) => {
      const shouldOpen = i === next
      const isOpen = i === openIndex
      if (shouldOpen === isOpen) return
      gsap.to(panel, {
        height: shouldOpen ? "auto" : 0,
        duration: instant ? 0 : shouldOpen ? 0.7 : 0.45,
        ease: shouldOpen ? "expo.out" : "power2.inOut",
      })
      gsap.to(panel.querySelector(".work-inner"), {
        y: shouldOpen ? 0 : -12,
        opacity: shouldOpen ? 1 : 0,
        duration: instant ? 0 : 0.5,
        delay: shouldOpen && !instant ? 0.1 : 0,
        ease: "power2.out",
      })
    })
    setOpenIndex(next)
    setHoverIndex(null)
  })

  return (
    <ol ref={root} className="border-t rule" onPointerMove={onMove} onPointerLeave={showPreview(null)}>
      <div
        ref={preview}
        aria-hidden
        className={`pointer-events-none fixed left-0 top-0 z-40 hidden aspect-[16/10] w-[22rem] overflow-hidden rounded-2xl shadow-2xl shadow-black/50 transition-[opacity,scale] duration-300 ease-[var(--ease-out-soft)] [@media(pointer:fine)]:block ${
          hoverIndex === null ? "scale-90 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        {projects.map((project, i) =>
          armed && project.images?.[0] ? (
            <Image
              key={project.name}
              src={project.images[0]}
              alt=""
              fill
              sizes="22rem"
              unoptimized
              loading="eager"
              className={`object-cover object-top transition-opacity duration-300 ${hoverIndex === i ? "opacity-100" : "opacity-0"}`}
            />
          ) : null,
        )}
      </div>
      {projects.map((project, i) => {
        const isOpen = openIndex === i
        const panelId = `project-${i}`
        return (
          <li key={project.name} className="border-b rule" onPointerEnter={showPreview(i)}>
            <h3 className="m-0">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className="group grid w-full cursor-pointer grid-cols-12 items-baseline gap-x-6 py-7 text-left md:py-9"
              >
                <span className="display col-span-12 text-[clamp(2rem,5.4vw,5rem)] font-bold leading-[0.95] [--wdth:88] transition-[--wdth,color] duration-500 ease-[var(--ease-out-soft)] group-hover:[--wdth:125] group-hover:text-feldspar group-focus-visible:[--wdth:125] md:col-span-7">
                  {project.name}
                </span>
                <span className="col-span-10 mt-2 font-sans text-base font-normal leading-snug tracking-normal text-granite md:col-span-4 md:mt-0">
                  {project.summary}
                </span>
                <span
                  aria-hidden
                  className="col-span-2 justify-self-end font-sans text-2xl font-light text-granite transition-transform duration-500 md:col-span-1"
                  style={{ transform: isOpen ? "rotate(45deg)" : "none" }}
                >
                  +
                </span>
                <span className="sr-only">{isOpen ? close : open}</span>
              </button>
            </h3>
            <div
              id={panelId}
              className="work-panel h-0 overflow-hidden"
              role="region"
              aria-label={project.name}
              inert={!isOpen}
            >
              <div className="work-inner grid grid-cols-12 gap-x-6 pb-10 opacity-0">
                {project.images?.length ? (
                  <ul className="col-span-12 mb-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible">
                    {project.images.map((src, n) => (
                      <li
                        key={src}
                        className="relative aspect-[16/10] w-[85%] shrink-0 snap-start overflow-hidden rounded-xl border rule md:w-auto"
                      >
                        <Image
                          src={src}
                          alt={`${project.name}, ${shot.toLowerCase()} ${n + 1}`}
                          fill
                          unoptimized
                          sizes="(min-width: 768px) 30vw, 85vw"
                          className="object-cover object-top"
                        />
                      </li>
                    ))}
                  </ul>
                ) : null}
                <p className="col-span-12 max-w-[60ch] text-lg text-paper/90 md:col-span-6 md:col-start-1">
                  {project.detail}
                </p>
                <div className="col-span-12 mt-6 flex flex-col gap-4 md:col-span-5 md:col-start-8 md:mt-0">
                  <ul className="flex flex-wrap gap-2" aria-label="Stack">
                    {project.stack.map((tech) => (
                      <li key={tech} className="rounded-full border rule px-3 py-1 text-sm text-granite">
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-x-6 gap-y-2">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline text-paper"
                      >
                        {link.label}
                        <span className="sr-only"> ({project.name})</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

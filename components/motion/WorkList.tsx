"use client"

import { useRef, useState } from "react"
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap"
import type { Project } from "@/lib/content"

/**
 * A plain list of names. Hovering stretches a name along the font's width axis,
 * and opening a row reveals what it is, the stack and the links.
 */
export default function WorkList({ projects, open, close }: { projects: Project[]; open: string; close: string }) {
  const root = useRef<HTMLOListElement>(null)
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const { contextSafe } = useGSAP({ scope: root })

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
  })

  return (
    <ol ref={root} className="border-t rule">
      {projects.map((project, i) => {
        const isOpen = openIndex === i
        const panelId = `project-${i}`
        return (
          <li key={project.name} className="border-b rule">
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

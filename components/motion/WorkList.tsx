"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap"
import type { Project } from "@/lib/content"

/**
 * A plain list of names. Hovering stretches a name along the font's width axis and,
 * with a mouse, a screenshot of the project follows the cursor. Opening a row reveals
 * the screenshots, what it is, the stack and the links. A screenshot opens full size.
 * Screenshots are already webp. They skip the image optimizer: in dev that
 * request can hang, and the frame stays empty.
 */
export default function WorkList({
  projects,
  open,
  close,
  shot,
  view,
  viewerClose,
  prev,
  next,
}: {
  projects: Project[]
  open: string
  close: string
  shot: string
  view: string
  viewerClose: string
  prev: string
  next: string
}) {
  const root = useRef<HTMLOListElement>(null)
  const preview = useRef<HTMLDivElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [hoverIndex, setHoverIndex] = useState<number | null>(null)
  const [viewer, setViewer] = useState<{ project: number; image: number } | null>(null)
  // Preview images mount on the first hover: nothing to download for touch or keyboard visitors.
  const [armed, setArmed] = useState(false)
  const follow = useRef<{ x: (v: number) => void; y: (v: number) => void } | null>(null)
  const swipe = useRef<{ x: number; y: number } | null>(null)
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

  const shots = viewer ? (projects[viewer.project]?.images ?? []) : []
  const shotSrc = viewer ? shots[viewer.image] : undefined
  const shotName = viewer ? projects[viewer.project]?.name : ""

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
    const nextIndex = openIndex === index ? null : index
    const panels = gsap.utils.toArray<HTMLElement>(".work-panel", root.current)
    const instant = prefersReducedMotion()
    panels.forEach((panel, i) => {
      const shouldOpen = i === nextIndex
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
    setOpenIndex(nextIndex)
    setHoverIndex(null)
    setViewer((current) => (current && current.project !== nextIndex ? null : current))
  })

  const openViewer = (project: number, image: number) => {
    setHoverIndex(null)
    setViewer({ project, image })
  }

  const step = (dir: -1 | 1) => {
    setViewer((current) => {
      if (!current) return current
      const total = projects[current.project]?.images?.length ?? 0
      const image = current.image + dir
      if (image < 0 || image >= total) return current
      return { ...current, image }
    })
  }

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (viewer && !dialog.open) {
      dialog.showModal()
      closeRef.current?.focus()
    } else if (!viewer && dialog.open) {
      dialog.close()
    }
  }, [viewer])

  const viewerOpen = viewer !== null
  useEffect(() => {
    if (!viewerOpen) return
    document.documentElement.classList.add("is-lightbox")
    window.dispatchEvent(new Event("vfc:scroll-lock"))
    return () => {
      document.documentElement.classList.remove("is-lightbox")
      window.dispatchEvent(new Event("vfc:scroll-unlock"))
    }
  }, [viewerOpen])

  const onViewerKey = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault()
      step(1)
    } else if (e.key === "ArrowLeft") {
      e.preventDefault()
      step(-1)
    }
  }

  const onSwipeDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return
    swipe.current = { x: e.clientX, y: e.clientY }
  }
  const onSwipeUp = (e: React.PointerEvent) => {
    if (!swipe.current) return
    const dx = e.clientX - swipe.current.x
    const dy = e.clientY - swipe.current.y
    swipe.current = null
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return
    step(dx < 0 ? 1 : -1)
  }

  const atStart = !viewer || viewer.image === 0
  const atEnd = !viewer || viewer.image >= shots.length - 1

  return (
    <>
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
                        <li key={src} className="w-[85%] shrink-0 snap-start md:w-auto">
                          <button
                            type="button"
                            onClick={() => openViewer(i, n)}
                            className="group/shot relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-xl border rule"
                          >
                            <Image
                              src={src}
                              alt={`${project.name}, ${shot.toLowerCase()} ${n + 1}`}
                              fill
                              unoptimized
                              sizes="(min-width: 768px) 30vw, 85vw"
                              className="object-cover object-top"
                            />
                            <span className="sr-only">{view}</span>
                            <span
                              aria-hidden
                              className="pointer-events-none absolute bottom-2.5 right-2.5 grid size-9 place-items-center rounded-full bg-night/75 text-paper [@media(pointer:fine)]:opacity-0 [@media(pointer:fine)]:transition-opacity [@media(pointer:fine)]:group-hover/shot:opacity-100 [@media(pointer:fine)]:group-focus-visible/shot:opacity-100"
                            >
                              <ExpandIcon />
                            </span>
                          </button>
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
      <dialog
        ref={dialogRef}
        className="shot-viewer"
        aria-labelledby="shot-viewer-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close()
        }}
        onClose={() => setViewer(null)}
        onKeyDown={onViewerKey}
      >
        {shotSrc ? (
          <div className="pointer-events-none flex max-h-full w-full flex-col items-center px-14 py-16 sm:px-20">
            <img
              src={shotSrc}
              alt={`${shotName}, ${shot.toLowerCase()} ${(viewer?.image ?? 0) + 1}`}
              width={1600}
              height={1000}
              draggable={false}
              onPointerDown={onSwipeDown}
              onPointerUp={onSwipeUp}
              className="pointer-events-auto max-h-[calc(100dvh-8.5rem)] w-auto max-w-full rounded-lg object-contain shadow-2xl shadow-black/40 select-none"
            />
            <p id="shot-viewer-title" className="mt-4 flex items-baseline gap-3 text-sm text-granite">
              <span className="text-paper">{shotName}</span>
              {shots.length > 1 ? (
                <span>
                  {(viewer?.image ?? 0) + 1} / {shots.length}
                </span>
              ) : null}
            </p>
          </div>
        ) : null}
        <button
          ref={closeRef}
          type="button"
          onClick={() => dialogRef.current?.close()}
          className="absolute top-4 right-4 grid size-11 cursor-pointer place-items-center rounded-full border rule bg-night/80 text-paper"
        >
          <span className="sr-only">{viewerClose}</span>
          <CloseIcon />
        </button>
        {shots.length > 1 ? (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={atStart}
              className="absolute top-1/2 left-3 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border rule bg-night/80 text-paper disabled:cursor-default disabled:opacity-30 sm:left-5"
            >
              <span className="sr-only">{prev}</span>
              <Chevron dir="left" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={atEnd}
              className="absolute top-1/2 right-3 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border rule bg-night/80 text-paper disabled:cursor-default disabled:opacity-30 sm:right-5"
            >
              <span className="sr-only">{next}</span>
              <Chevron dir="right" />
            </button>
          </>
        ) : null}
      </dialog>
    </>
  )
}

function ExpandIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6">
      <path strokeLinecap="round" d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6">
      <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6">
      <path strokeLinecap="round" strokeLinejoin="round" d={dir === "left" ? "m14 6-6 6 6 6" : "m10 6 6 6-6 6"} />
    </svg>
  )
}

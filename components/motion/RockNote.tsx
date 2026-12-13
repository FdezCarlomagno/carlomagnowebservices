"use client"

import { useEffect, useId, useRef, useState } from "react"
import type { RockNote as Note } from "@/lib/content"

/**
 * A map-style hotspot next to the stone. The question invites a click; the card answers what the
 * stone is and why it is here, and tells you how to push it (cursor or finger, whichever you have).
 */
export default function RockNote({ note }: { note: Note }) {
  const [open, setOpen] = useState(false)
  const [touch, setTouch] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const id = useId()

  useEffect(() => {
    setTouch(window.matchMedia("(pointer: coarse)").matches)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    const onDown = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener("pointerdown", onDown)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("pointerdown", onDown)
    }
  }, [open])

  return (
    <div ref={root} className="relative">
      <div
        id={id}
        role="region"
        aria-label={note.title}
        hidden={!open}
        className="absolute bottom-full right-0 mb-3 w-[min(22rem,calc(100vw-2.5rem))] origin-bottom-right animate-[note-in_0.35s_var(--ease-out-soft)_both] rounded-2xl border border-paper/15 bg-night/85 p-5 text-left shadow-2xl shadow-black/40 backdrop-blur-md"
      >
        <p className="display text-lg font-bold leading-tight [--wdth:110]">{note.title}</p>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-paper/85">{note.body}</p>
        <p className="mt-3 flex items-start gap-2 text-sm leading-snug text-feldspar">
          <span aria-hidden className="mt-[0.15em]">
            {touch ? "☝" : "↔"}
          </span>
          {touch ? note.hintTouch : note.hintPointer}
        </p>
      </div>

      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-paper/20 bg-night/40 py-2 pl-3 pr-4 text-sm text-paper backdrop-blur-sm transition-colors hover:border-paper/50 aria-expanded:border-feldspar"
      >
        <span aria-hidden className="relative flex size-2.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-feldspar opacity-60 group-aria-expanded:hidden" />
          <span className="relative inline-flex size-2.5 rounded-full bg-feldspar" />
        </span>
        {open ? note.close : note.button}
      </button>
    </div>
  )
}

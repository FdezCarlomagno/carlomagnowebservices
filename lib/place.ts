import { ScrollTrigger } from "@/lib/gsap"

/**
 * Keeps the reader's place across a language switch. The page remounts, and for a moment it is
 * shorter than before (the pinned section has not claimed its height yet), so a pixel offset is
 * lost. We remember which block was on screen and how far into it, and go back there.
 */
let pending: { index: number; ratio: number } | null = null

const blocks = () => Array.from(document.querySelectorAll<HTMLElement>("#top, #main > *, #contact"))

export function rememberPlace() {
  pending = null
  if (window.scrollY < 8) return
  const all = blocks()
  for (let index = all.length - 1; index >= 0; index--) {
    const { top, height } = all[index].getBoundingClientRect()
    if (top <= 0) {
      pending = { index, ratio: -top / Math.max(height, 1) }
      return
    }
  }
}

export function restorePlace() {
  const el = pending && blocks()[pending.index]
  if (!pending || !el) return
  ScrollTrigger.refresh()
  const top = el.getBoundingClientRect().top + window.scrollY + pending.ratio * el.offsetHeight
  window.scrollTo({ top, behavior: "instant" })
  ScrollTrigger.update()
  pending = null
}

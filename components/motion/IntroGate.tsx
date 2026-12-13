"use client"

import { useLayoutEffect } from "react"
import { intro } from "@/lib/intro"

/** Turns off the CSS entrance before the first paint when it already played in this visit. */
export default function IntroGate() {
  useLayoutEffect(() => {
    if (intro.played) {
      document.documentElement.classList.add("skip-intro")
      return
    }
    // Marked as played once it has actually run (a timer, so React's dev double-mount doesn't skip it).
    const id = window.setTimeout(() => (intro.played = true), 1500)
    return () => window.clearTimeout(id)
  }, [])
  return null
}

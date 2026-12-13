"use client"

import { useEffect } from "react"
import { restorePlace } from "@/lib/place"

/** Rendered last on the page, so it runs once every section has set up its own layout. */
export default function KeepPlace() {
  useEffect(() => {
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(restorePlace)
    })
    return () => cancelAnimationFrame(frame)
  }, [])
  return null
}

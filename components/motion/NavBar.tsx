"use client"

import { useEffect, useState } from "react"

/** Fixed navigation: transparent over the hero, a blurred bar once the page has scrolled. */
export default function NavBar({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])
  return (
    <div
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled ? "border-line bg-night/85 backdrop-blur-md" : "border-transparent"
      }`}
    >
      {children}
    </div>
  )
}

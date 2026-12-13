"use client"

import { useEffect, useState } from "react"

export default function LocalTime({ timeZone, locale, label }: { timeZone: string; locale: string; label: string }) {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat(locale === "es" ? "es-AR" : "en-US", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone,
    })
    const update = () => setTime(fmt.format(new Date()))
    update()
    const id = window.setInterval(update, 20_000)
    return () => window.clearInterval(id)
  }, [locale, timeZone])

  // Rendered empty on the server so the markup never mismatches during hydration.
  return (
    <span className="tabular-nums" suppressHydrationWarning>
      {time ? `${time} ${label}` : " "}
    </span>
  )
}

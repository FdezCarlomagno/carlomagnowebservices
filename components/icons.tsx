import type { SimpleIcon } from "simple-icons"

type IconProps = { className?: string }

/** A brand mark from simple-icons, drawn in the current text colour. */
export function BrandIcon({ icon, className = "size-6" }: { icon: SimpleIcon } & IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d={icon.path} />
    </svg>
  )
}

// simple-icons no longer ships LinkedIn's mark, so it's drawn here.
export function LinkedInIcon({ className = "size-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
}

export function MailIcon({ className = "size-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} {...stroke}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

export function DownloadIcon({ className = "size-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} {...stroke}>
      <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14" />
    </svg>
  )
}

/** Detail first: a magnifier over a spacing grid. */
export function DetailIcon({ className = "size-10" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={className} {...stroke}>
      <path d="M6 10h20M6 16h14M6 22h18" opacity=".45" />
      <circle cx="28" cy="26" r="9" />
      <path d="m34.5 32.5 7.5 7.5" />
      <path d="M24 26h8M28 22v8" opacity=".7" />
    </svg>
  )
}

/** Product thinking: a person and the outcome they're after. */
export function ProductIcon({ className = "size-10" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={className} {...stroke}>
      <circle cx="14" cy="15" r="5" />
      <path d="M5 34c1.5-6 5-9 9-9s7.5 3 9 9" />
      <circle cx="35" cy="24" r="8" />
      <circle cx="35" cy="24" r="3" />
      <path d="M22 20h5" strokeDasharray="1.5 3" />
    </svg>
  )
}

/** Idea to production: a sketch that becomes a shipped, merged branch. */
export function ShipIcon({ className = "size-10" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={className} {...stroke}>
      <path d="M8 36c4-2 4-8 8-10s5 2 9-2" strokeDasharray="2 3" />
      <circle cx="12" cy="12" r="3" />
      <circle cx="36" cy="12" r="3" />
      <circle cx="36" cy="36" r="3" />
      <path d="M12 15v6c0 4 3 6 7 6h10c4 0 7-2 7-6v-6M36 27v6" />
    </svg>
  )
}

/** Fallback mark for tools without a published logo. */
export function CheckIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} {...stroke}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.5 2.8 2.8L16 9.8" />
    </svg>
  )
}

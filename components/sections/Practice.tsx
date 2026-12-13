import {
  siAngular,
  siClaude,
  siFastapi,
  siFigma,
  siFirebase,
  siGooglecloud,
  siKotlin,
  siModelcontextprotocol,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPosthog,
  siPostgresql,
  siPython,
  siReact,
  siSpringboot,
  siStripe,
  siTailwindcss,
  siTypescript,
  type SimpleIcon,
} from "simple-icons"
import type { Content } from "@/lib/content"
import { BrandIcon, CheckIcon, DetailIcon, ProductIcon, ShipIcon } from "@/components/icons"

const LOGOS: Record<string, SimpleIcon> = {
  TypeScript: siTypescript,
  React: siReact,
  "Tailwind CSS": siTailwindcss,
  Python: siPython,
  FastAPI: siFastapi,
  Firebase: siFirebase,
  Stripe: siStripe,
  PostHog: siPosthog,
  Figma: siFigma,
  "Next.js": siNextdotjs,
  "Node.js": siNodedotjs,
  Java: siOpenjdk,
  "Spring Boot": siSpringboot,
  PostgreSQL: siPostgresql,
  "Google Cloud": siGooglecloud,
  Angular: siAngular,
  Kotlin: siKotlin,
}

const PRINCIPLE_ICONS = [DetailIcon, ProductIcon, ShipIcon]

/** Brand colour on hover, unless it's too dark to read on the night background. */
function hoverColor(icon?: SimpleIcon) {
  if (!icon) return undefined
  const n = parseInt(icon.hex, 16)
  const lum = (0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255
  return lum > 0.32 ? `#${icon.hex}` : undefined
}

function Tool({ name, small }: { name: string; small?: boolean }) {
  const icon = LOGOS[name]
  const color = hoverColor(icon)
  return (
    <li
      style={color ? ({ "--brand": color } as React.CSSProperties) : undefined}
      className={`group flex flex-col items-center justify-center gap-2.5 rounded-2xl border rule text-center transition-colors hover:border-paper/40 ${
        small ? "aspect-auto px-3 py-4" : "aspect-square p-3"
      }`}
    >
      <span className="text-paper/80 transition-colors group-hover:text-[var(--brand,var(--color-paper))]">
        {icon ? <BrandIcon icon={icon} className={small ? "size-6" : "size-8"} /> : <CheckIcon className={small ? "size-6" : "size-8"} />}
      </span>
      <span className={`leading-tight text-granite ${small ? "text-xs" : "text-sm"}`}>{name}</span>
    </li>
  )
}

export default function Practice({ c }: { c: Content }) {
  const p = c.practice
  const [native, english] = p.languages.split("|")
  return (
    <section id="practice" aria-labelledby="practice-heading" className="shell relative z-10 py-[14vh]">
      <h2 id="practice-heading" className="display text-[clamp(2.25rem,7vw,6.5rem)] [--wdth:100] sm:[--wdth:118]">
        {p.heading}
      </h2>

      <ol className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
        {p.principles.map((item, i) => {
          const Icon = PRINCIPLE_ICONS[i] ?? DetailIcon
          return (
            <li key={item.title} className="rounded-3xl border rule p-7 transition-colors hover:border-feldspar/60">
              <Icon className="size-14 text-feldspar" />
              <h3 className="display mt-8 text-[1.6rem] leading-tight [--wdth:110]">{item.title}</h3>
              <p className="mt-2 text-paper/75">{item.body}</p>
            </li>
          )
        })}
      </ol>

      <div className="mt-20 grid grid-cols-12 gap-x-6 gap-y-12">
        <div className="col-span-12 lg:col-span-7">
          <h3 className="text-sm text-granite">{p.dailyLabel}</h3>
          <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-5">
            {p.daily.map((name) => (
              <Tool key={name} name={name} />
            ))}
          </ul>
          <h3 className="mt-10 text-sm text-granite">{p.alsoLabel}</h3>
          <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-6">
            {p.also.map((name) => (
              <Tool key={name} name={name} small />
            ))}
          </ul>
        </div>

        <div className="col-span-12 flex flex-col gap-4 lg:col-span-4 lg:col-start-9">
          <div className="rounded-3xl border rule p-7">
            <div className="flex items-center gap-3 text-paper/85">
              <BrandIcon icon={siClaude} className="size-9 text-[#d97757]" />
              <span className="text-granite">+</span>
              <BrandIcon icon={siModelcontextprotocol} className="size-8" />
            </div>
            <h3 className="display mt-7 text-[1.6rem] leading-tight [--wdth:110]">{p.aiTitle}</h3>
            <p className="mt-2 text-paper/75">{p.aiBody}</p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {[native, english].map((lang) => (
              <li key={lang} className="rounded-full border rule px-4 py-2 text-sm text-paper/85">
                {lang}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

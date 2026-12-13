import { siGithub } from "simple-icons"
import { site, type Content } from "@/lib/content"
import { BrandIcon, DownloadIcon, LinkedInIcon, MailIcon } from "@/components/icons"
import Magnetic from "@/components/motion/Magnetic"

const round =
  "inline-flex size-12 items-center justify-center rounded-full border border-paper/25 text-paper transition-colors hover:border-paper hover:bg-paper hover:text-night"

/** Email, LinkedIn, GitHub and CV: the same four ways to reach me, in the hero and the footer. */
export default function SocialLinks({ c, size = "md" }: { c: Content; size?: "md" | "lg" }) {
  const lg = size === "lg"
  return (
    <ul className="flex flex-wrap items-center gap-3">
      <li>
        <Magnetic>
          <a
            href={`mailto:${site.email}`}
            className={`inline-flex items-center gap-2.5 rounded-full bg-feldspar font-medium text-night transition-colors hover:bg-paper ${
              lg ? "px-7 py-4 text-lg" : "h-12 px-5"
            }`}
          >
            <MailIcon />
            {c.contact.email}
          </a>
        </Magnetic>
      </li>
      <li>
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer me" aria-label="LinkedIn" title="LinkedIn" className={round}>
          <LinkedInIcon />
        </a>
      </li>
      <li>
        <a href={site.github} target="_blank" rel="noopener noreferrer me" aria-label="GitHub" title="GitHub" className={round}>
          <BrandIcon icon={siGithub} className="size-5" />
        </a>
      </li>
      <li>
        <a
          href={c.contact.cvHref}
          download
          className="inline-flex h-12 items-center gap-2 rounded-full border border-paper/25 px-4 text-paper transition-colors hover:border-paper hover:bg-paper hover:text-night"
        >
          <DownloadIcon />
          CV
          <span className="sr-only"> ({c.contact.cv})</span>
        </a>
      </li>
    </ul>
  )
}

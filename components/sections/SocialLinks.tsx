import { siGithub } from "simple-icons"
import { site, type Content } from "@/lib/content"
import { BrandIcon, DownloadIcon, LinkedInIcon, MailIcon } from "@/components/icons"
import Magnetic from "@/components/motion/Magnetic"

// 44px on phones (still a full touch target) so the four links share one row down to 360px.
const round =
  "inline-flex size-11 items-center justify-center rounded-full border border-paper/25 text-paper transition-colors hover:border-paper hover:bg-paper hover:text-night sm:size-12"

/** Email, LinkedIn, GitHub and CV: the same four ways to reach me, in the hero and the footer. */
export default function SocialLinks({ c, size = "md" }: { c: Content; size?: "md" | "lg" }) {
  const lg = size === "lg"
  return (
    <ul className={`flex flex-wrap items-center ${lg ? "gap-3" : "gap-2 sm:gap-3"}`}>
      <li>
        <Magnetic>
          <a
            href={`mailto:${site.email}`}
            className={`inline-flex items-center gap-2 rounded-full bg-feldspar font-medium text-night transition-colors hover:bg-paper sm:gap-2.5 ${
              lg ? "px-7 py-4 text-lg" : "h-11 px-4 sm:h-12 sm:px-5"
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
          className="inline-flex h-11 items-center gap-1.5 rounded-full border border-paper/25 px-3 text-paper transition-colors hover:border-paper hover:bg-paper hover:text-night sm:h-12 sm:gap-2 sm:px-4"
        >
          <DownloadIcon />
          CV
          <span className="sr-only"> ({c.contact.cv})</span>
        </a>
      </li>
    </ul>
  )
}

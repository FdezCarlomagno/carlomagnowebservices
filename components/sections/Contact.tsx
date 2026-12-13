import { site, type Content } from "@/lib/content"
import Magnetic from "@/components/motion/Magnetic"

export default function Contact({ c }: { c: Content }) {
  const year = 2026
  return (
    <footer id="contact" className="relative z-10 flex min-h-[100svh] flex-col">
      <div className="shell flex flex-1 flex-col justify-center py-[12vh]">
        <h2 className="display text-[clamp(4rem,15vw,15rem)] font-extrabold leading-[0.85] tracking-[-0.04em] [--wdth:112]">
          {c.contact.heading}
        </h2>
        <p className="mt-8 max-w-[40ch] text-xl leading-relaxed text-paper/85">{c.contact.body}</p>

        <div className="mt-12 flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-12">
          <Magnetic>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-3 rounded-full bg-feldspar px-7 py-4 text-lg font-medium text-night transition-colors hover:bg-paper"
            >
              {c.contact.email}
            </a>
          </Magnetic>
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-lg">
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer me" className="link-underline">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.github} target="_blank" rel="noopener noreferrer me" className="link-underline">
                GitHub
              </a>
            </li>
            <li>
              <a href={c.contact.cvHref} download className="link-underline">
                {c.contact.cv}
              </a>
            </li>
          </ul>
        </div>
        <p className="mt-6 text-granite">{site.email}</p>
      </div>

      <div className="shell flex flex-col gap-2 border-t rule py-8 text-sm text-granite sm:flex-row sm:justify-between">
        <p>
          © {year} {site.fullName}
        </p>
        <p>{c.contact.credit}</p>
      </div>
    </footer>
  )
}

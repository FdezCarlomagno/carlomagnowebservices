import { site, type Content } from "@/lib/content"
import SocialLinks from "./SocialLinks"

export default function Contact({ c }: { c: Content }) {
  const year = 2026
  return (
    <footer id="contact" className="relative z-10 flex min-h-[100svh] flex-col">
      <div className="shell flex flex-1 flex-col justify-center py-[12vh]">
        <h2 className="display text-[clamp(3.25rem,15vw,15rem)] font-extrabold leading-[0.85] tracking-[-0.04em] [--wdth:100] sm:[--wdth:112]">
          {c.contact.heading}
        </h2>
        <p className="mt-8 max-w-[40ch] text-xl leading-relaxed text-paper/85">{c.contact.body}</p>

        <div className="mt-12">
          <SocialLinks c={c} size="lg" />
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

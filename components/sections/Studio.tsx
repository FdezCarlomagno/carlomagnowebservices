import type { Content } from "@/lib/content"

/** The old freelance studio, kept as an honest, closed chapter. */
export default function Studio({ c }: { c: Content }) {
  const s = c.studio
  return (
    <section id="studio" aria-labelledby="studio-heading" className="shell relative z-10 py-[10vh]">
      <div className="grid grid-cols-12 gap-x-6 gap-y-8 rounded-[1.5rem] border border-dashed rule p-8 md:p-12">
        <div className="col-span-12 md:col-span-5">
          <h2 id="studio-heading" className="display text-[clamp(1.8rem,3.2vw,2.8rem)] text-paper/80 [--wdth:105]">
            {s.heading}
          </h2>
          <p className="mt-2 text-granite">{s.years}</p>
        </div>
        <div className="col-span-12 md:col-span-6 md:col-start-7">
          <p className="max-w-[52ch] text-lg leading-relaxed text-paper/75">{s.body}</p>
          <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-feldspar">{s.status}</p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {s.sites.map((site) => (
              <li key={site.href}>
                <a href={site.href} target="_blank" rel="noopener noreferrer" className="link-underline text-paper/85">
                  {site.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

import type { Content } from "@/lib/content"
import JourneyLine from "@/components/motion/JourneyLine"

export default function Journey({ c }: { c: Content }) {
  return (
    <section id="journey" aria-labelledby="journey-heading" className="shell relative z-10 py-[14vh]">
      <div className="grid grid-cols-12 gap-x-6 gap-y-12">
        <h2
          id="journey-heading"
          className="display col-span-12 text-[clamp(2.25rem,7vw,6.5rem)] [--wdth:100] sm:[--wdth:118] lg:sticky lg:top-24 lg:col-span-5 lg:self-start"
        >
          {c.journey.heading}
        </h2>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <JourneyLine>
            <ol className="space-y-16">
              {c.journey.milestones.map((m) => (
                <li key={m.title} className="milestone relative grid grid-cols-[1rem_1fr] gap-x-8">
                  <span aria-hidden className="dot mt-2 size-[0.9375rem] rounded-full border border-feldspar/60 bg-sky" />
                  <div>
                    <p className="text-sm text-granite">
                      <time>{m.when}</time>
                    </p>
                    <h3 className="display mt-2 text-[clamp(1.5rem,2.4vw,2.2rem)] [--wdth:108]">{m.title}</h3>
                    <p className="mt-3 max-w-[50ch] text-lg leading-relaxed text-paper/80">{m.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </JourneyLine>
        </div>
      </div>
    </section>
  )
}

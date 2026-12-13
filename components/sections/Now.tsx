import { site, type Content } from "@/lib/content"
import CountUp from "@/components/motion/CountUp"
import HorizontalTrack from "@/components/motion/HorizontalTrack"
import ChapterVisual from "./ChapterVisual"

export default function Now({ c }: { c: Content }) {
  return (
    <section id="now" aria-labelledby="now-heading" className="relative z-10 py-[12vh]">
      <div className="shell grid grid-cols-12 gap-x-6 gap-y-8">
        <h2
          id="now-heading"
          className="display col-span-12 text-[clamp(2.6rem,7vw,6.5rem)] [--wdth:118] lg:col-span-7"
        >
          {c.now.heading}
        </h2>
        <div className="col-span-12 self-end lg:col-span-4 lg:col-start-9">
          <p className="max-w-[46ch] text-lg leading-relaxed text-paper/85">
            {c.now.lede.split("diagnoVET")[0]}
            <a href={site.diagnovet} target="_blank" rel="noopener noreferrer" className="link-underline text-paper">
              diagnoVET
            </a>
            {c.now.lede.split("diagnoVET").slice(1).join("diagnoVET")}
          </p>
          <p className="mt-6 flex items-baseline gap-3">
            <span className="display text-[clamp(2.5rem,4.5vw,4rem)] font-extrabold leading-none text-feldspar [--wdth:110]">
              <CountUp to={260} suffix="+" />
            </span>
            <span className="text-granite">{c.now.prsLabel}</span>
          </p>
        </div>
      </div>

      <div className="mt-[10vh]">
        <HorizontalTrack>
          {c.now.chapters.map((chapter) => (
            <article key={chapter.title} className="track-panel w-full shrink-0 lg:w-[min(42vw,40rem)]">
              <ChapterVisual kind={chapter.visual} />
              <h3 className="display mt-8 text-[clamp(1.6rem,2.6vw,2.4rem)] [--wdth:110]">{chapter.title}</h3>
              <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-paper/80">{chapter.body}</p>
            </article>
          ))}
        </HorizontalTrack>
      </div>
    </section>
  )
}

import type { Content } from "@/lib/content"
import WorkList from "@/components/motion/WorkList"

export default function Work({ c }: { c: Content }) {
  return (
    <section id="work" aria-labelledby="work-heading" className="shell relative z-10 py-[14vh]">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
        <h2 id="work-heading" className="display text-[clamp(2.25rem,7vw,6.5rem)] [--wdth:100] sm:[--wdth:118]">
          {c.work.heading}
        </h2>
        <p className="max-w-[36ch] text-lg text-granite">
          {c.work.lede}
        </p>
      </div>
      <WorkList
        projects={c.work.projects}
        open={c.work.open}
        close={c.work.close}
        shot={c.work.shot}
        view={c.work.view}
        viewerClose={c.work.viewerClose}
        prev={c.work.prev}
        next={c.work.next}
      />
    </section>
  )
}

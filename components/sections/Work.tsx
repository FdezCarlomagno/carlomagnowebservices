import type { Content } from "@/lib/content"
import WorkList from "@/components/motion/WorkList"

export default function Work({ c }: { c: Content }) {
  return (
    <section id="work" aria-labelledby="work-heading" className="shell relative z-10 py-[14vh]">
      <div className="mb-14 grid grid-cols-12 gap-x-6 gap-y-6">
        <h2 id="work-heading" className="display col-span-12 text-[clamp(2.6rem,7vw,6.5rem)] [--wdth:118] lg:col-span-7">
          {c.work.heading}
        </h2>
        <p className="col-span-12 max-w-[40ch] self-end text-lg text-granite lg:col-span-4 lg:col-start-9">
          {c.work.lede}
        </p>
      </div>
      <WorkList projects={c.work.projects} open={c.work.open} close={c.work.close} />
    </section>
  )
}

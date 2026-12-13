import type { Content } from "@/lib/content"

export default function Practice({ c }: { c: Content }) {
  const p = c.practice
  return (
    <section id="practice" aria-labelledby="practice-heading" className="shell relative z-10 py-[14vh]">
      <h2 id="practice-heading" className="display text-[clamp(2.6rem,7vw,6.5rem)] [--wdth:118]">
        {p.heading}
      </h2>

      <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-3">
        {p.principles.map((item) => (
          <div key={item.title} className="border-t rule pt-6">
            <h3 className="display text-[1.6rem] [--wdth:110]">{item.title}</h3>
            <p className="mt-3 max-w-[38ch] text-lg leading-relaxed text-paper/80">{item.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-20 grid grid-cols-12 gap-x-6 gap-y-12">
        <div className="col-span-12 lg:col-span-6">
          <h3 className="display text-[clamp(1.8rem,3vw,2.6rem)] [--wdth:110]">{p.aiTitle}</h3>
          <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-paper/85">{p.aiBody}</p>
          <p className="mt-8 max-w-[48ch] text-granite">{p.languages}</p>
        </div>

        <dl className="col-span-12 space-y-8 lg:col-span-5 lg:col-start-8">
          {[
            { label: p.dailyLabel, items: p.daily, strong: true },
            { label: p.alsoLabel, items: p.also, strong: false },
          ].map((group) => (
            <div key={group.label}>
              <dt className="text-sm text-granite">{group.label}</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`rounded-full border px-3.5 py-1.5 text-[0.95rem] ${group.strong ? "border-paper/30 text-paper" : "rule text-granite"}`}
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

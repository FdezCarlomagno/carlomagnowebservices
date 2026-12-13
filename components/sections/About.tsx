import Image from "next/image"
import { site, type Content } from "@/lib/content"
import ScrubText from "@/components/motion/ScrubText"

export default function About({ c }: { c: Content }) {
  return (
    <section id="about" aria-labelledby="about-heading" className="shell relative z-10 py-[16vh]">
      <h2 id="about-heading" className="sr-only">
        {c.intro.heading}
      </h2>
      <div className="grid grid-cols-12 gap-x-6 gap-y-14">
        <ScrubText className="display col-span-12 text-[clamp(1.75rem,3.6vw,3.5rem)] font-semibold leading-[1.12] tracking-[-0.015em] [--wdth:96] lg:col-span-8">
          {c.intro.statement}
        </ScrubText>

        <figure className="group col-span-8 col-start-3 sm:col-span-6 sm:col-start-7 lg:col-span-3 lg:col-start-10 lg:row-span-2 lg:self-end">
          <div className="relative overflow-hidden rounded-[1.25rem]">
            <Image
              src={site.photo}
              alt={c.intro.photoAlt}
              width={900}
              height={969}
              sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 66vw"
              className="h-auto w-full scale-[1.02] object-cover grayscale contrast-[1.08] transition-[filter,transform] duration-700 ease-[var(--ease-out-soft)] group-hover:scale-100 group-hover:grayscale-0"
            />
            {/* Feldspar duotone that lifts on hover. */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-feldspar mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0"
            />
          </div>
        </figure>

        <p className="col-span-12 max-w-[46ch] text-lg leading-relaxed text-granite lg:col-span-5 lg:col-start-1">
          {c.intro.aside}
        </p>
      </div>
    </section>
  )
}

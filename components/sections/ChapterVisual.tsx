import type { Chapter } from "@/lib/content"

/*
  Small illustrations drawn in code for each diagnoVET chapter.
  They describe the kind of work, not the real product: no screenshots or internal data.
*/

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div
      aria-hidden
      className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.25rem] border rule bg-night/70 p-6 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.6)]"
    >
      {children}
    </div>
  )
}

const bar = "h-2.5 rounded-full bg-paper/15"

function System() {
  return (
    <Frame>
      <div className="flex gap-2">
        {["#ece7df", "#a49d96", "#e8a797", "#2b2740", "#121729"].map((c) => (
          <span key={c} className="h-10 flex-1 rounded-lg border rule" style={{ background: c }} />
        ))}
      </div>
      <div className="mt-6 flex items-end gap-3">
        {[4, 8, 12, 16, 24, 32].map((s) => (
          <span key={s} className="w-full rounded-sm bg-paper/20" style={{ height: s * 1.6 }} />
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <span className="rounded-full bg-feldspar px-4 py-2 text-sm font-medium text-night">Aa</span>
        <span className="rounded-full border border-feldspar px-4 py-2 text-sm text-feldspar">Aa</span>
        <span className="rounded-full bg-paper/10 px-4 py-2 text-sm text-paper/40">Aa</span>
      </div>
    </Frame>
  )
}

function Billing() {
  return (
    <Frame>
      <div className="flex items-center justify-between">
        <span className={`${bar} w-28`} />
        <span className="rounded-full bg-[#7fb59a]/20 px-3 py-1 text-xs font-medium text-[#a7d5bd]">●</span>
      </div>
      <div className="mt-6 space-y-4">
        {[0.8, 0.6, 0.7].map((w, i) => (
          <div key={i} className="flex items-center justify-between gap-6">
            <span className={bar} style={{ width: `${w * 60}%` }} />
            <span className={`${bar} w-12`} />
          </div>
        ))}
        <div className="flex items-center justify-between gap-6">
          <span className="rounded-md border border-dashed border-feldspar/70 px-3 py-1 text-xs text-feldspar">%</span>
          <span className="h-2.5 w-10 rounded-full bg-feldspar/50" />
        </div>
      </div>
      <div className="absolute inset-x-6 bottom-6 flex items-center justify-between border-t rule pt-4">
        <span className={`${bar} w-16`} />
        <span className="h-3 w-20 rounded-full bg-paper/60" />
      </div>
    </Frame>
  )
}

function Voice() {
  return (
    <Frame>
      <div className="mx-auto flex h-full w-[46%] flex-col rounded-[1.5rem] border rule bg-sky p-4">
        <span className="mx-auto h-1.5 w-10 rounded-full bg-paper/20" />
        <div className="mt-5 space-y-2">
          <span className={`${bar} block w-full`} />
          <span className={`${bar} block w-4/5`} />
          <span className={`${bar} block w-3/5`} />
        </div>
        <div className="mt-auto flex h-14 items-center justify-center gap-[3px]">
          {Array.from({ length: 22 }, (_, i) => (
            <span
              key={i}
              className="w-[3px] origin-center rounded-full bg-feldspar"
              style={{
                height: `${30 + ((i * 37) % 70)}%`,
                animation: `wave ${0.9 + (i % 5) * 0.15}s ease-in-out ${i * 0.05}s infinite`,
              }}
            />
          ))}
        </div>
        <span className="mx-auto mt-3 grid size-10 place-items-center rounded-full bg-feldspar/90">
          <span className="size-3 rounded-sm bg-night" />
        </span>
      </div>
    </Frame>
  )
}

function Templates() {
  const doc = (accent: boolean) => (
    <div className="flex h-full flex-1 flex-col gap-2 rounded-lg border rule bg-sky/80 p-4">
      <span className={`h-3 w-1/2 rounded-full ${accent ? "bg-feldspar/70" : "bg-paper/25"}`} />
      <span className={`${bar} mt-2 w-full`} />
      <span className={`${bar} w-5/6`} />
      <span className={`${bar} w-2/3`} />
      <span className="mt-auto h-12 rounded-md bg-paper/10" />
    </div>
  )
  return (
    <Frame>
      <div className="flex h-full items-center gap-4">
        {doc(false)}
        <svg viewBox="0 0 40 16" className="w-10 shrink-0 text-feldspar" fill="none">
          <path d="M0 8h34m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        {doc(true)}
      </div>
    </Frame>
  )
}

function Launch() {
  return (
    <Frame>
      <div className="flex gap-2">
        {["EN", "ES", "PT"].map((l) => (
          <span
            key={l}
            className={`rounded-full px-4 py-1.5 text-sm ${l === "PT" ? "bg-feldspar text-night" : "border rule text-granite"}`}
          >
            {l}
          </span>
        ))}
      </div>
      <div className="absolute inset-x-6 bottom-6 flex h-[55%] items-end gap-2">
        {[22, 30, 26, 38, 44, 41, 55, 62, 58, 74, 80, 92].map((h, i) => (
          <span key={i} className="flex-1 rounded-t-sm bg-paper/20" style={{ height: `${h}%` }} />
        ))}
      </div>
    </Frame>
  )
}

const visuals: Record<Chapter["visual"], () => React.JSX.Element> = {
  system: System,
  billing: Billing,
  voice: Voice,
  templates: Templates,
  launch: Launch,
}

export default function ChapterVisual({ kind }: { kind: Chapter["visual"] }) {
  const Visual = visuals[kind]
  return <Visual />
}

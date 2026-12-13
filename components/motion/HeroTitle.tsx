/**
 * The page's one orchestrated entrance: the name rises out of a mask while each
 * letter widens from condensed to its resting width, as the stone lands on the hill.
 *
 * Rendered on the server and animated with CSS only, so the name paints with the
 * first frame and never waits for JavaScript (it is the page's LCP candidate).
 */
export default function HeroTitle({ name, role }: { name: [string, string]; role: string }) {
  let index = 0
  return (
    <h1 className="m-0">
      <span className="sr-only">
        {name.join(" ")}, {role}
      </span>
      <span
        aria-hidden
        className="hero-name display block text-[clamp(3.4rem,10.5vw,11rem)] font-extrabold leading-[0.9] tracking-[-0.035em] [--wdth:92] md:[--wdth:100]"
      >
        {name.map((line) => (
          <span key={line} className="mask-line block">
            {Array.from(line).map((char, i) =>
              char === " " ? (
                <span key={i}> </span>
              ) : (
                <span key={i} className="char inline-block" style={{ "--i": index++ } as React.CSSProperties}>
                  {char}
                </span>
              ),
            )}
          </span>
        ))}
      </span>
      <span
        aria-hidden
        className="hero-role mt-6 block font-sans text-[clamp(1.15rem,1.8vw,1.6rem)] font-medium tracking-normal text-feldspar"
      >
        {role}
      </span>
    </h1>
  )
}

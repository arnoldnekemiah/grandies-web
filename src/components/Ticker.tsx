const items = [
  "Maia 1100–2200",
  "Eight Leela levels",
  "Coached games",
  "Explain on the board",
  "Hold V to talk",
  "102 openings",
  "Spaced repetition",
  "Woodpecker cycles",
  "Flash memory",
  "The Greek gift",
  "Smothered mate",
  "The minority attack",
  "Lucena and Philidor",
  "Find the plan",
  "Guess the move",
  "Books on the board",
  "Daily puzzle set",
  "Glicko-2 rating",
  "Metal and DirectML",
];

/** A band of training modes that drifts sideways and stops on hover. The list
 *  is there twice so the loop is seamless; the copy is hidden from screen
 *  readers, and with reduced motion the band wraps instead. */
export function Ticker() {
  const pill = (text: string, i: number, copy: boolean) => (
    <li
      key={`${copy ? "c" : "o"}${i}`}
      aria-hidden={copy || undefined}
      className={`shrink-0 pr-3 ${copy ? "marquee-copy" : ""}`}
    >
      <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-raised/80 px-4 py-2 text-sm whitespace-nowrap text-steel">
        <span aria-hidden="true" className={`size-2 ${i % 2 ? "bg-white/70" : "bg-grandie"}`} />
        {text}
      </span>
    </li>
  );
  return (
    <section aria-label="What you can train" className="border-y border-line bg-surface/60 py-5">
      <div className="marquee overflow-hidden">
        <ul className="marquee-track gap-y-3">
          {items.map((t, i) => pill(t, i, false))}
          {items.map((t, i) => pill(t, i, true))}
        </ul>
      </div>
    </section>
  );
}

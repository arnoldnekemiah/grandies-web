import type { StaticImageData } from "next/image";
import newGame from "@/assets/screenshots/new-game.webp";
import play from "@/assets/screenshots/play.webp";
import engines from "@/assets/screenshots/engines.webp";
import { CheckIcon } from "./icons";
import { Screenshot } from "./Screenshot";

const rows: { eyebrow: string; title: string; text: string; points: string[]; image: StaticImageData; alt: string }[] = [
  {
    eyebrow: "New game",
    title: "An opponent that plays like you",
    text: "Maia networks learned from millions of human games at each rating, so they make the mistakes real players make. Pick one at your level, or a Leela level calibrated against Stockfish.",
    points: [
      "Maia 1100 to 2200, eight Leela levels, or full strength",
      "Your colour, any time control, or start from a position",
      "Takebacks when you want to explore",
    ],
    image: newGame,
    alt: "The New game screen: Human-like (Maia), Leela levels and Full strength opponents, Maia ratings from 1100 to 2200, colour choice and time control",
  },
  {
    eyebrow: "Play",
    title: "Every game becomes a lesson",
    text: "Play with real clocks, ask for a hint when you're stuck, and offer a draw when it's level. When the game ends, Grandie reviews it and shows you where it turned.",
    points: [
      "Accuracy, mistakes and blunders for both sides",
      "The better move at each turning point",
      "Retry the position until you find it",
    ],
    image: play,
    alt: "A game against Leela at full strength, with clocks, the move list and the Hint, Takeback, Draw and Resign buttons",
  },
  {
    eyebrow: "Engines",
    title: "Leela on your own GPU",
    text: "Grandie bundles Leela Chess Zero and finds the fastest way to run it on your computer. Choose the network you want, and add Stockfish or any UCI engine for a second opinion.",
    points: [
      "The GPU (Metal or DirectML) or the CPU, picked by a benchmark",
      "Networks from tiny to Leela's strongest",
      "Stockfish in one click, or any UCI engine",
    ],
    image: engines,
    alt: "The Engines screen on a Mac: Leela Chess Zero 0.32 on the Metal backend, Stockfish 19 as an analysis engine, and the list of Leela networks to install",
  },
];

export function Showcase() {
  return (
    <section id="screenshots" aria-labelledby="screenshots-title" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 id="screenshots-title" className="sr-only">
          Screenshots
        </h2>
        <div className="flex flex-col gap-20 md:gap-28">
          {rows.map((row, i) => (
            <article key={row.eyebrow} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className={`lg:col-span-4 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <p className="text-sm font-semibold tracking-wide text-grandie uppercase">{row.eyebrow}</p>
                <h3 className="mt-3 text-2xl font-bold tracking-tight text-balance sm:text-3xl">{row.title}</h3>
                <p className="mt-4 leading-relaxed text-steel text-pretty">{row.text}</p>
                <ul className="mt-6 space-y-3">
                  {row.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm text-text">
                      <CheckIcon className="mt-0.5 size-4 shrink-0 text-grandie" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`lg:col-span-8 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <Screenshot src={row.image} alt={row.alt} sizes="(max-width: 1024px) 100vw, 760px" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

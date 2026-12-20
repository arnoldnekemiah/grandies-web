import type { StaticImageData } from "next/image";
import newGame from "@/assets/screenshots/new-game.webp";
import lesson from "@/assets/screenshots/lesson.webp";
import patterns from "@/assets/screenshots/patterns.webp";
import masters from "@/assets/screenshots/masters.webp";
import { Frame } from "./Frame";
import { CheckIcon } from "./icons";
import { Screenshot } from "./Screenshot";

const rows: { eyebrow: string; title: string; text: string; points: string[]; image: StaticImageData; alt: string }[] = [
  {
    eyebrow: "Play",
    title: "An opponent that plays like a person",
    text: "Maia networks learned from millions of human games at each rating, so they make the mistakes real players make. Pick one at your level, or a Leela level calibrated against Stockfish, and choose how much the coach helps.",
    points: [
      "Maia 1100 to 2200, eight Leela levels, or full strength",
      "Coach off, after your mistakes, on every move, or positional",
      "A recommended level from your own results",
    ],
    image: newGame,
    alt: "The New game screen: Maia 1500 chosen as the opponent, White, 10+5, and the coach set to step in after the player's mistakes",
  },
  {
    eyebrow: "Study",
    title: "Learn an opening the way you'll meet it",
    text: "Each course follows today's master moves for your side and the replies players at your level really choose. The coach plays and explains their moves, and you find yours, with a hint when you need one.",
    points: [
      "102 openings, tagged positional, dynamic or universal",
      "Lessons first, then a spaced-repetition test",
      "Play it out against Maia with the coach watching",
    ],
    image: lesson,
    alt: "A Study lesson on the Grünfeld Defence, Exchange Variation: the coach explains White's Be3 and asks the player to strike at the centre, with a hint circling the c7 pawn",
  },
  {
    eyebrow: "Patterns",
    title: "See it at a glance",
    text: "Strong players don't calculate more: they recognise. Every pattern has a lesson, then timed puzzles, and the ones you miss come back until they stick.",
    points: [
      "Tactics, named mates, attacking sacrifices and pawn structures",
      "Woodpecker cycles, flash memory and structure spotting",
      "Game reviews name the pattern you missed",
    ],
    image: patterns,
    alt: "The Patterns screen: Review, Woodpecker, Flash memory and Structure spotting, then tactics lessons for forks, pins, skewers and discovered attacks",
  },
  {
    eyebrow: "Masters",
    title: "Learn from the greats",
    text: "Pick a player and see how they played: openings, results, an engine-measured style and a written report. Replay their games with the coach stopping at the key ideas, or guess their next move.",
    points: [
      "About 250 players, and 20 legendary games ready to study",
      "Guided replays that stop at the key ideas",
      "Guess the move, scored against the master",
    ],
    image: masters,
    alt: "Alexander Alekhine's profile in Masters: 1,654 games from 1906 to 1946, results with each colour, games per decade, favourite openings and first moves",
  },
];

export function Showcase() {
  return (
    // overflow-x-clip: the slide-in entrances start off to the side, and mustn't widen the page.
    <section
      id="screenshots"
      aria-labelledby="screenshots-title"
      className="overflow-x-clip border-t border-line py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 id="screenshots-title" className="sr-only">
          Screenshots
        </h2>
        <div className="flex flex-col gap-24 md:gap-32">
          {rows.map((row, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={row.eyebrow} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                <div className={`lg:col-span-4 ${flip ? "reveal-right lg:order-2" : "reveal-left"}`}>
                  <p className="flex items-baseline gap-3 text-sm font-semibold tracking-wide text-grandie uppercase">
                    <span aria-hidden="true" className="font-mono text-4xl font-bold tracking-tighter text-white/10">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {row.eyebrow}
                  </p>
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
                <div className={`lg:col-span-8 ${flip ? "reveal-left lg:order-1" : "reveal-right"}`}>
                  <Frame>
                    <Screenshot src={row.image} alt={row.alt} sizes="(max-width: 1024px) 100vw, 760px" />
                  </Frame>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

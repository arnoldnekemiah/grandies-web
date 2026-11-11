import type { ComponentType, SVGProps } from "react";
import {
  BookIcon,
  ChartIcon,
  CpuIcon,
  DatabaseIcon,
  MicroscopeIcon,
  PlayIcon,
  PuzzleIcon,
  ReviewIcon,
} from "./icons";

const features: { icon: ComponentType<SVGProps<SVGSVGElement>>; title: string; text: string }[] = [
  {
    icon: PlayIcon,
    title: "Play at your level",
    text: "Human-like Maia opponents from 1100 to 2200, eight calibrated Leela levels from about 750 to 2650, or Leela at full strength. Clocks, hints and takebacks included.",
  },
  {
    icon: ReviewIcon,
    title: "Review every game",
    text: "Accuracy for both sides, every inaccuracy, mistake and blunder, the move that was better, and a button to retry the position until you find it.",
  },
  {
    icon: MicroscopeIcon,
    title: "Analyse deeply",
    text: "Leela and any UCI engine side by side, with Stockfish one click away. Multiple lines, an evaluation bar and graph, and variations you can edit.",
  },
  {
    icon: DatabaseIcon,
    title: "Your game database",
    text: "Import your games from Lichess, Chess.com and PGN files. Filter by opening, rating or result, and search by exact position or piece pattern.",
  },
  {
    icon: BookIcon,
    title: "Train your openings",
    text: "An opening explorer over your games, Lichess and Masters, and a repertoire you drill with spaced repetition, so lines come back just before you'd forget them.",
  },
  {
    icon: PuzzleIcon,
    title: "Puzzles at your rating",
    text: "Tactics from the Lichess puzzle database, filtered by theme and served near your level, with your own Glicko-2 puzzle rating.",
  },
  {
    icon: ChartIcon,
    title: "Track your progress",
    text: "Your strength against each opponent level over time, accuracy and blunders per game, your weakest openings and your puzzle rating.",
  },
  {
    icon: CpuIcon,
    title: "Runs on your computer",
    text: "Leela Chess Zero is built in and runs on your GPU, through Metal on a Mac and DirectML on Windows. No account, no subscription, and your games stay with you.",
  },
];

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="border-t border-line bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-grandie uppercase">Features</p>
          <h2 id="features-title" className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            One app for playing, studying and improving
          </h2>
          <p className="mt-4 text-lg text-steel text-pretty">
            Grandie brings together what usually takes several sites and tools, built around Leela Chess Zero, one
            of the strongest chess engines in the world.
          </p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="rounded-2xl border border-line bg-raised p-6 transition hover:border-white/15"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-grandie/12 text-grandie">
                <Icon className="size-[22px]" />
              </span>
              <h3 className="mt-5 font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-steel">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

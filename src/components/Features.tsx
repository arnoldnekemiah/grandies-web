import type { ComponentType, CSSProperties, SVGProps } from "react";
import {
  BoltIcon,
  BookIcon,
  BooksIcon,
  ChartIcon,
  CoachIcon,
  CpuIcon,
  CrownIcon,
  DatabaseIcon,
  KingIcon,
  MicIcon,
  PawnIcon,
  PlayIcon,
  PuzzleIcon,
  ReviewIcon,
} from "./icons";

type Feature = { icon: ComponentType<SVGProps<SVGSVGElement>>; title: string; text: string; wide?: boolean };

const features: Feature[] = [
  {
    icon: CoachIcon,
    title: "A coach that shows you",
    text: "Make a mistake and the coach plays the reply that punishes it, takes it back and plays the better line, explaining as it goes. In coached games it steps in after your mistakes, and it's there in reviews, puzzles and opening drills. The moves always come from the engine.",
    wide: true,
  },
  {
    icon: MicIcon,
    title: "Talk to it",
    text: "Hold the mic button, or V, to say a move (“knight takes e5”), a command (“take back”) or a question (“why is that bad?”). The coach answers out loud.",
  },
  {
    icon: PlayIcon,
    title: "Play at your level",
    text: "Human-like Maia opponents from 1100 to 2200, eight calibrated Leela levels or full strength, with hints, takebacks and a coach that can watch every move.",
  },
  {
    icon: BookIcon,
    title: "Study openings",
    text: "102 openings. Learn your side's master moves against the replies players at your level really make, test yourself with spaced repetition, then play it out against Maia.",
  },
  {
    icon: BoltIcon,
    title: "Train patterns",
    text: "Forks, pins, the named mates, the Greek gift and pawn structures: a lesson for each, then timed puzzles until you see them at a glance.",
  },
  {
    icon: PawnIcon,
    title: "Play positionally",
    text: "Outposts, weak pawns, good and bad bishops, open files, the minority attack. The coach shows each plan, then you carry it out against the engine.",
  },
  {
    icon: KingIcon,
    title: "Master the endgame",
    text: "19 classic positions, from the basic mates to Lucena and Philidor, played against perfect defence, with hints, stars and par.",
  },
  {
    icon: BooksIcon,
    title: "Study your chess books on the board",
    text: "Add a PDF, an EPUB or a PGN file and it stays in your library. The text sits beside a board: click any move to see it, step through with the arrow keys, or have the coach read the chapter aloud while the pieces move. Diagrams become boards you can play on.",
    wide: true,
  },
  {
    icon: CrownIcon,
    title: "Learn from the masters",
    text: "About 250 players: their openings, results and an engine-measured style, guided replays that stop at the key ideas, and Guess the move.",
  },
  {
    icon: ReviewIcon,
    title: "Review every game",
    text: "Accuracy, mistakes and the better move, the pattern you missed, and the positions you got wrong brought back until you find the move.",
  },
  {
    icon: PuzzleIcon,
    title: "Puzzles at your rating",
    text: "Millions of Lichess puzzles, a daily set of five from your weakest themes, and your own Glicko-2 puzzle rating.",
  },
  {
    icon: DatabaseIcon,
    title: "Your games, analysed",
    text: "Import from Lichess, Chess.com and PGN files, search by position, and analyse with Leela, Stockfish or any UCI engine.",
  },
  {
    icon: ChartIcon,
    title: "Track your progress",
    text: "Your strength against each level, accuracy over time, your weakest openings and your training streak.",
  },
  {
    icon: CpuIcon,
    title: "Runs on your computer",
    text: "Leela runs on your GPU, through Metal on a Mac and DirectML on Windows, and Stockfish on the processor. No account, no subscription.",
  },
];

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="border-t border-line bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="reveal max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-grandie uppercase">Features</p>
          <h2 id="features-title" className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Everything you need to improve, in one app
          </h2>
          <p className="mt-4 text-lg text-steel text-pretty">
            Grandie brings together what usually takes several sites and tools: Leela Chess Zero and Stockfish to
            see the truth of a position, and a coach to explain it to you.
          </p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text, wide }, i) => (
            <li
              key={title}
              style={{ "--i": i % 4 } as CSSProperties}
              className={`card-glow reveal overflow-hidden rounded-2xl border border-line bg-raised p-6 ${
                wide ? "sm:col-span-2 bg-linear-to-br from-raised to-[#1c1416]" : ""
              }`}
            >
              {wide && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-px -right-px size-40 [background-image:conic-gradient(rgb(255_255_255/0.06)_25%,transparent_0_50%,rgb(255_255_255/0.06)_0_75%,transparent_0)] [background-size:20px_20px] [mask-image:radial-gradient(circle_at_100%_0%,black,transparent_70%)]"
                />
              )}
              <span className="card-icon inline-flex size-11 items-center justify-center rounded-xl bg-grandie/12 text-grandie">
                <Icon className="size-[22px]" />
              </span>
              <h3 className={`mt-5 font-semibold ${wide ? "text-lg" : ""}`}>{title}</h3>
              <p className={`mt-2 leading-relaxed text-steel ${wide ? "max-w-lg text-[15px]" : "text-sm"}`}>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

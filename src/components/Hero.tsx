import Image from "next/image";
import logo from "@/assets/brand/grandie-logo.webp";
import appIcon from "@/assets/brand/app-icon-64.png";
import coach from "@/assets/screenshots/coach.webp";
import { releaseNotes } from "@/lib/site";
import { DownloadButton, OtherPlatformLink, ReleaseFacts } from "./DownloadButton";
import { Frame } from "./Frame";
import { ArrowRightIcon, SparklesIcon } from "./icons";
import { Screenshot } from "./Screenshot";

/** A knight's route across the top of the hero, in board squares (column,
 *  row) of .knight-path's 25×15 grid. Every step is a knight's move. */
const route: [number, number][] = [
  [2, 0], [4, 1], [6, 0], [8, 1], [10, 0], [12, 1], [14, 0], [16, 1], [18, 0], [20, 1], [22, 0], [23, 2],
];
const step = 0.6;

export function Hero() {
  const latest = releaseNotes[0];
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="checker absolute inset-0 -z-10" />
      <div aria-hidden="true" className="knight-path -z-10">
        {route.map(([c, r], i) => (
          <span key={i} style={{ left: c * 64, top: r * 64, animationDelay: `${i * step}s` }} />
        ))}
      </div>
      <div
        aria-hidden="true"
        className="absolute top-[-20%] left-1/2 -z-10 h-[620px] w-[900px] -translate-x-1/2 rounded-full bg-grandie/10 blur-[120px]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-16 pb-12 sm:px-6 md:pt-24 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="fade-up">
          <Image src={appIcon} alt="" width={56} height={56} className="mb-6 rounded-[13px] lg:hidden" />
          <a
            href="#whats-new"
            className="group mb-6 inline-flex items-center gap-2 rounded-full border border-grandie/30 bg-grandie/10 py-1 pr-3 pl-1 text-xs font-medium text-steel transition hover:border-grandie/60 hover:text-text"
          >
            <span className="inline-flex items-center gap-1 rounded-full bg-grandie-deep px-2 py-0.5 font-semibold text-white">
              <SparklesIcon className="size-3.5" />
              New in {latest.version}
            </span>
            {latest.title}
            <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
          <h1 className="text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Get better at chess, with a <span className="shine-text">coach</span> that shows you.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-steel">
            Play human-like Maia opponents and Leela Chess Zero at your level. When you go wrong, the coach plays out
            on the board why, takes the move back and shows you the better line, talking you through it. Then study
            openings, patterns and endgames, read your chess books beside a board, and learn from the masters.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <DownloadButton />
            <a
              href="#tour"
              className="group inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-line bg-raised/60 px-6 font-semibold text-text transition hover:border-white/20 hover:bg-raised"
            >
              Take the tour
              <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
          <div className="mt-4">
            <ReleaseFacts />
            <OtherPlatformLink />
          </div>
        </div>

        <div className="fade-up relative mx-auto hidden w-full max-w-sm [animation-delay:120ms] lg:block">
          <div aria-hidden="true" className="absolute inset-8 -z-10 rounded-full bg-grandie/30 blur-[80px]" />
          <Image
            src={logo}
            alt="Grandie, the app's mascot: a cyborg Santa wearing a chess king's crown"
            sizes="384px"
            placeholder="blur"
            className="h-auto w-full rotate-2 rounded-[28px] border border-white/10 shadow-2xl shadow-black/60 transition duration-500 hover:rotate-0 hover:scale-[1.02]"
          />
        </div>
      </div>

      <div className="fade-up mx-auto max-w-6xl px-4 pb-20 [animation-delay:220ms] sm:px-6 md:pb-28">
        <div className="hero-tilt">
          <Frame>
            <Screenshot
              src={coach}
              alt="Grandie Chess during a coached game against Maia 1500. After the blunder 9.Nf5 the coach draws the knight's move on the board, explains that exf5 leaves Black ahead in material and that Qd2 was best, and offers to take the move back."
              sizes="(max-width: 1152px) 100vw, 1100px"
              preload
              glow
            />
          </Frame>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image, { type StaticImageData } from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import welcome from "@/assets/screenshots/welcome.webp";
import study from "@/assets/screenshots/study.webp";
import openings from "@/assets/screenshots/openings.webp";
import puzzles from "@/assets/screenshots/puzzles.webp";
import engines from "@/assets/screenshots/engines.webp";
import { Frame } from "./Frame";

const stops: { label: string; caption: string; image: StaticImageData; alt: string }[] = [
  {
    label: "Welcome",
    caption: "Your day at a glance: a daily set of five puzzles from your weakest themes, your puzzle rating and training streak, and the openings due for review.",
    image: welcome,
    alt: "The Welcome dashboard: today's puzzle set on skewers and discovered attacks, a tactical rating of 1,543, a five-day training streak and three openings due for review",
  },
  {
    label: "Study",
    caption: "Four tracks in one place: openings, patterns, the essential endgames and a positional playing style, plus any public Lichess study you import.",
    image: study,
    alt: "The Study hub: continue the Grünfeld Defence course, then Openings, Patterns, Endgame and Play style cards, and a field to import a Lichess study",
  },
  {
    label: "Openings",
    caption: "102 openings to build a course from, each tagged positional, dynamic or universal, with search by name or moves.",
    image: openings,
    alt: "The Study opening catalogue: four courses in progress, a search field, and cards for the Italian Game, Ruy Lopez, Scotch Game, Vienna Game, King's Gambit and Evans Gambit",
  },
  {
    label: "Puzzles",
    caption: "Puzzles near your rating with hints and solutions, the mistakes from your own games, and the coach a question away.",
    image: puzzles,
    alt: "The Puzzles screen: puzzle 1 of today's set of five, with the puzzle rating, Hint and Solution buttons, and a box to ask the coach",
  },
  {
    label: "Engines",
    caption: "Leela on the fastest backend for your computer, Stockfish or Leela as your coach, and any UCI engine for a second opinion.",
    image: engines,
    alt: "The Engines screen on a Mac: Leela Chess Zero 0.32 on the Metal backend, the choice of coach, Stockfish 19 as an analysis engine and the list of Leela networks",
  },
];

/** A tabbed tour of the app's screens. The bar under the current tab fills
 *  up and then moves to the next screen. The pause button stops it, hovering
 *  or focusing the tour holds it, and with reduced motion it only changes
 *  when a tab is chosen. */
export function Tour() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number, focus = false) => {
    const next = (i + stops.length) % stops.length;
    setCurrent(next);
    if (focus) tabs.current[next]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: stops.length - 1 };
    if (e.key in keys) {
      e.preventDefault();
      select(keys[e.key], true);
    }
  };

  return (
    <section id="tour" aria-labelledby="tour-title" className="tour border-t border-line bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-grandie uppercase">Tour</p>
          <h2 id="tour-title" className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Take a look around
          </h2>
        </div>

        <div className="reveal mx-auto mt-10 flex w-fit max-w-full items-center gap-2">
        <div
          role="tablist"
          aria-label="Screens"
          onKeyDown={onKeyDown}
          className="flex flex-wrap justify-center gap-1 rounded-2xl border border-line bg-raised p-1.5"
        >
          {stops.map((s, i) => {
            const active = i === current;
            return (
              <button
                key={s.label}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`${id}-tab-${i}`}
                aria-selected={active}
                aria-controls={`${id}-panel`}
                tabIndex={active ? 0 : -1}
                onClick={() => select(i)}
                className={`relative shrink-0 overflow-hidden rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                  active ? "bg-white/[0.07] text-text" : "text-muted hover:text-text"
                }`}
              >
                {s.label}
                {active && (
                  <span
                    key={current}
                    aria-hidden="true"
                    onAnimationEnd={() => select(current + 1)}
                    style={playing ? undefined : { animationPlayState: "paused" }}
                    className="tour-progress absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-grandie"
                  />
                )}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause the tour" : "Play the tour"}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl border border-line bg-raised text-muted transition hover:text-text"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
            {playing ? <path d="M7 5h3v14H7zM14 5h3v14h-3z" /> : <path d="M8 5v14l11 -7z" />}
          </svg>
        </button>
        </div>

        <div
          id={`${id}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${current}`}
          className="reveal-zoom mx-auto mt-8 max-w-5xl"
        >
          <Frame>
            <div className="grid">
              {stops.map((s, i) => {
                const active = i === current;
                return (
                  <Image
                    key={s.label}
                    src={s.image}
                    alt={active ? s.alt : ""}
                    aria-hidden={!active || undefined}
                    sizes="(max-width: 1024px) 100vw, 1000px"
                    quality={85}
                    placeholder="blur"
                    className={`h-auto w-full drop-shadow-[0_18px_36px_rgb(0_0_0/0.5)] transition-[opacity,scale,filter] duration-700 ease-out [grid-area:1/1] ${
                      active ? "scale-100 opacity-100 blur-none" : "pointer-events-none scale-[0.97] opacity-0 blur-sm"
                    }`}
                  />
                );
              })}
            </div>
          </Frame>
          <p className="mx-auto mt-6 min-h-12 max-w-2xl text-center text-steel text-pretty">
            {stops[current].caption}
          </p>
        </div>
      </div>
    </section>
  );
}

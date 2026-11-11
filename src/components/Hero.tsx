import Image from "next/image";
import logo from "@/assets/brand/grandie-logo.webp";
import appIcon from "@/assets/brand/app-icon-64.png";
import play from "@/assets/screenshots/play.webp";
import { site } from "@/lib/site";
import { DownloadButton, OtherPlatformLink, ReleaseFacts } from "./DownloadButton";
import { GitHubIcon } from "./icons";
import { Screenshot } from "./Screenshot";

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="checker absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute top-[-20%] left-1/2 -z-10 h-[620px] w-[900px] -translate-x-1/2 rounded-full bg-grandie/10 blur-[120px]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-16 pb-12 sm:px-6 md:pt-24 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="fade-up">
          <Image src={appIcon} alt="" width={56} height={56} className="mb-6 rounded-[13px] lg:hidden" />
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-raised/70 px-3 py-1 text-xs font-medium text-steel">
            <span className="size-1.5 rounded-full bg-grandie" />
            Free and open source · for macOS and Windows
          </p>
          <h1 className="text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Get better at chess, with Leela as your coach.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-steel">
            Play human-like Maia opponents and Leela Chess Zero at exactly your level, then let Grandie review every
            game, drill your openings and serve puzzles at your rating. The engine runs on your own GPU, so everything
            stays on your computer.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <DownloadButton />
            <a
              href={site.repoUrl}
              className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-line bg-raised/60 px-6 font-semibold text-text transition hover:border-white/20 hover:bg-raised"
            >
              <GitHubIcon className="size-5" />
              View source
            </a>
          </div>
          <div className="mt-4">
            <ReleaseFacts />
            <OtherPlatformLink />
          </div>
        </div>

        <div className="fade-up relative mx-auto hidden w-full max-w-sm [animation-delay:120ms] lg:block">
          <div
            aria-hidden="true"
            className="absolute inset-8 -z-10 rounded-full bg-grandie/30 blur-[80px]"
          />
          <Image
            src={logo}
            alt="Grandie, the app's mascot: a cyborg Santa wearing a chess king's crown"
            sizes="384px"
            placeholder="blur"
            className="h-auto w-full rounded-[28px] border border-white/10 shadow-2xl shadow-black/60"
          />
        </div>
      </div>

      <div className="fade-up mx-auto max-w-6xl px-4 pb-20 [animation-delay:220ms] sm:px-6 md:pb-28">
        <Screenshot
          src={play}
          alt="Grandie Chess during a game against Leela at full strength: the board, both clocks, the move list and the Hint, Takeback, Draw and Resign buttons"
          sizes="(max-width: 1152px) 100vw, 1152px"
          preload
          glow
        />
      </div>
    </section>
  );
}

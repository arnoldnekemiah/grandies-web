import Image from "next/image";
import appIcon from "@/assets/brand/app-icon-64.png";
import { site } from "@/lib/site";
import { DownloadButton, OtherPlatformLink, ReleaseFacts } from "./DownloadButton";

const credits = [
  { name: "Leela Chess Zero", href: "https://lczero.org", note: "the engine, GPL-3.0" },
  { name: "Maia Chess", href: "https://maiachess.com", note: "the human-like networks" },
  { name: "Stockfish", href: "https://stockfishchess.org", note: "the coach's engine, GPL-3.0" },
  { name: "Lichess", href: "https://lichess.org", note: "puzzles, opening names and the opening explorer" },
  { name: "PGN Mentor", href: "https://www.pgnmentor.com", note: "master games" },
  { name: "chessground", href: "https://github.com/lichess-org/chessground", note: "the board, GPL-3.0" },
];

export function Footer() {
  return (
    <footer>
      <div aria-hidden="true" className="rank-divider" />
      <section aria-labelledby="cta-title" className="relative isolate overflow-hidden border-t border-line">
        <div aria-hidden="true" className="checker absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_80%_at_50%_100%,black,transparent_75%)]" />
        <div
          aria-hidden="true"
          className="absolute bottom-[-40%] left-1/2 -z-10 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-grandie/15 blur-[110px]"
        />
        <div className="reveal-zoom mx-auto flex max-w-6xl flex-col items-center px-4 py-20 text-center sm:px-6 md:py-24">
          <Image src={appIcon} alt="" width={64} height={64} className="rounded-[15px] shadow-[0_0_40px_rgb(228_32_45/0.45)]" />
          <h2 id="cta-title" className="mt-6 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Your next game is waiting.
          </h2>
          <p className="mt-3 max-w-xl text-steel">
            Free for Mac and Windows, with a coach that shows you every move. No account needed.
          </p>
          <div className="mt-8">
            <DownloadButton />
          </div>
          <div className="mt-4">
            <ReleaseFacts />
            <OtherPlatformLink />
          </div>
        </div>
      </section>

      <div className="border-t border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-12 text-sm sm:px-6">
          <div className="max-w-md">
            <p className="flex items-center gap-2 font-semibold">
              <Image src={appIcon} alt="" width={22} height={22} className="rounded-[5px]" />
              {site.name}
            </p>
            <p className="mt-3 leading-relaxed text-steel">
              Designed and built by{" "}
              <a href={site.company.url} className="font-medium text-text underline-offset-4 hover:underline">
                {site.company.name}
              </a>
              .
            </p>
            <p className="mt-3 leading-relaxed text-muted">
              With thanks to{" "}
              {credits.map((c, i) => (
                <span key={c.name}>
                  <a href={c.href} className="text-steel underline-offset-4 hover:text-text hover:underline">
                    {c.name}
                  </a>{" "}
                  ({c.note}){i < credits.length - 2 ? ", " : i === credits.length - 2 ? " and " : "."}
                </span>
              ))}
            </p>
            <p className="mt-3 leading-relaxed text-muted">
              Grandie Chess isn&apos;t affiliated with Lichess, Chess.com, PGN Mentor or the Leela Chess Zero and Stockfish projects.
            </p>
            <p className="mt-6 text-muted">
              © {site.since} {site.company.name}. Free software under the GPL-3.0 licence.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

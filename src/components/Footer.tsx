import Image from "next/image";
import appIcon from "@/assets/brand/app-icon-64.png";
import { site } from "@/lib/site";
import { DownloadButton, OtherPlatformLink, ReleaseFacts } from "./DownloadButton";

const credits = [
  { name: "Leela Chess Zero", href: "https://lczero.org", note: "the engine, GPL-3.0" },
  { name: "Maia Chess", href: "https://maiachess.com", note: "the human-like networks" },
  { name: "Lichess", href: "https://database.lichess.org", note: "puzzles and opening names, CC0" },
  { name: "chessground", href: "https://github.com/lichess-org/chessground", note: "the board, GPL-3.0" },
];

export function Footer() {
  return (
    <footer>
      <section aria-labelledby="cta-title" className="relative isolate overflow-hidden border-t border-line">
        <div
          aria-hidden="true"
          className="absolute bottom-[-40%] left-1/2 -z-10 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-grandie/15 blur-[110px]"
        />
        <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-20 text-center sm:px-6 md:py-24">
          <Image src={appIcon} alt="" width={64} height={64} className="rounded-[15px]" />
          <h2 id="cta-title" className="mt-6 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Your next game is waiting.
          </h2>
          <p className="mt-3 max-w-xl text-steel">Free for Mac and Windows. No account needed.</p>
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
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 text-sm sm:px-6 md:grid-cols-[1fr_auto]">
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
              Grandie Chess isn&apos;t affiliated with Lichess, Chess.com or the Leela Chess Zero project.
            </p>
            <p className="mt-6 text-muted">
              © {site.since} {site.company.name}. Free software under the GPL-3.0 licence.
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-steel md:flex-col md:items-end">
            <li>
              <a href={site.releasesUrl} className="hover:text-text">
                Releases
              </a>
            </li>
            <li>
              <a href={site.repoUrl} className="hover:text-text">
                Source code
              </a>
            </li>
            <li>
              <a href={site.licenseUrl} className="hover:text-text">
                Licence (GPL-3.0)
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

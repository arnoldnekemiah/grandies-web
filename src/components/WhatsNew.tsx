import type { CSSProperties } from "react";
import { releaseNotes, site } from "@/lib/site";
import { CheckIcon } from "./icons";

/** The release timeline: a line down the side with a square for each version,
 *  the latest one lit. */
export function WhatsNew() {
  return (
    <section id="whats-new" aria-labelledby="whats-new-title" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="reveal lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-semibold tracking-wide text-grandie uppercase">What&apos;s new</p>
          <h2 id="whats-new-title" className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Grandie keeps getting better
          </h2>
          <p className="mt-4 text-lg text-steel text-pretty">
            Version {site.version} is out. The app updates itself: when a new version is ready, it offers to install
            it and restart.
          </p>
        </div>

        <ol className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[11px] before:w-px before:bg-linear-to-b before:from-grandie before:via-white/15 before:to-transparent">
          {releaseNotes.map((r, i) => {
            const latest = i === 0;
            return (
              <li key={r.version} style={{ "--i": i } as CSSProperties} className="reveal relative pl-12">
                <span
                  aria-hidden="true"
                  className={`absolute top-6 left-1 size-[15px] rotate-45 border-2 ${
                    latest ? "border-grandie bg-grandie shadow-[0_0_18px_rgb(228_32_45/0.8)]" : "border-white/25 bg-ink"
                  }`}
                />
                <article
                  className={`card-glow rounded-2xl border p-6 ${
                    latest ? "border-grandie/40 bg-linear-to-br from-[#221316] to-raised" : "border-line bg-raised"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-mono text-sm font-semibold text-grandie">v{r.version}</span>
                    {latest && (
                      <span className="rounded-full bg-grandie-deep px-2 py-0.5 text-[11px] font-semibold tracking-wide text-white uppercase">
                        Latest
                      </span>
                    )}
                    <span className="text-sm text-muted">{r.date}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-bold tracking-tight">{r.title}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {r.points.map((p) => (
                      <li key={p} className="flex gap-3 text-sm leading-relaxed text-steel">
                        <CheckIcon className="mt-0.5 size-4 shrink-0 text-grandie" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

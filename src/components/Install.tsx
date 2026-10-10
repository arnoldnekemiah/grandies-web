import { site } from "@/lib/site";
import { DownloadButton, ReleaseFacts } from "./DownloadButton";

const steps = [
  {
    title: "Download",
    text: "Get the universal disk image. It runs natively on Apple Silicon and Intel Macs.",
  },
  {
    title: "Drag to Applications",
    text: "Open the .dmg and drag Grandie Chess into your Applications folder.",
  },
  {
    title: "Open it once",
    text: "This build isn't notarised by Apple yet, so the first time macOS says it can't verify the app. Click Done.",
  },
  {
    title: "Allow it",
    text: "Go to System Settings → Privacy & Security, scroll down and click Open Anyway. You only do this once.",
  },
];

export function Install() {
  return (
    <section id="install" aria-labelledby="install-title" className="border-t border-line bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-grandie uppercase">Install</p>
          <h2 id="install-title" className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Up and running in a couple of minutes
          </h2>
          <p className="mt-4 text-lg text-steel text-pretty">
            On first launch, Grandie downloads the neural networks it plays with (about 30 MB) and times your Mac to
            pick the fastest way to run Leela.
          </p>
        </div>
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-line bg-raised p-6">
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-grandie-deep text-sm font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-steel">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <DownloadButton />
          <div>
            <ReleaseFacts />
            <p className="mt-1 text-sm text-muted">
              Older versions and release notes are on{" "}
              <a href={site.releasesUrl} className="text-steel underline underline-offset-4 hover:text-text">
                GitHub Releases
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

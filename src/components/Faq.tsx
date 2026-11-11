import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { ChevronDownIcon } from "./icons";

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "Is Grandie Chess free?",
    a: (
      <>
        Yes. It&apos;s free and open source under the GPL-3.0 licence, with no account, subscription or ads. The{" "}
        <a href={site.repoUrl} className="text-text underline underline-offset-4">
          source code is on GitHub
        </a>
        .
      </>
    ),
  },
  {
    q: "Who makes Grandie Chess?",
    a: (
      <>
        Grandie Chess is designed and built by{" "}
        <a href={site.company.url} className="text-text underline underline-offset-4">
          {site.company.name}
        </a>
        . It&apos;s open source, so anyone can read the code, report problems and suggest improvements on GitHub.
      </>
    ),
  },
  {
    q: "Why does macOS warn me when I first open it?",
    a: "Releases aren't signed with an Apple Developer ID or notarised yet, so macOS can't verify who made the app. Approve it once in System Settings → Privacy & Security → Open Anyway, and it opens normally from then on.",
  },
  {
    q: "Why does Windows warn me when I open the installer?",
    a: "The installer isn't code-signed yet, so Windows SmartScreen may say it protected your PC from an unknown publisher. Click More info, then Run anyway. The installer sets the app up for your account only and doesn't ask for administrator rights.",
  },
  {
    q: "Which computers does it run on?",
    a: `Any Mac with macOS ${site.minMacOS} Ventura or later: the download is universal, so it runs natively on Apple Silicon (M1 and later) and on Intel Macs. On a PC, it needs 64-bit Windows ${site.minWindows} (version 1809 or later) or Windows 11. Leela runs on the GPU, through Metal on a Mac and DirectML on any DirectX 12 graphics card in a PC, and on the CPU where that's faster or there's no such card.`,
  },
  {
    q: "Does it need an internet connection?",
    a: "Only for downloads you start: the neural networks (once), the Lichess puzzle database, importing your games from Lichess or Chess.com, and the online Lichess opening explorer, which needs a free Lichess API token. Playing, reviews, analysis and your database all work offline.",
  },
  {
    q: "What is Maia?",
    a: "Maia is a family of neural networks from researchers at the University of Toronto, Cornell and Microsoft Research, trained to predict the moves real players make at a given rating rather than the best move. Playing Maia at your level feels like playing a person, mistakes included.",
  },
  {
    q: "Where are my games stored?",
    a: "In a database on your computer: in your user Library's Application Support folder on a Mac, and in your AppData folder on Windows. Your games are never uploaded anywhere. Apart from the downloads and imports you start, the app only goes online to check GitHub for updates.",
  },
];

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="text-sm font-semibold tracking-wide text-grandie uppercase">FAQ</p>
        <h2 id="faq-title" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          Questions
        </h2>
        <div className="mt-10 divide-y divide-line rounded-2xl border border-line bg-raised">
          {faqs.map((f) => (
            <details key={f.q} className="group px-6">
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 font-semibold">
                {f.q}
                <ChevronDownIcon className="chevron size-5 shrink-0 text-muted transition-transform duration-200" />
              </summary>
              <p className="pb-6 leading-relaxed text-steel">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { ChevronDownIcon } from "./icons";

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "Is Grandie Chess free?",
    a: "Yes. It's free, with no account, subscription or ads.",
  },
  {
    q: "Who makes Grandie Chess?",
    a: (
      <>
        Grandie Chess is designed and built by{" "}
        <a href={site.company.url} className="text-text underline underline-offset-4">
          {site.company.name}
        </a>
        .
      </>
    ),
  },
  {
    q: "How does the coach work?",
    a: "The moves always come from a chess engine running on your computer: Stockfish, which calculates concretely, or Leela, which judges more by intuition. The coach plays those moves out on the board and explains them. With the AI coach on, it puts them into its own words, answers your questions and understands your voice. Switched off, it still demonstrates every move with built-in explanations.",
  },
  {
    q: "What does the AI coach send online?",
    a: "The AI coach is on unless you switch it off in Settings → AI coach. While it's on, the position and moves it's explaining and the questions you ask go to Grandie's online AI, and so does your voice while you hold the mic button. The natural voices are made online too; your computer's own voices work offline. Scanned book pages and picture diagrams are only sent after you agree, once per book. Your game database and your book files stay on your computer.",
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
    a: "For the AI coach and the natural voices, and for downloads you start: the neural networks and Stockfish (once), the Lichess puzzle database, master games, and your games from Lichess or Chess.com. The opening explorer asks Lichess and keeps its answers for offline use. Playing, reviews, analysis and your database all work offline, with the coach's built-in explanations and your computer's own voices.",
  },
  {
    q: "Can I use my own chess books?",
    a: "Yes. Add a PDF, an EPUB or a PGN file, such as a Lichess study export, and it stays in your library. Grandie finds the moves in the text on your computer and checks every one is legal, so you can click through them on the board or have the coach read the chapter aloud.",
  },
  {
    q: "What is Maia?",
    a: "Maia is a family of neural networks from researchers at the University of Toronto, Cornell and Microsoft Research, trained to predict the moves real players make at a given rating rather than the best move. Playing Maia at your level feels like playing a person, mistakes included.",
  },
  {
    q: "Where are my games stored?",
    a: "In a database on your computer: in your user Library's Application Support folder on a Mac, and in your AppData folder on Windows. Your database is never uploaded. The AI coach only receives the positions and questions it's answering.",
  },
];

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="reveal">
          <p className="text-sm font-semibold tracking-wide text-grandie uppercase">FAQ</p>
          <h2 id="faq-title" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Questions
          </h2>
        </div>
        <div className="reveal mt-10 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-raised">
          {faqs.map((f) => (
            <details key={f.q} className="group px-6 transition-colors">
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 font-semibold transition-colors hover:text-white">
                <span className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="size-2 shrink-0 rotate-45 bg-white/20 transition-colors group-open:bg-grandie"
                  />
                  {f.q}
                </span>
                <ChevronDownIcon className="chevron size-5 shrink-0 text-muted transition-transform duration-200" />
              </summary>
              <p className="pb-6 pl-5 leading-relaxed text-steel">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

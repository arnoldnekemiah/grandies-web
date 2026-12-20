const releases = "https://github.com/Inad-Tech-World/grandie_chess/releases";

/** Everything about the release in one place: change these when a new version ships. */
export const site = {
  name: "Grandie Chess",
  url: "https://grandies.ikondesoft.com",
  company: { name: "Ikondesoft Limited", url: "https://www.ikondesoft.com" },
  /** First publication year, for the copyright notice. */
  since: 2026,
  tagline: "A chess coach for your Mac or PC",
  description:
    "A free chess training app for macOS and Windows. Play human-like Maia opponents and Leela at your level, with a coach that shows you on the board where you went wrong. Study openings, patterns and endgames, read chess books on the board and learn from the masters.",
  version: "0.6.0",
  minMacOS: "13",
  minWindows: "10",
  /** What the first launch downloads: the essential networks and Stockfish. */
  firstDownloadMB: 115,
  /** Fixed file names that GitHub redirects to the newest published release. */
  downloads: {
    mac: `${releases}/latest/download/Grandie-Chess.dmg`,
    windows: `${releases}/latest/download/Grandie-Chess-Setup.exe`,
  },
} as const;

/** The "What's new" timeline, newest first. Add an entry when a release brings
 *  something worth telling visitors about. */
export const releaseNotes: { version: string; date: string; title: string; points: string[] }[] = [
  {
    version: "0.6",
    date: "December 2026",
    title: "Pattern training",
    points: [
      "Lessons and timed puzzles for tactics, the named mates, attacking sacrifices and pawn structures, with a mastery level from accuracy and speed",
      "Woodpecker cycles that repeat one set faster and faster, and flash memory: rebuild a master position seen for a few seconds",
      "Game reviews name the pattern a mistake missed or allowed, and take you straight to its lesson",
    ],
  },
  {
    version: "0.5",
    date: "December 2026",
    title: "Positional play and a new Welcome screen",
    points: [
      "Ten play-style units, from outposts and weak pawns to the minority attack: the coach shows each plan, then you carry it out against the engine",
      "Find the plan in quiet moments from games by Capablanca, Karpov, Petrosian and Carlsen",
      "102 openings to study, and a Welcome dashboard with a daily puzzle set from your weakest themes",
    ],
  },
  {
    version: "0.4",
    date: "December 2026",
    title: "Study mode and chess books",
    points: [
      "Opening courses built from the moves players at your level really choose, then a spaced-repetition test and a game to play it out",
      "19 classic endgames against perfect defence",
      "Add your chess books (PDF, EPUB or PGN) and study them beside a board that follows the text",
    ],
  },
  {
    version: "0.3",
    date: "November 2026",
    title: "The coach, your voice and the masters",
    points: [
      "A coach that plays out on the board why a move fails and what was better, and talks you through it",
      "Say your moves and questions out loud",
      "About 250 masters to learn from, with profiles, guided replays and Guess the move",
    ],
  },
];

/** The canonical origin, used for absolute URLs in metadata, the sitemap and
 *  robots.txt (also on preview deployments, so they point search engines to
 *  the real site). */
export function siteUrl(): URL {
  return new URL(site.url);
}

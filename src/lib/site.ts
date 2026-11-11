const releases = "https://github.com/Inad-Tech-World/grandie_chess/releases";

/** Everything about the release in one place: change these when a new version ships. */
export const site = {
  name: "Grandie Chess",
  url: "https://grandies.ikondesoft.com",
  company: { name: "Ikondesoft Limited", url: "https://www.ikondesoft.com" },
  /** First publication year, for the copyright notice. */
  since: 2026,
  tagline: "Train chess on your Mac or PC with Leela Chess Zero",
  description:
    "A free, open-source chess training app for macOS and Windows. Play human-like Maia opponents and Leela at your level, review every game, and train openings and tactics. Leela runs on your own GPU.",
  version: "0.2.0",
  minMacOS: "13",
  minWindows: "10",
  /** Fixed file names that GitHub redirects to the newest published release. */
  downloads: {
    mac: `${releases}/latest/download/Grandie-Chess.dmg`,
    windows: `${releases}/latest/download/Grandie-Chess-Setup.exe`,
  },
  releasesUrl: releases,
  repoUrl: "https://github.com/Inad-Tech-World/grandie_chess",
  licenseUrl: "https://github.com/Inad-Tech-World/grandie_chess/blob/main/LICENSE",
} as const;

/** The canonical origin, used for absolute URLs in metadata, the sitemap and
 *  robots.txt (also on preview deployments, so they point search engines to
 *  the real site). */
export function siteUrl(): URL {
  return new URL(site.url);
}

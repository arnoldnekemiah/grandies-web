# Grandie Chess website

The landing page for Grandie Chess, a chess training app for macOS and Windows by [Ikondesoft Limited](https://www.ikondesoft.com). It's a single static page built with Next.js 16 (App Router), Tailwind CSS 4 and TypeScript, served at **https://grandies.ikondesoft.com** from Vercel.

## Develop

```sh
pnpm install
pnpm dev          # http://localhost:3000
pnpm lint
pnpm build        # every route is prerendered as static content
```

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository. Vercel detects Next.js and pnpm; no settings or environment variables are needed.
3. Add the domain: **Project → Settings → Domains → Add** `grandies.ikondesoft.com`. Vercel then shows the DNS record to create at the DNS provider for `ikondesoft.com`: a `CNAME` record for the name `grandies`, pointing to the target Vercel displays. HTTPS is set up automatically once DNS resolves.

Canonical URLs, the sitemap, `robots.txt` and the social card always use `https://grandies.ikondesoft.com` (set in `src/lib/site.ts`), including on preview deployments, so search engines only index the real domain.

## Updating for a new release

Release details live in one file, [`src/lib/site.ts`](src/lib/site.ts): the version, the minimum macOS and Windows versions, the size of the first-launch download, the links, the domain and the company details. The same file holds `releaseNotes`, the "What's new" timeline: add an entry at the top when a release brings something worth telling visitors about, and the hero's "New in" badge follows it.

The **Download** buttons point to fixed file names under `https://github.com/Inad-Tech-World/grandie_chess/releases/latest/download/`: `Grandie-Chess.dmg` for macOS and `Grandie-Chess-Setup.exe` for Windows. GitHub always redirects these links to the newest published release, so the buttons keep working without changes. Only `version` needs bumping for the label.

## macOS and Windows downloads

The page is prerendered, so it can't know the visitor's system on the server. A one-line script in `<head>` (`src/lib/platform.ts`) sets `data-os="windows"` on `<html>` for visitors on Windows before the first paint, and the `win:` Tailwind variant (`src/app/globals.css`) then shows them the Windows button. Everyone else sees the macOS button. Both links are always in the HTML, a link to the other platform sits under the main buttons, and the Install section shows both.

## Content and assets

| Path | What it is |
|---|---|
| `src/components/` | The page's sections, in order: `Nav`, `Hero`, `Ticker`, `Features`, `Showcase`, `Tour`, `WhatsNew`, `Install`, `Faq`, `Footer`. `Frame` is the chessboard-edge frame round the screenshots; `Tour` is the only client component |
| `src/assets/screenshots/` | App screenshots of v0.6.0 in the light theme. They are cropped to the window, the corners are transparent, and they're exported as WebP at 2400 px wide. The player name was set to "You", and the home folder in the Engines screenshot's Stockfish path was replaced with `~` |
| `src/assets/brand/` | The Grandie logo and app icon (from the app repository's `assets/brand/`) |
| `src/app/opengraph-image.tsx` | The 1200×630 social card, generated at build time |
| `src/app/icon.png`, `apple-icon.png` | Favicon and home-screen icon |

To replace a screenshot, export it at least 2400 px wide, keep the 2720×1760 window proportions, and save it under the same name. The current set was taken from a debug build run on a copy of a data folder, so nothing real was touched: `GRANDIE_DATA_DIR=<copy> GRANDIE_DEV_DRIVER=<dir> pnpm tauri dev` in the app repository, `scripts/drive.py` to move between screens, and `screencapture -o -l <window id>` for a 1360×880 window, then `cwebp -resize 2400 0 -q 84`.

## Motion

Entrances are CSS scroll-driven animations (`animation-timeline: view()`) in `src/app/globals.css`: sections rise in, the screenshot rows slide in from alternating sides, and the hero screenshot straightens as the page scrolls. Browsers without scroll-driven animations show everything in place. With "reduce motion" set, nothing moves: the band of training modes wraps instead of drifting, and the tour only changes screen when a tab is chosen. The tour also has a pause button.

## Licence

© 2026 Ikondesoft Limited. The site's code is GPL-3.0-or-later, like the app. The Grandie logo and the screenshots belong to Ikondesoft Limited.

# Grandie Chess website

The landing page for [Grandie Chess](https://github.com/Inad-Tech-World/grandie_chess), a chess training app for macOS by [Ikondesoft Limited](https://www.ikondesoft.com). It's a single static page built with Next.js 16 (App Router), Tailwind CSS 4 and TypeScript, served at **https://grandies.ikondesoft.com** from Vercel.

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

Release details live in one file, [`src/lib/site.ts`](src/lib/site.ts): the version, the minimum macOS version, the links, the domain and the company details.

The **Download** button points to
`https://github.com/Inad-Tech-World/grandie_chess/releases/latest/download/Grandie-Chess.dmg`. GitHub always redirects this link to the newest published release, so the button keeps working without changes. Only `version` needs bumping for the label.

## Content and assets

| Path | What it is |
|---|---|
| `src/components/` | The page's sections: `Nav`, `Hero`, `Features`, `Showcase`, `Install`, `Faq`, `Footer` |
| `src/assets/screenshots/` | App screenshots. They are cropped to the window, the corners are transparent, and they're exported as WebP at 2400 px wide. A local file path in the Engines screenshot was replaced with `~/Library/…` |
| `src/assets/brand/` | The Grandie logo and app icon (from the app repository's `assets/brand/`) |
| `src/app/opengraph-image.tsx` | The 1200×630 social card, generated at build time |
| `src/app/icon.png`, `apple-icon.png` | Favicon and home-screen icon |

To replace a screenshot, export it at least 2400 px wide, keep the 2720×1760 window proportions, and save it under the same name.

## Licence

© 2026 Ikondesoft Limited. The site's code is GPL-3.0-or-later, like the app. The Grandie logo and the screenshots belong to Ikondesoft Limited.

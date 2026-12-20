import type { Metadata, Viewport } from "next";
import { PlatformAttribute } from "@/components/PlatformAttribute";
import { platformScript } from "@/lib/platform";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: `${site.name}: ${site.tagline}`,
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.company.name, url: site.company.url }],
  creator: site.company.name,
  publisher: site.company.name,
  keywords: [
    "chess",
    "chess training",
    "chess coach",
    "chess study",
    "chess openings",
    "chess endgames",
    "tactics training",
    "Leela Chess Zero",
    "lc0",
    "Maia",
    "macOS",
    "Mac chess app",
    "Windows",
    "Windows chess app",
    "game review",
    "chess puzzles",
    "opening repertoire",
    "chess books",
    "Stockfish",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0c0e",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The inline script sets data-os on <html> before React hydrates.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: platformScript }} />
      </head>
      <body className="min-h-dvh">
        <PlatformAttribute />
        {children}
      </body>
    </html>
  );
}

import { Faq } from "@/components/Faq";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Install } from "@/components/Install";
import { Nav } from "@/components/Nav";
import { Showcase } from "@/components/Showcase";
import { Ticker } from "@/components/Ticker";
import { Tour } from "@/components/Tour";
import { WhatsNew } from "@/components/WhatsNew";
import { site } from "@/lib/site";

const company = { "@type": "Organization", name: site.company.name, url: site.company.url };

// Structured data so search engines know what the app is and who makes it.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: site.name,
  description: site.description,
  url: site.url,
  applicationCategory: "GameApplication",
  operatingSystem: `macOS ${site.minMacOS} or later, Windows ${site.minWindows} or later`,
  softwareVersion: site.version,
  downloadUrl: [site.downloads.mac, site.downloads.windows],
  license: "https://www.gnu.org/licenses/gpl-3.0.html",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  author: company,
  publisher: company,
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-raised focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Ticker />
        <Features />
        <Showcase />
        <Tour />
        <WhatsNew />
        <Install />
        <Faq />
      </main>
      <Footer />
    </>
  );
}

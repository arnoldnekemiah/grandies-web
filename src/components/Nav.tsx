import Image from "next/image";
import appIcon from "@/assets/brand/app-icon-64.png";
import { site } from "@/lib/site";
import { DownloadButton } from "./DownloadButton";

const links = [
  { href: "#features", label: "Features" },
  { href: "#tour", label: "Tour" },
  { href: "#whats-new", label: "What's new" },
  { href: "#install", label: "Install" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/75 backdrop-blur-xl">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <Image src={appIcon} alt="" width={30} height={30} className="rounded-[7px]" />
          {site.name}
          <span className="hidden rounded-md border border-line px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted sm:inline">
            v{site.version}
          </span>
        </a>
        <ul className="ml-auto hidden items-center gap-6 text-sm text-steel md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative transition after:absolute after:inset-x-0 after:-bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-grandie after:transition-transform after:duration-300 hover:text-text hover:after:scale-x-100"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto md:ml-0">
          <DownloadButton size="sm" />
        </div>
      </nav>
      <div aria-hidden="true" className="scroll-progress" />
    </header>
  );
}

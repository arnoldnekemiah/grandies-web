import Image from "next/image";
import appIcon from "@/assets/brand/app-icon-64.png";
import { site } from "@/lib/site";
import { DownloadButton } from "./DownloadButton";
import { GitHubIcon } from "./icons";

const links = [
  { href: "#features", label: "Features" },
  { href: "#screenshots", label: "Screenshots" },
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
        </a>
        <ul className="ml-auto hidden items-center gap-6 text-sm text-steel md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition hover:text-text">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href={site.repoUrl} className="flex items-center gap-1.5 transition hover:text-text">
              <GitHubIcon className="size-4" />
              GitHub
            </a>
          </li>
        </ul>
        <div className="ml-auto md:ml-0">
          <DownloadButton size="sm" />
        </div>
      </nav>
    </header>
  );
}

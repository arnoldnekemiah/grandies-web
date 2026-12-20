import type { ReactNode } from "react";
import { type Platform, platformNames } from "@/lib/platform";
import { site } from "@/lib/site";
import { DownloadIcon } from "./icons";

/** Renders both variants and lets CSS show the one for the visitor's system
 *  (see lib/platform.ts). The wrappers use `display: contents`, so they don't
 *  affect the layout around them. */
function PerPlatform({ children }: { children: (platform: Platform) => ReactNode }) {
  return (
    <>
      <span className="contents win:hidden">{children("mac")}</span>
      <span className="hidden win:contents">{children("windows")}</span>
    </>
  );
}

function Button({ platform, large }: { platform: Platform; large: boolean }) {
  return (
    <a
      href={site.downloads[platform]}
      className={`btn-shine inline-flex items-center justify-center gap-2 rounded-xl bg-grandie-deep font-semibold text-white shadow-[0_8px_30px_-8px_rgb(228_32_45/0.6)] transition hover:bg-grandie active:bg-grandie-darker ${
        large ? "h-13 px-6 text-base" : "h-9 px-3.5 text-sm"
      }`}
    >
      <DownloadIcon className={large ? "size-5" : "size-4"} />
      {large ? `Download for ${platformNames[platform]}` : "Download"}
    </a>
  );
}

/** Links straight to the installer in the newest published release:
 *  the DMG or the Windows setup program. Without `platform`, it is the one
 *  for the visitor's system. */
export function DownloadButton({ size = "lg", platform }: { size?: "sm" | "lg"; platform?: Platform }) {
  const large = size === "lg";
  if (platform) return <Button platform={platform} large={large} />;
  return <PerPlatform>{(p) => <Button platform={p} large={large} />}</PerPlatform>;
}

function Facts({ platform }: { platform: Platform }) {
  return (
    <p className="text-sm text-muted">
      v{site.version} ·{" "}
      {platform === "mac"
        ? `Universal (Apple Silicon and Intel) · macOS ${site.minMacOS}+`
        : `64-bit installer · Windows ${site.minWindows} and 11`}
    </p>
  );
}

/** "v0.2.0 · Universal · macOS 13+" under the main download buttons. */
export function ReleaseFacts({ platform }: { platform?: Platform }) {
  if (platform) return <Facts platform={platform} />;
  return <PerPlatform>{(p) => <Facts platform={p} />}</PerPlatform>;
}

/** The other platform's download, for visitors on a different computer from
 *  the one they'll install on. */
export function OtherPlatformLink() {
  return (
    <PerPlatform>
      {(p) => {
        const other: Platform = p === "mac" ? "windows" : "mac";
        return (
          <p className="mt-1 text-sm text-muted">
            {other === "windows" ? "On a PC?" : "On a Mac?"}{" "}
            <a href={site.downloads[other]} className="text-steel underline underline-offset-4 hover:text-text">
              Download for {platformNames[other]}
            </a>
          </p>
        );
      }}
    </PerPlatform>
  );
}
